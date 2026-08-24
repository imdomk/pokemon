import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, retry } from 'rxjs';
import { PokemonDetail, PokemonListItem } from '../models/pokemon.model';

interface PokeApiListResponse {
  readonly results: readonly { readonly name: string; readonly url: string }[];
}

interface PokeApiDetailResponse {
  readonly id: number;
  readonly name: string;
  readonly height: number;
  readonly weight: number;
  readonly sprites: { readonly other: { readonly ['official-artwork']: { readonly front_default: string } } };
  readonly types: readonly { readonly type: { readonly name: string } }[];
  readonly abilities: readonly { readonly ability: { readonly name: string } }[];
  readonly stats: readonly { readonly base_stat: number; readonly stat: { readonly name: string } }[];
}

@Injectable({ providedIn: 'root' })
export class PokemonApi {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://pokeapi.co/api/v2/pokemon';

  getPokemonList(): Observable<readonly PokemonListItem[]> {
    return this.http.get<PokeApiListResponse>(`${this.baseUrl}?limit=151`).pipe(
      map(({ results }) => results.map(({ name, url }) => {
        const id = Number(url.split('/').filter(Boolean).pop());
        return {
          id,
          name,
          imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
        };
      })),
      retry({ count: 1, delay: 500 })
    );
  }

  getPokemon(id: number): Observable<PokemonDetail> {
    return this.http.get<PokeApiDetailResponse>(`${this.baseUrl}/${id}`).pipe(
      map((pokemon) => ({
        id: pokemon.id,
        name: pokemon.name,
        height: pokemon.height,
        weight: pokemon.weight,
        imageUrl: pokemon.sprites.other['official-artwork'].front_default,
        types: pokemon.types.map(({ type }) => type.name),
        abilities: pokemon.abilities.map(({ ability }) => ability.name),
        stats: pokemon.stats.map(({ stat, base_stat }) => ({ name: stat.name, value: base_stat }))
      })),
      retry({ count: 1, delay: 500 })
    );
  }
}
