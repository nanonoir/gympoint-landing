export type EquipmentInventory = Record<string, Array<{ name: string; quantity: number }>>;

export interface GymFormData {
  name: string;
  location: {
    address: string;
    city: string;
    latitude: number | null;
    longitude: number | null;
  };
  contact: {
    email: string;
    phone: string;
    social_media: {
      instagram: string;
      facebook: string;
    };
  };

  attributes: {
    photos: string[];
    equipment: EquipmentInventory; // Equipamiento categorizado
    services: string[]; // Servicios/tipos de entrenamiento
    rules: string[]; // Reglas del gimnasio
  };
  pricing: {
    monthly: number | null;
    weekly: number | null;
    daily: number | null;
  };

  description: string;
  schedule: DaySchedule[];
  amenities: string[];
  trial_allowed?: boolean;
}

export interface DaySchedule {
  day: string;
  opens: string;
  closes: string;
  is_open: boolean;
}

export interface GymFormFieldValueMap {
  name: GymFormData['name'];
  'location.address': GymFormData['location']['address'];
  'location.city': GymFormData['location']['city'];
  'location.latitude': GymFormData['location']['latitude'];
  'location.longitude': GymFormData['location']['longitude'];
  'contact.email': GymFormData['contact']['email'];
  'contact.phone': GymFormData['contact']['phone'];
  'contact.social_media.instagram': GymFormData['contact']['social_media']['instagram'];
  'contact.social_media.facebook': GymFormData['contact']['social_media']['facebook'];
  'attributes.photos': GymFormData['attributes']['photos'];
  'attributes.equipment': GymFormData['attributes']['equipment'];
  'attributes.services': GymFormData['attributes']['services'];
  'attributes.rules': GymFormData['attributes']['rules'];
  'pricing.monthly': GymFormData['pricing']['monthly'];
  'pricing.weekly': GymFormData['pricing']['weekly'];
  'pricing.daily': GymFormData['pricing']['daily'];
  description: GymFormData['description'];
  schedule: GymFormData['schedule'];
  amenities: GymFormData['amenities'];
  trial_allowed: NonNullable<GymFormData['trial_allowed']>;
}

export type GymFormFieldPath = keyof GymFormFieldValueMap;

export type UpdateGymFormField = <Path extends GymFormFieldPath>(
  path: Path,
  value: GymFormFieldValueMap[Path]
) => void;

export const TRAINING_TYPES = [
  'Pesas',
  'Funcional',
  'Cardio',
  'Crossfit',
  'Terapéutico',
  'Yoga',
  'Pilates',
  'Box',
  'Spinning',
  'Zumba',
] as const;

export const AMENITIES = [
  'Duchas',
  'Lockers',
  'WiFi',
  'Estacionamiento',
  'Aire Acondicionado',
  'Vestuarios',
  'Agua Potable',
  'Entrenador Personal',
  'Clases Grupales',
  'Nutricionista',
  'Sauna',
  'Piscina',
  'Máquinas Cardio',
  'Pesas Libres',
  'Máquinas de Fuerza',
  'Área Funcional',
  'Barras y Discos',
  'Mancuernas',
] as const;

export const DAYS_OF_WEEK = [
  'lunes',
  'martes',
  'miércoles',
  'jueves',
  'viernes',
  'sábado',
  'domingo',
] as const;

export type TrainingType = (typeof TRAINING_TYPES)[number];
export type Amenity = (typeof AMENITIES)[number];
export type DayOfWeek = (typeof DAYS_OF_WEEK)[number];
