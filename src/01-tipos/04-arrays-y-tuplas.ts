import { print } from '../helpers/print';

const numbers = [1, 2, 3, 4, 5, 6, 7] as const;
const villains = ['Omega Rojo', 'Dormammu', 'Duende Verde'];
const heroes: Array<string> = ['Ironman', 'Thor'];

const mixed: (string | number)[] = [1, 3];
mixed.push('2');
// mixed.push(true)

// tuplas
type HeroStats = [name: string, power: number, isActive: boolean];

// const hero: [string, number, boolean] = ['Dr. Strange', 100, true];
const hero: HeroStats = ['Dr. Strange', 100, true];
const hero2: HeroStats = ['Thor', 120, false];
hero[0] = 'Thor';
hero[1] = 120;
hero[2] = false;

print(hero);
print({ hero });
print({ hero2 });
