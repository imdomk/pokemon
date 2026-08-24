import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { PokemonEffects } from './state/pokemon.effects';
import { pokemonFeature } from './state/pokemon.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    provideStore({ [pokemonFeature.name]: pokemonFeature.reducer }),
    provideEffects(PokemonEffects)
  ]
};
