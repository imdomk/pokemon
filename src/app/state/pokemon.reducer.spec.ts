import { PokemonActions } from './pokemon.actions';
import { initialPokemonState, pokemonFeature } from './pokemon.reducer';

describe('pokemon reducer', () => {
  it('keeps the latest selection loading and discards the previous detail', () => {
    const previous = {
      ...initialPokemonState,
      selectedId: 1,
      selected: {
        id: 1, name: 'bulbasaur', imageUrl: 'bulbasaur.png', height: 7, weight: 69,
        types: ['grass'], abilities: ['overgrow'], stats: []
      }
    };

    const next = pokemonFeature.reducer(previous, PokemonActions.select({ id: 25 }));

    expect(next.selectedId).toBe(25);
    expect(next.selected).toBeNull();
    expect(next.loadingDetail).toBeTrue();
  });
});
