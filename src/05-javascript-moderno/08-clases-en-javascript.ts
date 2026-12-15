import { print } from '../helpers/print';

class Avenger {
  name: string;
  power: number;

  constructor(name = 'Sin nombre', power = 0) {
    this.name = name;
    this.power = power;
  }

  describe() {
    return `${this.name} tiene un poder de ${this.power}`;
  }
}

class FlyingAvenger extends Avenger {
  wingspan: number;

  constructor(name: string, power: number, wingspan: number) {
    super(name, power);
    this.wingspan = wingspan;
  }
}

const hulk = new Avenger('Hulk', 9001);
const falcon = new FlyingAvenger('Falcon', 50, 3);

print(hulk);
print(hulk instanceof Avenger);
print(hulk.describe());
print(falcon);
print(falcon instanceof Avenger);
print(falcon instanceof FlyingAvenger);
print(falcon.describe());
