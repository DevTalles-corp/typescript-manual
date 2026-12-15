import { print } from '../helpers/print';

const hero = { name: 'Thor', weapon: 'Mjolnir' };
hero.weapon = 'Stormbreaker';
// hero = { name: 'Loki', weapon: 'Cetro' };
print(hero);

let lives = 3;
lives = lives - 1;
lives--;

if (lives > 0) {
  const message = `Te quedan ${lives} vidas`;

  if (hero.name === 'Thor') {
    const message = 'Es Thor!';
    print(message);
  }

  print(message);
}

// print(message); // no se puede por el scope
