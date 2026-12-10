import { print } from '../helpers/print';

function callBatman(): void {
  print('Llamando a Batman....');
}

const callSuperman = (): void => {
  print('Llamando a Superman...');
};

const result = callBatman();
callSuperman();
print('Lo que retorna el void', result);

// never
const throwError = (message: string): never => {
  throw new Error(message);
};

try {
  throwError('Auxilio');
  print('Esta línea nunca debería de ejecutarse');
} catch (error) {
  print('Error capturado', error);
}
