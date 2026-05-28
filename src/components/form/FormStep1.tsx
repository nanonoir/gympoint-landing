import { useState } from 'react';
import validator from 'validator';
import { Input } from '../ui/Input';
import type { GymFormData } from '../../types/gym.types';
import { LocationInput } from '../ui/LocationInput';

interface FormStep1Props {
  formData: GymFormData;
  updateName: (name: GymFormData['name']) => void;
  updateLocation: (location: GymFormData['location']) => void;
  updateContactEmail: (email: GymFormData['contact']['email']) => void;
  updateContactPhone: (phone: GymFormData['contact']['phone']) => void;
}

export const FormStep1: React.FC<FormStep1Props> = ({
  formData,
  updateName,
  updateLocation,
  updateContactEmail,
  updateContactPhone,
}) => {
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    updateContactEmail(value);
    
    if (value && !validator.isEmail(value)) {
      setErrors(prev => ({ ...prev, email: 'Email inválido' }));
    } else {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    updateContactPhone(value);
    
    const phoneRegex = /^(\+54)?[\s]?[\d\s]{8,15}$/;
    if (value && !phoneRegex.test(value)) {
      setErrors(prev => ({ ...prev, phone: 'Formato: +54 362 4999999 o 362 4999999' }));
    } else {
      setErrors(prev => ({ ...prev, phone: '' }));
    }
  };

  // Manejar cambio de ubicación desde el mapa
  const handleLocationChange = (data: {
    address: string;
    city: string;
    latitude: number | null;
    longitude: number | null;
  }) => {
    updateLocation(data);
  };

  return (
    <div className="space-y-6">
      {/* Nombre del Gimnasio */}
      <Input
        label="¿Cómo se llama el gimnasio? *"
        type="text"
        value={formData.name}
        onChange={(e) => updateName(e.target.value)}
        placeholder="Ej: FitCenter Norte"
        helperText="Nombre oficial del gimnasio"
        required
      />

      {/* Mapa de Ubicación */}
      <div>
        <LocationInput
          address={formData.location.address}
          city={formData.location.city}
          latitude={formData.location.latitude}
          longitude={formData.location.longitude}
          onLocationChange={handleLocationChange}
        />
      </div>

      {/* Email */}
      <Input
        label="Correo electrónico de contacto"
        type="email"
        value={formData.contact.email}
        onChange={handleEmailChange}
        placeholder="info@gimnasio.com"
        error={errors.email}
        helperText={errors.email ? '' : 'Email de contacto (opcional)'}
      />

      {/* Teléfono */}
      <Input
        label="Teléfono / Celular de contacto *"
        type="tel"
        value={formData.contact.phone}
        onChange={handlePhoneChange}
        placeholder="+54 362 4999999"
        error={errors.phone}
        helperText={errors.phone ? '' : 'Número de contacto del gimnasio'}
        required
      />
    </div>
  );
};
