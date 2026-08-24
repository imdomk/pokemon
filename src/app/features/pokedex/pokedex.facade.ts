import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { combineLatest, map, shareReplay, startWith, tap } from 'rxjs';
import { PokemonViewModel } from '../../core/models/pokemon.model';
import { PokemonActions } from '../../state/pokemon.actions';
import {
  selectError, selectLoadingDetail, selectLoadingList, selectPokemon,
  selectSelected, selectSelectedId
} from '../../state/pokemon.selectors';
import { PokedexUiService } from './pokedex-ui.service';

@Injectable({ providedIn: 'root' })
export class PokedexFacade {
  private readonly store = inject(Store);
  private readonly ui = inject(PokedexUiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly viewModel$ = combineLatest({
    pokemon: this.store.select(selectPokemon),
    selected: this.store.select(selectSelected),
    selectedId: this.store.select(selectSelectedId),
    loadingList: this.store.select(selectLoadingList),
    loadingDetail: this.store.select(selectLoadingDetail),
    error: this.store.select(selectError),
    query: this.ui.query$,
    favoriteIds: this.ui.favoriteIds$
  }).pipe(
    map((state): PokemonViewModel => ({
      ...state,
      favorites: state.pokemon.filter(({ id }) => state.favoriteIds.has(id)),
      pokemon: state.pokemon.filter(({ id, name }) =>
        !state.query || name.includes(state.query) || String(id) === state.query.replace('#', '')
      )
    })),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  constructor() {
    this.ui.refreshRequested$.pipe(
      startWith(undefined),
      tap(() => this.store.dispatch(PokemonActions.loadList())),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe();

    this.ui.selectionRequested$.pipe(
      tap((id) => this.store.dispatch(PokemonActions.select({ id }))),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe();
  }

  search(query: string): void { this.ui.setQuery(query); }
  select(id: number): void { this.ui.select(id); }
  refresh(): void { this.ui.refresh(); }
  toggleFavorite(id: number): void { this.ui.toggleFavorite(id); }
}
