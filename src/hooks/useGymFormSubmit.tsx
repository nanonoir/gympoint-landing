import { useState } from 'react';
import type { GymFormData } from '../types/gym.types';

interface UseGymFormSubmitReturn {
  isSubmitting: boolean;
  submitStatus: 'idle' | 'success' | 'error';
  errorMessage: string;
  submitGymRequest: (formData: GymFormData) => Promise<boolean>;
  resetSubmitStatus: () => void;
}

type DeliveryChannel = 'backend' | 'web3forms';

interface BackendErrorPayload {
  error?: {
    message?: string;
  };
}

interface Web3FormsResponse {
  success?: boolean;
  message?: string;
}

const normalizePhotos = (photos: string[]) => (Array.isArray(photos) ? photos.slice(0, 1) : []);

export const useGymFormSubmit = (): UseGymFormSubmitReturn => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  const formatJSONForEmail = (data: GymFormData): string => {
    const photos = normalizePhotos(data.attributes.photos);
    const formatted = {
      '=== INFORMACION DEL GIMNASIO ===': '',
      Nombre: data.name,
      Descripcion: data.description || 'No proporcionada',

      '=== UBICACION ===': '',
      Direccion: data.location.address,
      Ciudad: data.location.city,
      Coordenadas: `Lat: ${data.location.latitude}, Lng: ${data.location.longitude}`,

      '=== CONTACTO ===': '',
      Email: data.contact.email || 'No proporcionado',
      Telefono: data.contact.phone,
      Instagram: data.contact.social_media.instagram || 'No proporcionado',
      Facebook: data.contact.social_media.facebook || 'No proporcionado',

      '=== HORARIOS ===': '',
      'Horarios de atencion': data.schedule
        .map((day) => (day.is_open ? `${day.day}: ${day.opens} - ${day.closes}` : `${day.day}: Cerrado`))
        .join('\n'),

      '=== SERVICIOS/TIPOS DE ENTRENAMIENTO ===': '',
      Servicios:
        data.attributes.services.length > 0 ? data.attributes.services.join(', ') : 'No especificados',

      '=== EQUIPAMIENTO ===': '',
      'Equipamiento por categoria':
        Object.keys(data.attributes.equipment).length > 0
          ? Object.entries(data.attributes.equipment)
              .map(
                ([category, items]) =>
                  `${category}: ${items.map((item) => `${item.name} (${item.quantity})`).join(', ')}`
              )
              .join('\n')
          : 'No especificado',

      '=== REGLAS ===': '',
      'Reglas del gimnasio': data.attributes.rules.length > 0 ? data.attributes.rules.join(', ') : 'No especificadas',

      '=== PRECIOS ===': '',
      'Cuota Mensual': data.pricing.monthly ? `$${data.pricing.monthly}` : 'No especificado',
      'Pase Semanal': data.pricing.weekly ? `$${data.pricing.weekly}` : 'No especificado',
      'Pase Diario': data.pricing.daily ? `$${data.pricing.daily}` : 'No especificado',

      '=== SERVICIOS ADICIONALES ===': '',
      Amenidades: data.amenities.length > 0 ? data.amenities.join(', ') : 'No especificadas',

      '=== FOTOS ===': '',
      'Total de fotos': photos.length,
      'URLs de fotos': photos.length > 0 ? photos.join('\n') : 'Sin fotos',

      '=== JSON COMPLETO (para base de datos) ===': '',
      JSON_DATA: JSON.stringify({ ...data, attributes: { ...data.attributes, photos } }, null, 2),
    };

    return Object.entries(formatted)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n\n');
  };

  const buildBackendPayload = (formData: GymFormData) => {
    const photos = normalizePhotos(formData.attributes.photos);

    return {
      name: formData.name.trim(),
      description: formData.description.trim() || 'Sin descripcion proporcionada',
      location: formData.location,
      contact: {
        ...formData.contact,
        email: formData.contact.email.trim() || undefined,
      },
      attributes: {
        ...formData.attributes,
        photos,
      },
      pricing: formData.pricing,
      schedule: formData.schedule,
      amenities: formData.amenities,
      trial_allowed: formData.trial_allowed ?? false,
    };
  };

  const submitToBackend = async (formData: GymFormData): Promise<void> => {
    const apiResponse = await fetch(`${API_URL}/api/gym-requests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(buildBackendPayload(formData)),
    });

    if (!apiResponse.ok) {
      let backendMessage = 'No pudimos guardar la solicitud en el backend.';

      try {
        const errorPayload = (await apiResponse.json()) as BackendErrorPayload;
        backendMessage = errorPayload.error?.message || backendMessage;
      } catch {
        backendMessage = `${backendMessage} Estado HTTP ${apiResponse.status}.`;
      }

      throw new Error(backendMessage);
    }
  };

  const submitToWeb3Forms = async (formData: GymFormData): Promise<void> => {
    if (!ACCESS_KEY) {
      throw new Error('No hay una access key de Web3Forms configurada.');
    }

    const photos = normalizePhotos(formData.attributes.photos);
    const submitData = new FormData();

    submitData.append('access_key', ACCESS_KEY);
    submitData.append('subject', `Nuevo Registro de Gimnasio: ${formData.name}`);
    submitData.append('from_name', 'GymPoint - Sistema de Registro');
    submitData.append('message', formatJSONForEmail({ ...formData, attributes: { ...formData.attributes, photos } }));
    submitData.append('gimnasio_nombre', formData.name);
    submitData.append('gimnasio_ciudad', formData.location.city);
    submitData.append('gimnasio_email', formData.contact.email || 'No proporcionado');
    submitData.append('gimnasio_telefono', formData.contact.phone);

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: submitData,
    });

    let result: Web3FormsResponse | null = null;

    try {
      result = (await response.json()) as Web3FormsResponse;
    } catch {
      throw new Error('Web3Forms respondio con un formato inesperado.');
    }

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Web3Forms no pudo procesar la solicitud.');
    }
  };

  const submitGymRequest = async (formData: GymFormData): Promise<boolean> => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      let deliveredBy: DeliveryChannel = 'backend';

      try {
        await submitToBackend(formData);
      } catch (backendError) {
        console.warn('Backend gym request failed, using Web3Forms fallback.', backendError);
        await submitToWeb3Forms(formData);
        deliveredBy = 'web3forms';
      }

      if (deliveredBy === 'backend') {
        try {
          await submitToWeb3Forms(formData);
        } catch (emailError) {
          console.warn('Web3Forms notification failed after backend success.', emailError);
        }
      }

      setSubmitStatus('success');
      setIsSubmitting(false);
      return true;
    } catch (error) {
      console.error('Error submitting gym request through all channels:', error);
      setSubmitStatus('error');
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'No pudimos enviar la solicitud. Por favor, intenta nuevamente.'
      );
      setIsSubmitting(false);
      return false;
    }
  };

  const resetSubmitStatus = () => {
    setSubmitStatus('idle');
    setErrorMessage('');
  };

  return {
    isSubmitting,
    submitStatus,
    errorMessage,
    submitGymRequest,
    resetSubmitStatus,
  };
};
