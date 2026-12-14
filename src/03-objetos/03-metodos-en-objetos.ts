import { print } from '../helpers/print';

interface Hero {
  name: string;
  powers: string[];
  getName: () => string;
  addPower: (power: string) => void;
}

const superman: Hero = {
  name: 'Clark Kent',
  powers: ['Volar'],
  getName() {
    // throw new Error( 'Function not implemented.' );
    return this.name;
  },
  addPower: function (power: string): void {
    // throw new Error('Function not implemented.');
    this.powers.push(power);
  },
};

superman.addPower('Visión de rayos X');
// superman.addPower('Visión de rayos X');

print(superman);
print(superman.getName());
print(superman.powers);
