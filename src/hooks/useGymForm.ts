import { useState, useEffect } from 'react';
import type { GymFormData, DaySchedule, UpdateGymFormField } from '../types/gym.types.ts';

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

  const updateField: UpdateGymFormField = (path, value) => {
    setFormData((prev) => {
      switch (path) {
        case 'name':
          return { ...prev, name: value };
        case 'location.address':
          return { ...prev, location: { ...prev.location, address: value } };
        case 'location.city':
          return { ...prev, location: { ...prev.location, city: value } };
        case 'location.latitude':
          return { ...prev, location: { ...prev.location, latitude: value } };
        case 'location.longitude':
          return { ...prev, location: { ...prev.location, longitude: value } };
        case 'contact.email':
          return { ...prev, contact: { ...prev.contact, email: value } };
        case 'contact.phone':
          return { ...prev, contact: { ...prev.contact, phone: value } };
        case 'contact.social_media.instagram':
          return {
            ...prev,
            contact: {
              ...prev.contact,
              social_media: { ...prev.contact.social_media, instagram: value },
            },
          };
        case 'contact.social_media.facebook':
          return {
            ...prev,
            contact: {
              ...prev.contact,
              social_media: { ...prev.contact.social_media, facebook: value },
            },
          };
        case 'attributes.photos':
          return { ...prev, attributes: { ...prev.attributes, photos: value } };
        case 'attributes.equipment':
          return { ...prev, attributes: { ...prev.attributes, equipment: value } };
        case 'attributes.services':
          return { ...prev, attributes: { ...prev.attributes, services: value } };
        case 'attributes.rules':
          return { ...prev, attributes: { ...prev.attributes, rules: value } };
        case 'pricing.monthly':
          return { ...prev, pricing: { ...prev.pricing, monthly: value } };
        case 'pricing.weekly':
          return { ...prev, pricing: { ...prev.pricing, weekly: value } };
        case 'pricing.daily':
          return { ...prev, pricing: { ...prev.pricing, daily: value } };
        case 'description':
          return { ...prev, description: value };
        case 'schedule':
          return { ...prev, schedule: value };
        case 'amenities':
          return { ...prev, amenities: value };
        case 'trial_allowed':
          return { ...prev, trial_allowed: value };
        default:
          return prev;
      }
    });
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
    updateField,
    currentStep,
    setCurrentStep,
    isStep1Complete,
    clearDraft,
    exportJSON,
  };
};
