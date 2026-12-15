import { print } from '../helpers/print';

try {
  JSON.parse('{ esto no es un JSON }');
} catch (error) {
  if (error instanceof Error) {
    print(error.name);
    print(error);
  } else {
    print('No se qué tipo de datos es el error');
  }
}

// Error personalizado
class HeroNotFoundError extends Error {
  constructor(heroName: string) {
    super(`El héroe ${heroName} no existe`);
    this.name = 'HeroNotFoundError';
  }
}

const findHero = (name: string): string => {
  const heroes = ['Batman', 'Superman'];
  if (!heroes.includes(name)) throw new HeroNotFoundError(name);
  return name;
};

try {
  print(findHero('Batman'));
  print(findHero('Aquaman'));
  print(findHero('Superman'));
} catch (error) {
  if (error instanceof HeroNotFoundError) {
    print('Error no encontrado:', error.message, error.name);
  } else {
    print('Error desconocido', error);
  }
} finally {
  print('Búsquedas finalizadas');
}
