import { print } from '../helpers/print';

class Avenger {
  static avgAge = 35;
  static count = 0;

  constructor(public name: string) {
    Avenger.count++;
  }

  static getAvgAge() {
    return `Edad promedio: ${Avenger.avgAge}`;
  }

  attack() {
    return `${this.name} ataca`;
  }
}

class Thor extends Avenger {
  override attack(): string {
    return `${super.attack()} con Mjolnir`;
  }
}

const hulk = new Avenger('Hulk');
const thor = new Thor('Thor');
const ironman = new Avenger('Ironman');

print(hulk.attack());
print(thor.attack());

print(Avenger.avgAge);
print('Avenger creados:', Avenger.count);
