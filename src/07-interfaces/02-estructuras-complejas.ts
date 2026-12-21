import { print } from '../helpers/print';

interface Client {
  name: string;
  age: number | null;
  phone: string[];
  address: Address;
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
};

const clients: Client[] = [client, client];

print(client, clients);
