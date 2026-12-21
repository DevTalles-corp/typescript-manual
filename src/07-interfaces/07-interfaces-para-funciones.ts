import { print } from '../helpers/print';

interface AddTwoNumber {
  (a: number, b: number): number;
}

type SubtractTwoNumbers = (a: number, b: number) => number;

const addNumbers: AddTwoNumber = (a: number, b: number) => a + b;
const subtractTwoNumbers: SubtractTwoNumbers = (a: number, b: number) => a - b;

print('10 + 5 = ', addNumbers(10, 5));
print('10 - 5 = ', subtractTwoNumbers(10, 5));
