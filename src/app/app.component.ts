import { AsyncPipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PokedexFacade } from './features/pokedex/pokedex.facade';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AsyncPipe, DecimalPipe, TitleCasePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  private readonly facade = inject(PokedexFacade);
  readonly viewModel$ = this.facade.viewModel$;

  search(event: Event): void { this.facade.search((event.target as HTMLInputElement).value); }
  select(id: number): void { this.facade.select(id); }
  refresh(): void { this.facade.refresh(); }
  toggleFavorite(id: number): void { this.facade.toggleFavorite(id); }
}
