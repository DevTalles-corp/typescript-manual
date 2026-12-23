import { readonly } from 'zod';
import { print } from '../helpers/print';

interface Hero {
  name: string;
  power: number;
  canFly: boolean;
}

// Cada propiedad puede ser null (Partial)
type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

const unknownHero: Nullable<Hero> = {
  name: 'Desconocido',
  power: null,
  canFly: null,
};

// Cada propiedad se convierte en boolean.
// (Para validar formularios)
type Flags<T> = {
  [K in keyof T]: boolean;
};

const touchedFields: Flags<Hero> = { name: true, power: false, canFly: false };

// Nuestra propia implementación de Partial
type MyPartial<T> = {
  // [K in keyof T]: T[K] | undefined;
  [K in keyof T]?: T[K];
};

const draft: MyPartial<Hero> = { name: 'Falcon' };

// Quitar readonly con -readonly
type Mutable<T> = {
  -readonly [K in keyof T]: T[K];
};

const frozenHero: Readonly<Hero> = {
  name: 'Superman',
  power: 100,
  canFly: true,
};
const editableHero: Mutable<Hero> = { ...frozenHero };

editableHero.power = 120;

print({ frozenHero, editableHero });
