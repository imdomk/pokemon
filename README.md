# RX·DEX

Pokédex funcional construida con Angular 18 para estudiar arquitectura reactiva a nivel intermedio/senior.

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

Este proyecto conserva Angular 18 porque es parte del objetivo didáctico. `npm audit --omit=dev` reporta 10 avisos altos en esa línea histórica y solo propone resolverlos con una actualización mayor. Úsalo como laboratorio; antes de publicarlo, migra Angular y NgRx a una versión con soporte activo.
