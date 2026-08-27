import { PokemonListItem } from '../../core/models/pokemon.model';
import { parsePokemonQuestion } from './pokemon-assistant.service';

describe('parsePokemonQuestion', () => {
  it('recognizes Kanto species, numeric references and the supported intent', () => {
    const pokemon: readonly PokemonListItem[] = [
      { id: 25, name: 'pikachu', imageUrl: '' },
      { id: 122, name: 'mr-mime', imageUrl: '' }
    ];

    expect(parsePokemonQuestion('¿Qué tipo es Pikachu?', pokemon)).toEqual({ pokemonId: 25, intent: 'types' });
    expect(parsePokemonQuestion('¿Cuánto pesa el número 122?', pokemon)).toEqual({ pokemonId: 122, intent: 'weight' });
    expect(parsePokemonQuestion('¿Dónde vive Mr. Mime?', pokemon)).toEqual({ pokemonId: 122, intent: 'unsupported' });
    expect(parsePokemonQuestion('¿Cuál es la capital de Colombia?', pokemon)).toBeNull();
  });
});
