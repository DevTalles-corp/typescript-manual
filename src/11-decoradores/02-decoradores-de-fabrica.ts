import { print } from '../helpers/print';

const printToConsoleConditional = (shouldPrint = false) => {
  return (_target: Function, context: ClassDecoratorContext) => {
    if (shouldPrint) {
      print(`Clase decorada: ${String(context.name)}`);
    }
  };
};

@printToConsoleConditional(true)
class Pokemon {
  constructor(public name: string) {}
}

@printToConsoleConditional(true)
class Trainer {
  constructor(public name: string) {}
}

print(new Pokemon('Bulbasaur'));
print(new Trainer('Ash'));
print(new Trainer('Ash'));
print(new Trainer('Ash'));
print(new Trainer('Ash'));
