import { print } from '../helpers/print';

function printToConsole(target: Function, context: ClassDecoratorContext) {
  print(`Decorando la clase ${String(context.name)} - ${context.kind} `);
  print('target es la clase', target);

  context.addInitializer(() => {
    print(`La clase ${String(context.name)} esta lista`);
  });
}

// comentario
@printToConsole
// Comentario
class Pokemon {
  constructor(public name: string) {}
}

const charmander = new Pokemon('Charmander');
const charmander2 = new Pokemon('Charmander');
// print(charmander);
