// src/components/molecules/DistribucionForm.tsx
import React from 'react';
import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';
import { Button } from '../atoms/Button';

interface Distribucion {
  fecha: string;
  destino: string;
  cantidad: number;
  tipo: 'venta' | 'donacion' | 'consumo';
  precioUnitario?: number;
  comprador?: string;
  detalles?: string;
}

interface DistribucionFormProps {
  distribucion: Distribucion;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  isEditing?: boolean;
  onCancel?: () => void;
}

export const DistribucionForm: React.FC<DistribucionFormProps> = ({
  distribucion,
  onChange,
  onSubmit,
  isEditing = false,
  onCancel,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Fecha"
          name="fecha"
          type="date"
          value={distribucion.fecha}
          onChange={onChange}
          required
        />
        
        <Select
          label="Tipo de Distribución"
          name="tipo"
          value={distribucion.tipo}
          onChange={onChange}
          options={[
            { value: 'venta', label: 'Venta' },
            { value: 'donacion', label: 'Donación' },
            { value: 'consumo', label: 'Consumo Interno' },
          ]}
          required
        />
        
        <Input
          label="Destino"
          name="destino"
          value={distribucion.destino}
          onChange={onChange}
          placeholder="Ej: Tienda XYZ, Escuela ABC, etc."
          required
        />
        
        <Input
          label="Cantidad (litros)"
          name="cantidad"
          type="number"
          min="0.1"
          step="0.1"
          value={distribucion.cantidad}
          onChange={onChange}
          required
        />
        
        {distribucion.tipo === 'venta' && (
          <>
            <Input
              label="Precio Unitario"
              name="precioUnitario"
              type="number"
              min="0"
              step="0.01"
              value={distribucion.precioUnitario || ''}
              onChange={onChange}
              required={distribucion.tipo === 'venta'}
              prefix="$"
            />
            
            <Input
              label="Comprador"
              name="comprador"
              value={distribucion.comprador || ''}
              onChange={onChange}
              placeholder="Nombre del comprador"
              required={distribucion.tipo === 'venta'}
            />
          </>
        )}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Detalles Adicionales
        </label>
        <textarea
          name="detalles"
          value={distribucion.detalles || ''}
          onChange={onChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          rows={3}
          placeholder="Información adicional sobre la distribución..."
        />
      </div>
      
      <div className="flex justify-end space-x-3 pt-4">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            colorScheme="gray"
            onClick={onCancel}
          >
            Cancelar
          </Button>
        )}
        
        <Button type="submit" colorScheme="blue">
          {isEditing ? 'Actualizar' : 'Registrar'} Distribución
        </Button>
      </div>
    </form>
  );
};

export default DistribucionForm;