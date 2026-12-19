import { print } from '../helpers/print';

class Apocalypse {
  static #instance?: Apocalypse;

  private constructor(public name: string) {}

  static getInstance(): Apocalypse {
    // Apocalypse.#instance !== undefined ? new Apocalypse() :
    Apocalypse.#instance ??= new Apocalypse('Soy Apocalipsis el único');
    return Apocalypse.#instance;
  }

  changeName(newName: string) {
    this.name = newName;
  }
}

// const apocalypse0 = new Apocalypse('xxxxxx')
const apocalypse1 = Apocalypse.getInstance();
const apocalypse2 = Apocalypse.getInstance();
const apocalypse3 = Apocalypse.getInstance();

apocalypse1.changeName('Xavier');

print(apocalypse1, apocalypse2, apocalypse3);
print('¿Es la misma instancia?', apocalypse1 === apocalypse2);
