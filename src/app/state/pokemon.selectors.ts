import { pokemonFeature } from './pokemon.reducer';

export const {
  selectPokemon,
  selectSelected,
  selectSelectedId,
  selectLoadingList,
  selectLoadingDetail,
  selectError
} = pokemonFeature;
