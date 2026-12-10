import { print } from '../helpers/print';

const isSuperman = true;
let isBatman: boolean = true;

isBatman = false;

print('¿Es Superman?', isSuperman ? 'Si lo es' : 'No lo es');
print('¿Es Batman?', isBatman ? 'Si lo es' : 'No lo es');

// number
const avengers: number = 10;
const villains = 20;

const areWeSafe = avengers > villains;
print('areWeSafe', areWeSafe ? 'Estamos a salvo' : 'Tenemos problemas');

const total = 0.1 + 0.2;
print('total: ', total.toFixed(2));

// string
const batman: string = 'Batman';
const greenLantern = 'Linterna Verde';
const message = `Hola, soy ${batman}, y trabajo con ${greenLantern}`;
print(message);
print(batman.toUpperCase(), '| largo:', batman.length);

// bigint
const population: bigint = 8_200_000_000_000_000_000n;
print('Población bigint:', population);

// Symbol
const heroId: symbol = Symbol('hero');
const otherHeroId = Symbol('hero');
print('¿Son iguales?', heroId === otherHeroId);

// Uniones y valores opcionales
const myName = 'Fernando';
const myLastName: string | null = null;

print(`${myName} ${myLastName ? myLastName : ''}`);
