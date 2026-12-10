import { print } from '../helpers/print';

let avenger: any = 'Dr. Strange';
print(avenger.charAt(0));

avenger = 150.2365;
print(avenger.toFixed(2));

try {
  print(avenger.toUpperCase());
} catch (error) {
  print('Error en runtime:', error);
}

// unknown
const response: unknown = JSON.parse('{ "name":"Thor", "power": 95  }');

if (typeof response === 'object' && response !== null && 'name' in response) {
  print('Héroe recibido:', response.name);
}

const shout = (value: any): string => {
  if (typeof value === 'string') {
    return value.toUpperCase();
  }
  return 'No es un texto (string)';
};

print(shout('avengers, assemble!'));
print(shout(43));
