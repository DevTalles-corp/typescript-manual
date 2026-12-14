import { ca } from 'zod/locales';
import { print } from '../helpers/print';

type MissionState =
  | { status: 'idle' }
  | { status: 'loading'; progress: number }
  | { status: 'success'; villain: string }
  | { status: 'error'; message: string };

const describeMission = (mission: MissionState): string => {
  switch (mission.status) {
    case 'idle':
      return 'Esperando órdenes';

    case 'loading':
      return `Misión en progreso: ${mission.progress}%`;

    case 'success':
      return `${mission.villain} fue capturado`;

    case 'error':
      return `Falló la misión: ${mission.message}`;
  }
};

const missions: MissionState[] = [
  { status: 'idle' },
  { status: 'loading', progress: 60 },
  { status: 'success', villain: 'Thanos' },
  { status: 'error', message: 'Loki se escapó' },
];

missions.forEach((mission) => print(describeMission(mission)));
