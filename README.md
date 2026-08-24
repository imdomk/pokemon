# RX·DEX

Pokédex funcional construida con Angular 21 para estudiar arquitectura reactiva a nivel intermedio/senior.

## Stack

- Angular 21.2
- NgRx 21.1
- RxJS 7.8
- TypeScript 5.9
- Node.js `^20.19`, `^22.12` o `^24.0`

## Qué demuestra

- `BehaviorSubject`: conserva búsqueda y favoritos locales.
- `Subject`: representa eventos efímeros de selección y recarga.
- NgRx Store: catálogo, selección, estados de carga y errores.
- NgRx Effects: llamadas a PokéAPI y cancelación de peticiones obsoletas.
- Facade: único punto de entrada para la vista; combina estado local y global.
- RxJS: `map`, `debounceTime`, `distinctUntilChanged`, `switchMap`, `catchError`, `retry`, `combineLatest`, `shareReplay`, `startWith`, `tap` y `takeUntilDestroyed`.
- Angular standalone, `OnPush` y control flow (`@if`, `@for`).

## Ejecutar

```bash
npm install
npm start
```

Abre `http://localhost:4200`.

## Verificar

```bash
npm run build
npm test -- --watch=false
```

## Flujo principal

```text
Vista → PokedexUiService → PokedexFacade → NgRx Store/Effects → PokéAPI
             ↑                  │                 │
       estado local       combina streams    estado global
```

La separación es intencional: los filtros de presentación no necesitan entrar al store global; el catálogo remoto y sus estados de carga sí.

## Seguridad

El proyecto usa una versión de Angular con soporte vigente. Verifica periódicamente las dependencias con:

```bash
npm audit
```
