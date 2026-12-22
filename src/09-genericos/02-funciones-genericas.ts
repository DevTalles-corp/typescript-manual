import { print } from '../helpers/print';

interface Villain {
  name: string;
  dangerLevel: number;
}

function getFirst<T>(list: T[]): T | undefined {
  return list[0];
}

const getLast = <T>(list: T[]): T | undefined => {
  return list.at(-1);
};

const villains: Villain[] = [
  { name: 'Deadpool', dangerLevel: 130 },
  { name: 'Thanos', dangerLevel: 999 },
];

// const villain = getFirst(villains);

print(getFirst(villains)?.name);
print(getLast(villains)?.name);

print(getLast<string>(['Batman', 'Robin']));

const makePair = <K, V>(key: K, value: V): [K, V] => [key, value];
const pair = makePair('Thor', 95);

print(pair);
