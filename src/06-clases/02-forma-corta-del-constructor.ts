import { print } from '../helpers/print';

class Avenger {
  constructor(
    public name: string,
    public team: string,
    public realName?: string
  ) {
    this.name = name;
    this.team = team;
    this.realName = realName;
  }

  bio() {
    return `${this.name} (${this.team})`;
  }
}

const antman = new Avenger('Antman', 'Capitán', 'Scott Lang');
const vision = new Avenger('Vision', 'Ironman');

print(antman);
print(vision);
