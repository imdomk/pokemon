import { Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  BehaviorSubject,
  Subject,
  catchError,
  combineLatest,
  concatMap,
  finalize,
  map,
  Observable,
  of,
  shareReplay
} from 'rxjs';
import { PokemonApi } from '../../core/data/pokemon.api';
import { PokemonDetail, PokemonListItem } from '../../core/models/pokemon.model';

export type PokemonQuestionIntent = 'types' | 'height' | 'weight' | 'abilities' | 'stats' | 'summary' | 'unsupported';

export interface ParsedPokemonQuestion {
  readonly pokemonId: number;
  readonly intent: PokemonQuestionIntent;
}

export interface AssistantMessage {
  readonly id: number;
  readonly role: 'guide' | 'trainer';
  readonly text: string;
  readonly pokemon?: PokemonListItem;
}

const normalize = (value: string): string => value
  .normalize('NFD')
  .replace(/\p{Diacritic}/gu, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

const detectIntent = (question: string, pokemonName: string): PokemonQuestionIntent => {
  if (/\b(tipo|tipos|elemento)\b/.test(question)) return 'types';
  if (/\b(altura|alto|alta|mide)\b/.test(question)) return 'height';
  if (/\b(peso|pesa)\b/.test(question)) return 'weight';
  if (/\b(habilidad|habilidades|poder|poderes)\b/.test(question)) return 'abilities';
  if (/\b(estadistica|estadisticas|stat|stats|ataque|defensa|velocidad|fuerte)\b/.test(question)) return 'stats';
  if (question === pokemonName || /\b(quien es|que es|hablame|cuentame|informacion|datos|describe|conoces|pokemon)\b/.test(question)) {
    return 'summary';
  }
  return 'unsupported';
};

export const parsePokemonQuestion = (
  question: string,
  pokemonList: readonly PokemonListItem[]
): ParsedPokemonQuestion | null => {
  const normalizedQuestion = normalize(question);
  const paddedQuestion = ` ${normalizedQuestion} `;
  const namedPokemon = [...pokemonList]
    .sort((first, second) => second.name.length - first.name.length)
    .find(({ name }) => paddedQuestion.includes(` ${normalize(name)} `));
  const numericId = Number(normalizedQuestion.match(/\b\d{1,3}\b/)?.[0]);
  const pokemon = namedPokemon ?? pokemonList.find(({ id }) => id === numericId);

  return pokemon
    ? { pokemonId: pokemon.id, intent: detectIntent(normalizedQuestion, normalize(pokemon.name)) }
    : null;
};

const typeNames: Readonly<Record<string, string>> = {
  normal: 'normal', fire: 'fuego', water: 'agua', electric: 'eléctrico', grass: 'planta', ice: 'hielo',
  fighting: 'lucha', poison: 'veneno', ground: 'tierra', flying: 'volador', psychic: 'psíquico', bug: 'bicho',
  rock: 'roca', ghost: 'fantasma', dragon: 'dragón', dark: 'siniestro', steel: 'acero', fairy: 'hada'
};

const statNames: Readonly<Record<string, string>> = {
  hp: 'PS', attack: 'ataque', defense: 'defensa', 'special-attack': 'ataque especial',
  'special-defense': 'defensa especial', speed: 'velocidad'
};

const displayName = (name: string): string => name
  .split('-')
  .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
  .join(' ');

const list = (values: readonly string[]): string => new Intl.ListFormat('es', {
  style: 'long',
  type: 'conjunction'
}).format(values);

const number = (value: number): string => new Intl.NumberFormat('es-CO', {
  maximumFractionDigits: 1
}).format(value);

const answerFor = (pokemon: PokemonDetail, intent: PokemonQuestionIntent): string => {
  const name = displayName(pokemon.name);
  const types = list(pokemon.types.map((type) => typeNames[type] ?? type));

  switch (intent) {
    case 'types': return `${name} es de tipo ${types}.`;
    case 'height': return `${name} mide ${number(pokemon.height / 10)} m.`;
    case 'weight': return `${name} pesa ${number(pokemon.weight / 10)} kg.`;
    case 'abilities': return `Las habilidades de ${name} son ${list(pokemon.abilities.map(displayName))}.`;
    case 'stats': return `Las estadísticas base de ${name} son ${pokemon.stats
      .map(({ name: stat, value }) => `${statNames[stat] ?? stat}: ${value}`)
      .join(' · ')}.`;
    default: return `${name} es el #${pokemon.id.toString().padStart(3, '0')} de Kanto. Es de tipo ${types}, mide ${number(pokemon.height / 10)} m y pesa ${number(pokemon.weight / 10)} kg.`;
  }
};

@Injectable({ providedIn: 'root' })
export class PokemonAssistantService {
  private readonly api = inject(PokemonApi);
  private readonly messagesSubject = new BehaviorSubject<readonly AssistantMessage[]>([
    {
      id: 0,
      role: 'guide',
      text: 'Pregúntame por una especie de Kanto. Puedo consultar tipos, altura, peso, habilidades y estadísticas.'
    }
  ]);
  private readonly loadingSubject = new BehaviorSubject(false);
  private readonly questionsSubject = new Subject<string>();
  private readonly pokemonList$ = this.api.getPokemonList().pipe(
    shareReplay({ bufferSize: 1, refCount: false })
  );
  private nextMessageId = 1;

  readonly viewModel$ = combineLatest({
    messages: this.messagesSubject.asObservable(),
    loading: this.loadingSubject.asObservable()
  });

  constructor() {
    this.questionsSubject.pipe(
      concatMap((question) => this.answer(question).pipe(
        catchError(() => of(this.createMessage(
          'guide',
          'No pude consultar la Pokédex. Comprueba tu conexión e inténtalo de nuevo.'
        ))),
        finalize(() => this.loadingSubject.next(false))
      )),
      takeUntilDestroyed()
    ).subscribe((message) => this.append(message));
  }

  ask(question: string): boolean {
    const cleanQuestion = question.trim();
    if (!cleanQuestion || this.loadingSubject.value) return false;

    this.append(this.createMessage('trainer', cleanQuestion));
    this.loadingSubject.next(true);
    this.questionsSubject.next(cleanQuestion);
    return true;
  }

  private answer(question: string): Observable<AssistantMessage> {
    return this.pokemonList$.pipe(
      map((pokemonList) => ({ pokemonList, parsed: parsePokemonQuestion(question, pokemonList) })),
      concatMap(({ pokemonList, parsed }) => {
        if (!parsed || parsed.intent === 'unsupported') {
          return of(this.createMessage(
            'guide',
            'Solo puedo responder sobre las 151 especies de Kanto. Prueba con “¿Qué tipo es Pikachu?”'
          ));
        }

        return this.api.getPokemon(parsed.pokemonId).pipe(
          map((pokemon) => this.createMessage(
            'guide',
            answerFor(pokemon, parsed.intent),
            pokemonList.find(({ id }) => id === parsed.pokemonId)
          ))
        );
      })
    );
  }

  private createMessage(role: AssistantMessage['role'], text: string, pokemon?: PokemonListItem): AssistantMessage {
    return { id: this.nextMessageId++, role, text, pokemon };
  }

  private append(message: AssistantMessage): void {
    this.messagesSubject.next([...this.messagesSubject.value, message]);
  }
}
