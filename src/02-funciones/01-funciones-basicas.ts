import { print } from '../helpers/print';

const hero = 'Flash';

function returnName(): string {
  return hero;
}

// Función de flecha
const activateBatSignal = (): string => {
  return 'Batiseñal activada!';
};

const addNumber = (a: number, b: number): number => a + b;

print(returnName());
print(activateBatSignal());
print('10 + 5 =', addNumber(10, 5));
print('typeof de una función', typeof activateBatSignal);
