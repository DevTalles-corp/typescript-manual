import { print } from '../helpers/print';

interface Xmen {
  name: string;
  realName: string;
  mutantPower(id: number): string;
}

interface Human {
  age: number;
}

class Mutant implements Xmen, Human {
  constructor(
    public name: string,
    public realName: string,
    public age: number
  ) {}

  mutantPower(id: number): string {
    return `${this.name},es ${this.realName}, usa su poder #${id}`;
  }
}

const wolverine = new Mutant('Wolverine', 'Logan', 150);

const usePower = (mutant: Xmen, id: number) => {
  return mutant.mutantPower(id);
};

print(wolverine);
print(usePower(wolverine, 10));
