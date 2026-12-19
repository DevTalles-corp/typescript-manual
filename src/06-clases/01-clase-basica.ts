import { print } from '../helpers/print';

class Avenger {
  name: string;
  team: string;
  realName?: string;

  constructor(name: string, team: string, realName?: string) {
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
