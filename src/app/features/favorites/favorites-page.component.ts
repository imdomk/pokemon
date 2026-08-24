import { AsyncPipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PokedexFacade } from '../pokedex/pokedex.facade';

@Component({
  selector: 'app-favorites-page',
  imports: [AsyncPipe, DecimalPipe, RouterLink, TitleCasePipe],
  templateUrl: './favorites-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FavoritesPageComponent {
  private readonly facade = inject(PokedexFacade);
  readonly viewModel$ = this.facade.viewModel$;
}
