// src/components/molecules/ResumenProduccion.tsx
import React from 'react';
import { Progress } from '../atoms/Progress';
import { Divider } from '../atoms/Divider';

interface ResumenProduccionProps {
  totalLeche: number;
  metaDiaria: number;
  promedioDiario: number;
  variacionSemanal: number;
  vacasActivas: number;
}

export const ResumenProduccion: React.FC<ResumenProduccionProps> = ({
  totalLeche,
  metaDiaria,
  promedioDiario,
  variacionSemanal,
  vacasActivas,
}) => {
  const porcentajeMeta = Math.min(Math.round((totalLeche / metaDiaria) * 100), 100);
  const esPositivo = variacionSemanal >= 0;

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Resumen de Producción</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Producción del Día */}
        <div className="p-4 border rounded-lg">
          <p className="text-sm font-medium text-gray-500">Producción del Día</p>
          <p className="text-2xl font-bold text-gray-900">{totalLeche.toFixed(1)} L</p>
          <Progress 
            value={porcentajeMeta} 
            max={100} 
            colorScheme={porcentajeMeta > 80 ? 'green' : porcentajeMeta > 50 ? 'yellow' : 'red'}
            showLabel
          />
          <p className="text-xs text-gray-500 mt-1">
            {porcentajeMeta}% de la meta diaria ({metaDiaria}L)
          </p>
        </div>
        
        {/* Promedio Diario */}
        <div className="p-4 border rounded-lg">
          <p className="text-sm font-medium text-gray-500">Promedio Diario</p>
          <p className="text-2xl font-bold text-gray-900">{promedioDiario.toFixed(1)} L</p>
          <p className="text-sm text-gray-500">Últimos 7 días</p>
        </div>
        
        {/* Variación Semanal */}
        <div className="p-4 border rounded-lg">
          <p className="text-sm font-medium text-gray-500">Variación Semanal</p>
          <div className="flex items-center">
            <p className={`text-2xl font-bold ${esPositivo ? 'text-green-600' : 'text-red-600'}`}>
              {esPositivo ? '+' : ''}{variacionSemanal}%
            </p>
            {esPositivo ? (
              <span className="ml-2 text-green-600">↑</span>
            ) : (
              <span className="ml-2 text-red-600">↓</span>
            )}
          </div>
          <p className="text-xs text-gray-500">vs semana anterior</p>
        </div>
        
        {/* Vacas Activas */}
        <div className="p-4 border rounded-lg">
          <p className="text-sm font-medium text-gray-500">Vacas en Producción</p>
          <p className="text-2xl font-bold text-gray-900">{vacasActivas}</p>
          <div className="h-2 bg-gray-200 rounded-full mt-2">
            <div 
              className="h-full bg-blue-500 rounded-full" 
              style={{ width: `${Math.min((vacasActivas / 100) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      <Divider className="my-6" />
      
      <div className="text-sm text-gray-600">
        <p>• La producción se actualiza cada 24 horas</p>
        <p>• Meta diaria basada en la capacidad del hato</p>
      </div>
    </div>
  );
};

export default ResumenProduccion;