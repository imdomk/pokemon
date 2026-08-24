import { createFeature, createReducer, on } from '@ngrx/store';
import { PokemonDetail, PokemonListItem } from '../core/models/pokemon.model';
import { PokemonActions } from './pokemon.actions';

export interface PokemonState {
  readonly pokemon: readonly PokemonListItem[];
  readonly selected: PokemonDetail | null;
  readonly selectedId: number | null;
  readonly loadingList: boolean;
  readonly loadingDetail: boolean;
  readonly error: string | null;
}

export const initialPokemonState: PokemonState = {
  pokemon: [], selected: null, selectedId: null,
  loadingList: false, loadingDetail: false, error: null
};

export const pokemonFeature = createFeature({
  name: 'pokemon',
  reducer: createReducer(
    initialPokemonState,
    on(PokemonActions.loadList, (state) => ({ ...state, loadingList: true, error: null })),
    on(PokemonActions.loadListSuccess, (state, { pokemon }) => ({ ...state, pokemon, loadingList: false })),
    on(PokemonActions.loadListFailure, (state, { error }) => ({ ...state, error, loadingList: false })),
    on(PokemonActions.select, (state, { id }) => ({
      ...state,
      selectedId: id,
      selected: state.selected?.id === id ? state.selected : null,
      loadingDetail: true,
      error: null
    })),
    on(PokemonActions.loadDetailSuccess, (state, { pokemon }) => ({ ...state, selected: pokemon, loadingDetail: false })),
    on(PokemonActions.loadDetailFailure, (state, { error }) => ({ ...state, error, loadingDetail: false }))
  )
});
