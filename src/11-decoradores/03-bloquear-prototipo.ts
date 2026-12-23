import { print } from '../helpers/print';

function lockPrototype(target: Function, context: ClassDecoratorContext) {
  context.addInitializer(() => {
    Object.seal(target);
    Object.seal(target.prototype);
  });
}

@lockPrototype
class Pokemon {
  constructor(public name: string) {}
}

class Trainer {
  constructor(public name: string) {}
}

print('Pokemon sellado?', Object.isSealed(Pokemon.prototype));
print('Trainer sellado?', Object.isSealed(Trainer.prototype));

print(
  'Se pudo agregar a Pokemon',
  Reflect.set(Pokemon.prototype, 'customName', 'Pikachu')
);
print(
  'Se pudo agregar a Trainer',
  Reflect.set(Trainer.prototype, 'customName', 'Ash')
);
