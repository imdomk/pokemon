import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { PokemonDetail, PokemonListItem } from '../core/models/pokemon.model';

export const PokemonActions = createActionGroup({
  source: 'Pokemon',
  events: {
    'Load list': emptyProps(),
    'Load list success': props<{ pokemon: readonly PokemonListItem[] }>(),
    'Load list failure': props<{ error: string }>(),
    'Select': props<{ id: number }>(),
    'Load detail success': props<{ pokemon: PokemonDetail }>(),
    'Load detail failure': props<{ error: string }>()
  }
});
