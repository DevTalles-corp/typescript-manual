import { print } from '../helpers/print';

interface Client {
  name: string;
  age: number | null;
  phone: string[];
  address: Address;

  // aquí
  getFullAddress(): string;
  greet: (name: string) => string;
  sendEmail?(message: string): void;
}

interface Address {
  id: number;
  zip: string;
  city: string;
}

const client: Client = {
  name: 'Melissa',
  age: null,
  phone: ['+1 456 56475'],
  address: {
    id: 1,
    zip: 'K2Y S3X',
    city: 'Toronto',
  },
  getFullAddress: function (): string {
    return `${this.address.city}, ${this.address.zip}`;
  },

  greet: (name) => `Hola ${name}, soy Fernando`,
};

print(client);
print(client.getFullAddress());
print(client.greet('Melissa'));
print(`¿Puede enviar correos?`, client.sendEmail ? 'Si' : 'No');
