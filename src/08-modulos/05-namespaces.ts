import { print } from '../helpers/print';

namespace Validations {
  const MIN_VALUE = 0;

  export const isText = (value: unknown): value is string => {
    return typeof value === 'string';
  };

  export const isPositive = (value: number) => value > MIN_VALUE;
}

print('¿"Hola" es un texto?', Validations.isText('Hola'));
print('¿-5, es positivo?', Validations.isPositive(-5));
