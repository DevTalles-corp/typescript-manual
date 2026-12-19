import { print } from '../helpers/print';

class Hero {
  constructor(private name: string, private realName: string) {}

  get fullName() {
    return `${this.name} - ${this.realName}`;
  }

  set fullName(name: string) {
    if (name.length < 3) {
      throw new Error('El nombre debe de tener al menos 3 letras');
    }
    this.name = name;
  }
}

const wolverine = new Hero('Wolverine', 'Logan');
print(wolverine.fullName);

wolverine.fullName = 'Arma X';
print(wolverine.fullName);

try {
  wolverine.fullName = 'Lo';
  print(wolverine.fullName);
} catch (error) {
  print(error);
}
