import { AsyncPipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { distinctUntilChanged, filter, map } from 'rxjs';
import { PokedexFacade } from './pokedex.facade';

@Component({
  selector: 'app-pokedex-page',
  imports: [AsyncPipe, DecimalPipe, RouterLink, TitleCasePipe],
  templateUrl: './pokedex-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PokedexPageComponent {
  private readonly facade = inject(PokedexFacade);
  private readonly router = inject(Router);
  readonly viewModel$ = this.facade.viewModel$;

  constructor() {
    inject(ActivatedRoute).paramMap.pipe(
      map((params) => Number(params.get('id'))),
      filter((id) => Number.isInteger(id) && id >= 1 && id <= 151),
      distinctUntilChanged(),
      takeUntilDestroyed()
    ).subscribe((id) => this.facade.select(id));
  }

  search(event: Event): void { this.facade.search((event.target as HTMLInputElement).value); }
  select(id: number): void { void this.router.navigate(['/pokemon', id]); }
  refresh(): void { this.facade.refresh(); }
  toggleFavorite(id: number): void { this.facade.toggleFavorite(id); }
}
