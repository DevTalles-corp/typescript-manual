import { print } from '../helpers/print';

// Condicional
type IsString<T> = T extends string ? 'es texto' : 'no es texto';

const checkA: IsString<'Batman'> = 'es texto';
const checkB: IsString<32> = 'no es texto';

print(checkA);
print(checkB);

// Distribución
type NonEmpty<T> = T extends null | undefined ? never : T;
type HeroName = NonEmpty<string | null | undefined>;

const heroName: HeroName = 'Wonder Woman';
print(heroName);

// infer: extraer un tipo dentro de otro
type ElementOf<T> = T extends readonly (infer Item)[] ? Item : never;

const team = ['Batman', 'Superman', 'Flash'] as const;
const leader: ElementOf<typeof team> = 'Batman';

print({ leader });
