import { print } from '../helpers/print';

enum AudioLevel {
  Min = 1,
  Medium = 5,
  Max = 10,
}
print({ AudioLevel });

const currentAudio = AudioLevel.Medium;
print('Volumen actual:', currentAudio);
print('Volumen del valor 2:', AudioLevel.Medium);

enum Team {
  Avengers = 'AVENGERS',
  XMEN = 'X-Men',
}

print('Equipo:', Team.XMEN);

// Alternativas de uniones
type HeroStatus = 'active' | 'retired' | 'inactive';
// const ironmanStatus: 'active'|'retired'|'inactive' = 'inactive'
const ironmanStatus: HeroStatus = 'active';
print('Estado de Ironman: ', ironmanStatus);

const Role = {
  Hero: 'hero',
  Villain: 'villain',
  Civilian: 'civilian',
} as const;

const lokiRole = Role.Villain;
print('Rol de Loki', lokiRole, '| roles:', Object.values(Role));
