import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'pokedex' },
  {
    path: 'pokedex',
    title: 'Pokédex de Kanto | RX·DEX',
    loadComponent: () => import('./features/pokedex/pokedex-page.component').then(({ PokedexPageComponent }) => PokedexPageComponent)
  },
  {
    path: 'pokemon/:id',
    title: 'Ficha Pokémon | RX·DEX',
    loadComponent: () => import('./features/pokedex/pokedex-page.component').then(({ PokedexPageComponent }) => PokedexPageComponent)
  },
  {
    path: 'favorites',
    title: 'Mis favoritos | RX·DEX',
    loadComponent: () => import('./features/favorites/favorites-page.component').then(({ FavoritesPageComponent }) => FavoritesPageComponent)
  },
  {
    path: 'assistant',
    title: 'Preguntas de Kanto | RX·DEX',
    loadComponent: () => import('./features/assistant/assistant-page.component').then(({ AssistantPageComponent }) => AssistantPageComponent)
  },
  { path: '**', redirectTo: 'pokedex' }
];
