import { print } from '../helpers/print';

function log<This, Args extends unknown[], Return>(
  originalMethod: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<
    This,
    (this: This, ...args: Args) => Return
  >
) {
  const methodName = String(context.name);

  return function (this: This, ...args: Args): Return {
    print(`➡️ Llamando a ${methodName}(${args.join(', ')})`);
    return originalMethod.call(this, ...args);
  };
}

const checkValidPokemonId = (min: number, max: number) => {
  return <This>(
    originalMethod: (this: This, id: number) => void,
    _context: ClassMethodDecoratorContext<This>
  ) => {
    return function (this: This, id: number) {
      if (id < min || id > max) {
        print(`❌ El id del Pokémon debe estar entre ${min} y ${max}`);
        return;
      }
      originalMethod.call(this, id);
    };
  };
};

class Pokemon {
  constructor(public name: string) {}

  @log
  @checkValidPokemonId(1, 1000)
  savePokemonToDB(id: number) {
    print(`${this.name} guardado con el id ${id}`);
  }
}

const pikachu = new Pokemon('Pikachu');
pikachu.savePokemonToDB(25);
pikachu.savePokemonToDB(4000);
