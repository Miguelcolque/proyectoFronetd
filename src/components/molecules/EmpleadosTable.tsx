// src/components/molecules/EmpleadosTable.tsx
import React from 'react';
import { Badge } from '../atoms/Badge';

interface Empleado {
  id: string;
  nombre: string;
  puesto: 'veterinario' | 'ordeñador' | 'administrativo' | 'otro';
  telefono: string;
  activo: boolean;
}

interface EmpleadosTableProps {
  empleados: Empleado[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const EmpleadosTable: React.FC<EmpleadosTableProps> = ({ empleados, onEdit, onDelete }) => {
  const getPuestoColor = (puesto: string) => {
    switch (puesto) {
      case 'veterinario': return 'blue';
      case 'ordeñador': return 'green';
      case 'administrativo': return 'purple';
      default: return 'gray';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg overflow-hidden">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Puesto</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teléfono</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {empleados.map((empleado) => (
            <tr key={empleado.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">{empleado.nombre}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <Badge colorScheme={getPuestoColor(empleado.puesto)}>
                  {empleado.puesto.charAt(0).toUpperCase() + empleado.puesto.slice(1)}
                </Badge>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">{empleado.telefono}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <Badge colorScheme={empleado.activo ? 'green' : 'red'}>
                  {empleado.activo ? 'Activo' : 'Inactivo'}
                </Badge>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => onEdit(empleado.id)}
                    className="text-blue-600 hover:text-blue-900"
                    aria-label="Editar"
                  >
                    Editar
                  </button>
                  <span className="text-gray-300">|</span>
                  <button
                    onClick={() => onDelete(empleado.id)}
                    className="text-red-600 hover:text-red-900"
                    aria-label="Eliminar"
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmpleadosTable;