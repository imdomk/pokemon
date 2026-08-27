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
- Asistente gratuito: interpreta preguntas frecuentes en el navegador y consulta PokéAPI sin claves, modelo externo ni backend.
- NgRx Store: catálogo, selección, estados de carga y errores.
- NgRx Effects: llamadas a PokéAPI y cancelación de peticiones obsoletas.
- Facade: único punto de entrada para la vista; combina estado local y global.
- RxJS: `map`, `debounceTime`, `distinctUntilChanged`, `switchMap`, `catchError`, `retry`, `combineLatest`, `shareReplay`, `startWith`, `tap` y `takeUntilDestroyed`.
- Angular standalone, `OnPush` y control flow (`@if`, `@for`).
- Rutas lazy con precarga automática después de la primera navegación.

## Rutas

- `/pokedex`: catálogo, búsqueda y guía.
- `/pokemon/:id`: ficha enlazable de una especie.
- `/favorites`: selección personal en una vista independiente.
- `/assistant`: preguntas breves sobre tipos, medidas, habilidades y estadísticas de Kanto.

Las páginas se descargan bajo demanda. Angular precarga las restantes en segundo plano con `PreloadAllModules` para que la navegación posterior sea inmediata.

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
Router → páginas lazy → PokedexFacade → NgRx Store/Effects → PokéAPI
                             ↑                       │
                    PokedexUiService            estado global
                      estado local

Preguntas → PokemonAssistantService → intérprete local → PokéAPI
```

La separación es intencional: los filtros de presentación no necesitan entrar al store global; el catálogo remoto y sus estados de carga sí.

## Seguridad

El proyecto usa una versión de Angular con soporte vigente. Verifica periódicamente las dependencias con:

```bash
npm audit
```
