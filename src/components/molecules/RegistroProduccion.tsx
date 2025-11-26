// src/components/molecules/RegistroProduccion.tsx
import React from 'react';
import { Input } from '../atoms/Input';
import { Button } from '../atoms/Button';
import { Select } from '../atoms/Select';

interface ProduccionDiaria {
  fecha: string;
  vacaId: string;
  cantidadLeche: number;
  calidadLeche: 'excelente' | 'buena' | 'regular' | 'mala';
  observaciones?: string;
}

interface RegistroProduccionProps {
  produccion: ProduccionDiaria;
  vacas: Array<{ id: string; nombre: string }>;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const RegistroProduccion: React.FC<RegistroProduccionProps> = ({ 
  produccion, 
  vacas, 
  onChange, 
  onSubmit 
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4 p-4 bg-white rounded-lg shadow">
      <h3 className="text-lg font-medium text-gray-900">Registro de Producción Diaria</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Fecha"
          name="fecha"
          type="date"
          value={produccion.fecha}
          onChange={onChange}
          required
        />
        
        <Select
          label="Vaca"
          name="vacaId"
          value={produccion.vacaId}
          onChange={onChange}
          options={vacas.map(v => ({ value: v.id, label: v.nombre }))}
          placeholder="Seleccione una vaca"
          required
        />
        
        <Input
          label="Cantidad de Leche (litros)"
          name="cantidadLeche"
          type="number"
          min="0"
          step="0.1"
          value={produccion.cantidadLeche}
          onChange={onChange}
          required
        />
        
        <Select
          label="Calidad de la Leche"
          name="calidadLeche"
          value={produccion.calidadLeche}
          onChange={onChange}
          options={[
            { value: 'excelente', label: 'Excelente' },
            { value: 'buena', label: 'Buena' },
            { value: 'regular', label: 'Regular' },
            { value: 'mala', label: 'Mala' },
          ]}
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Observaciones
        </label>
        <textarea
          name="observaciones"
          value={produccion.observaciones || ''}
          onChange={onChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          rows={3}
        />
      </div>
      
      <div className="flex justify-end">
        <Button 
          type="submit" 
          variant="solid"
          colorScheme="blue"
          className="px-4 py-2"
        >
          Guardar Registro
        </Button>
      </div>
    </form>
  );
};

export default RegistroProduccion;