import { print } from '../helpers/print';

abstract class Mutant {
  constructor(public name: string, public realName: string) {}

  abstract mission(): string;
}

class Xmen extends Mutant {
  mission(): string {
    return `${this.name}: Salvar el mundo`;
  }
}

class Villain extends Mutant {
  mission(): string {
    return `${this.name}: Conquistar el mundo`;
  }
}

// const wolverine = new Mutant('Wolverine','Logan')
const wolverine = new Xmen('Wolverine', 'Logan');
const magneto = new Villain('Magneto', 'Erik Lehnsherr');

print(wolverine);
print(wolverine.mission());
print(magneto);
print(magneto.mission());
