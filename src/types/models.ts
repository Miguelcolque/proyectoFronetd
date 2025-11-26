export interface Vaca {
  id: string;
  nombre: string;
  raza: string;
  fechaNacimiento: string;
  peso: number;
  estadoSalud: 'excelente' | 'bueno' | 'regular' | 'malo';
  produccionLeche: number; // litros por día
  ultimoParto?: string;
}

export interface Empleado {
  id: string;
  nombre: string;
  apellido: string;
  cargo: 'veterinario' | 'granjero' | 'administrativo' | 'otro';
  fechaContratacion: string;
  salario: number;
  telefono: string;
  email: string;
}

export interface Produccion {
  id: string;
  fecha: string;
  idVaca: string;
  litrosLeche: number;
  calidadLeche: 'alta' | 'media' | 'baja';
  observaciones?: string;
}

export interface Distribucion {
  id: string;
  fecha: string;
  destino: string;
  cantidadLitros: number;
  precioPorLitro: number;
  estado: 'pendiente' | 'enviado' | 'entregado' | 'cancelado';
  detallesEnvio?: string;
}

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};
