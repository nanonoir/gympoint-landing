import { useState, useEffect } from 'react';
import type { GymFormData, DaySchedule } from '../types/gym.types.ts';

const STORAGE_KEY = 'gympoint_form_draft';

const getDefaultSchedule = (): DaySchedule[] => {
  const days: DaySchedule['day'][] = [
    'lunes',
    'martes',
    'miércoles',
    'jueves',
    'viernes',
    'sábado',
    'domingo',
  ];

  return days.map((day) => ({
    day,
    opens: '07:00',
    closes: '22:00',
    is_open: true,
  }));
};

const getInitialFormData = (): GymFormData => {
  const defaultData: GymFormData = {
    name: '',
    location: {
      address: '',
      city: '',
      latitude: null,
      longitude: null,
    },
    contact: {
      email: '',
      phone: '',
      social_media: {
        instagram: '',
        facebook: '',
      },
    },
    attributes: {
      photos: [],
      equipment: {}, // Objeto categorizado
      services: [], // Array de servicios/tipos
      rules: [], // Array de reglas
    },
    pricing: {
      monthly: null,
      weekly: null,
      daily: null,
    },
    description: '',
    schedule: getDefaultSchedule(),
    amenities: [],
    trial_allowed: false,
  };

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsedData = JSON.parse(saved);
      return {
        ...defaultData,
        ...parsedData,
        attributes: {
          ...defaultData.attributes,
          ...(parsedData.attributes || {}),
        },
        contact: {
          ...defaultData.contact,
          ...(parsedData.contact || {}),
          social_media: {
            ...defaultData.contact.social_media,
            ...(parsedData.contact?.social_media || {}),
          },
        },
        location: {
          ...defaultData.location,
          ...(parsedData.location || {}),
        },
        pricing: {
          ...defaultData.pricing,
          ...(parsedData.pricing || {}),
        },
        amenities: parsedData.amenities || [],
      };
    } catch (e) {
      console.error('Error parsing saved form data:', e);
    }
  }

  return defaultData;
};

export const useGymForm = () => {
  const [formData, setFormData] = useState<GymFormData>(getInitialFormData);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  const updateName = (name: GymFormData['name']) => {
    setFormData((prev) => ({ ...prev, name }));
  };

  const updateLocation = (location: GymFormData['location']) => {
    setFormData((prev) => ({ ...prev, location }));
  };

  const updateContactEmail = (email: GymFormData['contact']['email']) => {
    setFormData((prev) => ({ ...prev, contact: { ...prev.contact, email } }));
  };

  const updateContactPhone = (phone: GymFormData['contact']['phone']) => {
    setFormData((prev) => ({ ...prev, contact: { ...prev.contact, phone } }));
  };

  const updateSocialMedia = (
    field: keyof GymFormData['contact']['social_media'],
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        social_media: {
          ...prev.contact.social_media,
          [field]: value,
        },
      },
    }));
  };

  const updatePhotos = (photos: GymFormData['attributes']['photos']) => {
    setFormData((prev) => ({ ...prev, attributes: { ...prev.attributes, photos } }));
  };

  const updateEquipment = (equipment: GymFormData['attributes']['equipment']) => {
    setFormData((prev) => ({ ...prev, attributes: { ...prev.attributes, equipment } }));
  };

  const updateServices = (services: GymFormData['attributes']['services']) => {
    setFormData((prev) => ({ ...prev, attributes: { ...prev.attributes, services } }));
  };

  const updateRules = (rules: GymFormData['attributes']['rules']) => {
    setFormData((prev) => ({ ...prev, attributes: { ...prev.attributes, rules } }));
  };

  const updatePricing = (
    field: keyof GymFormData['pricing'],
    value: number | null
  ) => {
    setFormData((prev) => ({
      ...prev,
      pricing: {
        ...prev.pricing,
        [field]: value,
      },
    }));
  };

  const updateDescription = (description: GymFormData['description']) => {
    setFormData((prev) => ({ ...prev, description }));
  };

  const updateSchedule = (schedule: GymFormData['schedule']) => {
    setFormData((prev) => ({ ...prev, schedule }));
  };

  const updateAmenities = (amenities: GymFormData['amenities']) => {
    setFormData((prev) => ({ ...prev, amenities }));
  };

  const updateTrialAllowed = (trial_allowed: NonNullable<GymFormData['trial_allowed']>) => {
    setFormData((prev) => ({ ...prev, trial_allowed }));
  };

  const isStep1Complete = () => {
    const { name, location, contact } = formData;
    const hasCoordinates = location.latitude !== null && location.longitude !== null;

    return !!(
      name.trim() &&
      location.address.trim() &&
      location.city.trim() &&
      contact.phone.trim() &&
      hasCoordinates
    );
  };

  const clearDraft = () => {
    localStorage.removeItem(STORAGE_KEY);
    setFormData(getInitialFormData());
  };

  const exportJSON = () => JSON.stringify(formData, null, 2);

  return {
    formData,
    updateName,
    updateLocation,
    updateContactEmail,
    updateContactPhone,
    updateSocialMedia,
    updatePhotos,
    updateEquipment,
    updateServices,
    updateRules,
    updatePricing,
    updateDescription,
    updateSchedule,
    updateAmenities,
    updateTrialAllowed,
    currentStep,
    setCurrentStep,
    isStep1Complete,
    clearDraft,
    exportJSON,
  };
};
