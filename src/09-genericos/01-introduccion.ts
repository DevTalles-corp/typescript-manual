import { print } from '../helpers/print';

const returnAny = (argument: any) => argument;

const value = returnAny('Hola Mundo');
print(value);

// Genéricos
const returnSameType = <T>(argument: T) => argument;

const text = returnSameType<string>('Hola Mundo');
const number = returnSameType<number>(3.1416);
const date = returnSameType(new Date(2027, 0, 1));

print(value);
print(text.toUpperCase());
print(number.toFixed(2));
print(date.getFullYear());
