import { print } from '../helpers/print';

const fullName = (
  firstName: string,
  lastName?: string,
  uppercase: boolean = false
): string => {
  const name = `${firstName} ${lastName}`;

  return uppercase ? name.toUpperCase() : name;
};

print(fullName('Tony', 'Stark'));
print(fullName('Tony'));
print(fullName('Tony', 'Stark', true));
