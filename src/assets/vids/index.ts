import mapaPoster from './Mapa.avif';
import mapaMp4 from './Mapa.mp4';
import mapaWebm from './Mapa.webm';
import progresoPoster from './Progreso.avif';
import progresoMp4 from './Progreso.mp4';
import progresoWebm from './Progreso.webm';
import recompensasPoster from './Recompensas.avif';
import recompensasMp4 from './Recompensas.mp4';
import recompensasWebm from './Recompensas.webm';
import rutinasPoster from './Rutinas.avif';
import rutinasMp4 from './Rutinas.mp4';
import rutinasWebm from './Rutinas.webm';

export const featureVideos = {
  mapa: {
    poster: mapaPoster,
    webm: mapaWebm,
    mp4: mapaMp4,
  },
  rutinas: {
    poster: rutinasPoster,
    webm: rutinasWebm,
    mp4: rutinasMp4,
  },
  progreso: {
    poster: progresoPoster,
    webm: progresoWebm,
    mp4: progresoMp4,
  },
  recompensas: {
    poster: recompensasPoster,
    webm: recompensasWebm,
    mp4: recompensasMp4,
  },
} as const;
