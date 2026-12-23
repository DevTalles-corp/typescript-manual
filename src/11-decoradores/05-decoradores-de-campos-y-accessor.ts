import { print } from '../helpers/print';

// Campo: transforma el valor inicial
function uppercase<This>(
  _target: undefined,
  _context: ClassFieldDecoratorContext<This, string>
) {
  return (initialValue: string) => initialValue.toUpperCase();
}

// accessor: impide modificar el valor después de creado
function readonly<This, Value>(
  target: ClassAccessorDecoratorTarget<This, Value>,
  context: ClassAccessorDecoratorContext<This, Value>
): ClassAccessorDecoratorResult<This, Value> {
  return {
    get() {
      return target.get.call(this);
    },
    set() {
      throw new Error(`${String(context.name)} es de solo lectura`);
    },
  };
}

class Pokemon {
  @uppercase
  name = 'pikachu';

  @readonly
  accessor publicApi = 'https://pokeapi.co';
}

const pokemon = new Pokemon();
print('nombre:', pokemon.name);
print('API:', pokemon.publicApi);

try {
  pokemon.publicApi = 'https://fernando-herrera.com';
} catch (error) {
  print(error);
}
