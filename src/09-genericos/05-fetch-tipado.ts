import { print } from '../helpers/print';

interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: Type[];
  sprite: string;
}

interface Type {
  slot: number;
  type: {
    name: string;
  };
}

const fetchJson = async <T>(url: string): Promise<T> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error ${response.status} al consultar ${url}`);
  }

  return response.json() as Promise<T>;
};

const getPokemon = (id: number | string) => {
  return fetchJson<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${id}`);
};

const pikachu = await getPokemon(7);

print(`#${pikachu.id} ${pikachu.name} `);

print('Tipos:', JSON.stringify(pikachu.types));

print(`Altura: ${pikachu.height / 10} m | Peso: ${pikachu.weight / 10} kg`);

print(`Sprite: ${pikachu.sprite}`);
