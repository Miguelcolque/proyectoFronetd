// src/components/molecules/VacaForm.tsx
import React from 'react';
import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';

interface VacaFormProps {
  formData: {
    nombre: string;
    raza: string;
    fechaNacimiento: string;
    estado: 'activa' | 'inactiva' | 'vendida';
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const VacaForm: React.FC<VacaFormProps> = ({ formData, onChange, onSubmit }) => {
  const razas = [
    { value: 'holstein', label: 'Holstein' },
    { value: 'jersey', label: 'Jersey' },
    { value: 'pardo', label: 'Pardo Suizo' },
  ];

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input
        label="Nombre"
        name="nombre"
        value={formData.nombre}
        onChange={onChange}
        required
      />
      
      <Select
        label="Raza"
        name="raza"
        value={formData.raza}
        onChange={onChange}
        options={razas}
        required
      />
      
      <Input
        label="Fecha de Nacimiento"
        name="fechaNacimiento"
        type="date"
        value={formData.fechaNacimiento}
        onChange={onChange}
        required
      />
      
      <Select
        label="Estado"
        name="estado"
        value={formData.estado}
        onChange={onChange}
        options={[
          { value: 'activa', label: 'Activa' },
          { value: 'inactiva', label: 'Inactiva' },
          { value: 'vendida', label: 'Vendida' },
        ]}
        required
      />
      
      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
      >
        Guardar Vaca
      </button>
    </form>
  );
};

export default VacaForm;