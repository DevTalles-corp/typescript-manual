import { print } from '../helpers/print';

const addNumber = (a: number, b: number) => a + b;
const greet = (name: string) => `Hola ${name}`;
const saveTheWorld = () => 'El mundo se salvó!';

let operation: (a: number, b: number) => number;

operation = addNumber;

print('operation(1,2) =', operation(1, 2));

type Greeting = (name: string) => string;
type Action = () => string;

const greetHero: Greeting = greet;
const heroAction: Action = saveTheWorld;

print(greetHero('Ironman'));
print(heroAction());
