export interface Character {
  id: number;
  name: string;
  image: string;
  species: string;
  status: string;
  origin: {
    name: string;
  };
}

export interface ApiResponse {
  info: {
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}