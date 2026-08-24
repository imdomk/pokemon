export interface PokemonListItem {
  readonly id: number;
  readonly name: string;
  readonly imageUrl: string;
}

export interface PokemonDetail extends PokemonListItem {
  readonly height: number;
  readonly weight: number;
  readonly types: readonly string[];
  readonly abilities: readonly string[];
  readonly stats: readonly PokemonStat[];
}

export interface PokemonStat {
  readonly name: string;
  readonly value: number;
}

export interface PokemonViewModel {
  readonly pokemon: readonly PokemonListItem[];
  readonly favorites: readonly PokemonListItem[];
  readonly selected: PokemonDetail | null;
  readonly selectedId: number | null;
  readonly favoriteIds: ReadonlySet<number>;
  readonly query: string;
  readonly loadingList: boolean;
  readonly loadingDetail: boolean;
  readonly error: string | null;
}
