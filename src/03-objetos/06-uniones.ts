import { print } from '../helpers/print';

interface Hero {
  name: string;
  powers: string[];
}

type CustomUnion = string | number | Hero;

let myCustomVariable: CustomUnion = 'Fernando';
// let myCustomVariable: string | number | Hero = 'Fernando';
myCustomVariable = 100;
myCustomVariable = {
  name: 'Bruce Wayne',
  powers: ['Dinero'],
};
print('myCustomVariable', typeof myCustomVariable, myCustomVariable);

type Team = 'avenger' | 'justice-league' | 'x-men';

const joinTeam = (hero: string, team: Team) => `${hero} se unió a ${team}`;

print(joinTeam('Wolverine', 'x-men'));

const formatId = (id: string | number) => `ID-${id}`;
print(formatId(15), formatId('25-ABC'));
