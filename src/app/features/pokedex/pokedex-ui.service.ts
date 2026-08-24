import { Injectable } from '@angular/core';
import { BehaviorSubject, debounceTime, distinctUntilChanged, map, shareReplay, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PokedexUiService {
  private readonly querySubject = new BehaviorSubject('');
  private readonly favoritesSubject = new BehaviorSubject<ReadonlySet<number>>(new Set());
  private readonly selectionSubject = new Subject<number>();
  private readonly refreshSubject = new Subject<void>();

  readonly query$ = this.querySubject.pipe(
    map((query) => query.trim().toLocaleLowerCase()),
    debounceTime(180),
    distinctUntilChanged(),
    shareReplay({ bufferSize: 1, refCount: true })
  );
  readonly favoriteIds$ = this.favoritesSubject.asObservable();
  readonly selectionRequested$ = this.selectionSubject.asObservable();
  readonly refreshRequested$ = this.refreshSubject.asObservable();

  setQuery(query: string): void { this.querySubject.next(query); }
  select(id: number): void { this.selectionSubject.next(id); }
  refresh(): void { this.refreshSubject.next(); }

  toggleFavorite(id: number): void {
    const favorites = new Set(this.favoritesSubject.value);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    this.favoritesSubject.next(favorites);
  }
}
