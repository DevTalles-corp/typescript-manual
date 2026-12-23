import { print } from '../helpers/print';

interface ApiResponse<T> {
  ok: boolean;
  data: T;
}

interface Hero {
  id: number;
  name: string;
}

const heroResponse: ApiResponse<Hero> = {
  ok: false,
  data: {
    id: 1,
    name: 'Batman',
  },
};

print(heroResponse);

const namesResponse: ApiResponse<string[]> = {
  ok: true,
  data: ['Batman', 'Robin'],
};

print(namesResponse);

// Clase genérica
class Collection<T> {
  #items: T[] = [];

  add(item: T): void {
    this.#items.push(item);
  }

  getAll(): T[] {
    return [...this.#items];
  }

  get size() {
    return this.#items.length;
  }
}

const heroes = new Collection<Hero>();
heroes.add({ id: 1, name: 'Superman' });
heroes.add({ id: 2, name: 'Wonder Woman' });
// heroes.add('Flash');

print(`La colección tiene ${heroes.size} héroes`, heroes.getAll());
