import { print } from '../helpers/print';

let sidekick: string | null = null;
let villain: string | undefined;

print('Compañero:', sidekick, '| villano:', villain);

sidekick = 'Robin';
villain = 'Joker';

print('Compañero:', sidekick, '| villano:', villain);

const heroes = ['Batman', 'Superman', 'Wonder Woman'];
const hero = heroes.find((hero) => hero === 'Flash');

print('Optional chaining:', hero?.toUpperCase());
print('Nullish coalescing:', hero ?? 'Héroe no encontrado');

if (hero) {
  print(hero.toUpperCase());
}
