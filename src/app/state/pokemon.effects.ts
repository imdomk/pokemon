import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, from, map, of, switchMap } from 'rxjs';
import { PokemonApi } from '../core/data/pokemon.api';
import { PokemonActions } from './pokemon.actions';

@Injectable()
export class PokemonEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(PokemonApi);

  readonly loadList$ = createEffect(() => this.actions$.pipe(
    ofType(PokemonActions.loadList),
    switchMap(() => this.api.getPokemonList().pipe(
      switchMap((pokemon) => from([
        PokemonActions.loadListSuccess({ pokemon }),
        PokemonActions.select({ id: pokemon[0]?.id ?? 1 })
      ])),
      catchError(() => of(PokemonActions.loadListFailure({
        error: 'No pudimos cargar la Pokédex. Revisa tu conexión e inténtalo de nuevo.'
      })))
    ))
  ));

  readonly loadDetail$ = createEffect(() => this.actions$.pipe(
    ofType(PokemonActions.select),
    switchMap(({ id }) => this.api.getPokemon(id).pipe(
      map((pokemon) => PokemonActions.loadDetailSuccess({ pokemon })),
      catchError(() => of(PokemonActions.loadDetailFailure({
        error: `No pudimos cargar el Pokémon #${id}. Selecciona otro o recarga la lista.`
      })))
    ))
  ));
}
