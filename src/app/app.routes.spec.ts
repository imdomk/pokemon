import { routes } from './app.routes';

describe('app routes', () => {
  it('keeps feature pages lazy and redirects unknown URLs', async () => {
    expect(routes.map(({ path }) => path)).toEqual(['', 'pokedex', 'pokemon/:id', 'favorites', 'assistant', '**']);

    const loaders = routes.flatMap(({ loadComponent }) => loadComponent ? [loadComponent] : []);
    const components = await Promise.all(loaders.map((load) => load() as Promise<unknown>));

    expect(components).toHaveSize(4);
    expect(routes.at(-1)?.redirectTo).toBe('pokedex');
  });
});
