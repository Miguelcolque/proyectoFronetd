import React, { useState, useEffect } from 'react';

interface Vaca {
  vacaID: number;
  codigoVaca: string;
  raza: string;
  peso: number;
  estadoSalud: string;
  activo: boolean;
  fechaCreacion: string;
  producciones: any[];
}

const VACAS_API_URL = 'https://proyecto1-production-daf8.up.railway.app/api/vacas';
const REVISIONES_API_URL = 'https://veterinaria-production-5cbc.up.railway.app/api/Revisions/GetRevisiones';

const Vacas: React.FC = () => {
  const [vacas, setVacas] = useState<Vaca[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [modalAbierto, setModalAbierto] = useState<boolean>(false);
  const [vacaActual, setVacaActual] = useState<Partial<Vaca>>({
    vacaID: 0,
    codigoVaca: '',
    raza: '',
    peso: 0,
    estadoSalud: 'Saludable',
    activo: true,
    fechaCreacion: new Date().toISOString().slice(0, 16),
    producciones: []
  });
  const [esEdicion, setEsEdicion] = useState<boolean>(false);

  // Estados para los filtros
  const [filtroCodigo, setFiltroCodigo] = useState<string>('');
  const [filtroRaza, setFiltroRaza] = useState<string>('');
  const [filtroEstado, setFiltroEstado] = useState<string>('');
  const [mostrarSoloActivas, setMostrarSoloActivas] = useState<boolean | null>(null);
  const [revisiones, setRevisiones] = useState<any[]>([]);
  const [mostrarRevisiones, setMostrarRevisiones] = useState<boolean>(false);

  // Obtener todas las vacas
  const obtenerVacas = async () => {
    try {
      setLoading(true);
      const response = await fetch(VACAS_API_URL);
      if (!response.ok) {
        throw new Error('Error al obtener las vacas');
      }
      const data = await response.json();
      setVacas(data);
      setError(null);
    } catch (err) {
      console.error('Error al obtener vacas:', err);
      setError(`Error al cargar las vacas: ${err instanceof Error ? err.message : 'Error desconocido'}`);
    } finally {
      setLoading(false);
    }
  };

  const obtenerRevisionesSalud = async () => {
    try {
      setLoading(true);
      const response = await fetch(REVISIONES_API_URL);
      if (!response.ok) {
        throw new Error('Error al obtener las revisiones de salud');
      }
      const data = await response.json();
      setRevisiones(data);
      setMostrarRevisiones(true);
      setError(null);
    } catch (err) {
      console.error('Error al obtener revisiones:', err);
      setError(`Error al cargar las revisiones de salud: ${err instanceof Error ? err.message : 'Error desconocido'}`);
    } finally {
      setLoading(false);
    }
  };

  // Cargar las vacas al montar el componente
  useEffect(() => {
    obtenerVacas();
  }, []);

  // Manejar cambios en los inputs del formulario
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    setVacaActual(prev => ({
      ...prev,
      [name]: type === 'number' 
        ? parseFloat(value) || 0
        : type === 'checkbox'
          ? (e.target as HTMLInputElement).checked
          : value
    }));
  };

  // Abrir modal para crear nueva vaca
  const abrirModalNuevaVaca = () => {
    // Buscar el siguiente ID disponible
    const siguienteId = vacas.length > 0 
      ? Math.max(...vacas.map(v => v.vacaID)) + 1 
      : 1;

    setVacaActual({
      vacaID: siguienteId,
      codigoVaca: '',
      raza: '',
      peso: 0,
      estadoSalud: 'Saludable',
      activo: true,
      fechaCreacion: new Date().toISOString().slice(0, 16),
      producciones: []
    });
    setEsEdicion(false);
    setModalAbierto(true);
    setError(null);
  };

  // Abrir modal para editar vaca
  const abrirModalEditarVaca = (vaca: Vaca) => {
    setVacaActual({
      ...vaca,
      // Asegurar que la fecha esté en el formato correcto para el input datetime-local
      fechaCreacion: vaca.fechaCreacion 
        ? new Date(vaca.fechaCreacion).toISOString().slice(0, 16) 
        : new Date().toISOString().slice(0, 16)
    });
    setEsEdicion(true);
    setModalAbierto(true);
    setError(null);
  };

  // Cerrar modal
  const cerrarModal = () => {
    setModalAbierto(false);
    setVacaActual({
      vacaID: 0,
      codigoVaca: '',
      raza: '',
      peso: 0,
      estadoSalud: 'Saludable',
      activo: true,
      fechaCreacion: new Date().toISOString().slice(0, 16),
      producciones: []
    });
    setError(null);
  };

  // Enviar formulario (crear o actualizar)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validar campos requeridos
    if (!vacaActual.vacaID || vacaActual.vacaID <= 0) {
      setError('El ID de la vaca es requerido y debe ser mayor a 0');
      return;
    }

    if (!vacaActual.codigoVaca) {
      setError('El código de vaca es requerido');
      return;
    }

    try {
      const url = esEdicion && vacaActual.vacaID 
        ? `${VACAS_API_URL}/${vacaActual.vacaID}`
        : VACAS_API_URL;

      const method = esEdicion ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...vacaActual,
          // Asegurar que la fecha esté en formato ISO
          fechaCreacion: new Date(vacaActual.fechaCreacion || new Date()).toISOString(),
          // Asegurar que el ID sea un número
          vacaID: Number(vacaActual.vacaID)
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Error al guardar la vaca');
      }

      // Actualizar la lista
      await obtenerVacas();
      cerrarModal();
    } catch (err) {
      console.error('Error al guardar la vaca:', err);
      setError(`Error al guardar: ${err instanceof Error ? err.message : 'Error desconocido'}`);
    }
  };

  // Eliminar vaca
  const eliminarVaca = async (id: number) => {
    if (window.confirm('¿Está seguro de que desea eliminar esta vaca?')) {
      try {
        const response = await fetch(`${VACAS_API_URL}/${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          throw new Error('Error al eliminar la vaca');
        }

        // Actualizar la lista de vacas
        await obtenerVacas();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido al eliminar');
      }
    }
  };

  // Filtrar vacas según los filtros aplicados
  const vacasFiltradas = vacas.filter(vaca => {
    const cumpleFiltroActivo = mostrarSoloActivas === null || vaca.activo === mostrarSoloActivas;
    return (
      cumpleFiltroActivo &&
      vaca.codigoVaca.toLowerCase().includes(filtroCodigo.toLowerCase()) &&
      (filtroRaza === '' || vaca.raza.toLowerCase().includes(filtroRaza.toLowerCase())) &&
      (filtroEstado === '' || vaca.estadoSalud === filtroEstado)
    );
  });

  // Opciones para el select de estado de salud
  const estadosSalud = [
    'Saludable', 
    'Enferma', 
    'En Terapia', 
    'Peñada',
    'En Producción', 
    'Retirada', 
    'Muerta'
  ];

  // Estilos
  const containerStyle = {
    padding: '1rem',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  };

  const buttonStyle = {
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    marginLeft: '0.5rem',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse' as const,
    marginTop: '1rem',
  };

  const thStyle = {
    backgroundColor: '#f2f2f2',
    padding: '0.75rem',
    textAlign: 'left' as const,
    borderBottom: '1px solid #ddd',
  };

  const tdStyle = {
    padding: '0.75rem',
    borderBottom: '1px solid #ddd',
  };

  const modalStyle = {
    position: 'fixed' as const,
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  };

  const modalContentStyle = {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    width: '100%',
    maxWidth: '500px',
  };

  const formGroupStyle = {
    marginBottom: '1rem',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
  };

  const inputStyle = {
    width: '100%',
    padding: '0.5rem',
    borderRadius: '4px',
    border: '1px solid #ddd',
  };

  const buttonGroupStyle = {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '1rem',
  };

  const cancelButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#f44336',
    marginRight: '0.5rem',
  };

  // Estilos eliminados ya que no se utilizan


  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1>Gestión de Vacas</h1>
        <div>
          <button
            onClick={obtenerRevisionesSalud}
            style={{ ...buttonStyle, backgroundColor: '#2196F3', marginRight: '0.5rem' }}
          >
            {mostrarRevisiones ? 'Ocultar Revisiones' : 'Ver Revisiones de Salud'}
          </button>
          <button 
            onClick={abrirModalNuevaVaca}
            style={buttonStyle}
          >
            + Nueva Vaca
          </button>
        </div>
      </div>

      {/* Filtros (ocultos) */}
      <div style={{ display: 'none' }}>
        <input
          type="text"
          value={filtroCodigo}
          onChange={(e) => setFiltroCodigo(e.target.value)}
        />
        <input
          type="text"
          value={filtroRaza}
          onChange={(e) => setFiltroRaza(e.target.value)}
        />
        <select
          value={filtroEstado}
          onChange={(e) => setFiltroEstado(e.target.value)}
        >
          <option value="">Todos los estados</option>
          <option value="Saludable">Saludable</option>
          <option value="Enferma">Enferma</option>
          <option value="En tratamiento">En tratamiento</option>
          <option value="Crítica">Crítica</option>
        </select>
        <input
          type="radio"
          name="estadoActivo"
          checked={mostrarSoloActivas === true}
          onChange={() => setMostrarSoloActivas(true)}
        />
        <input
          type="radio"
          name="estadoActivo"
          checked={mostrarSoloActivas === false}
          onChange={() => setMostrarSoloActivas(false)}
        />
        <input
          type="radio"
          name="estadoActivo"
          checked={mostrarSoloActivas === null}
          onChange={() => setMostrarSoloActivas(null)}
        />
        <button onClick={obtenerRevisionesSalud}>
          {mostrarRevisiones ? 'Ocultar' : 'Mostrar'} Estado de Salud
        </button>
      </div>
      
      {/* Modal de Revisiones de Salud */}
      {mostrarRevisiones && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Estado de Salud de las Vacas</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200 rounded">
              <thead>
                <tr className="bg-gray-100">
                  <th className="py-2 px-4 border-b">Fecha Revisión</th>
                  <th className="py-2 px-4 border-b">Condición</th>
                  <th className="py-2 px-4 border-b">Fecha Recuperación</th>
                  <th className="py-2 px-4 border-b">Diagnóstico</th>
                  <th className="py-2 px-4 border-b">Temperatura</th>
                  <th className="py-2 px-4 border-b">Peso Actual</th>
                  <th className="py-2 px-4 border-b">Tratamiento</th>
                  <th className="py-2 px-4 border-b">Observaciones</th>
                </tr>
              </thead>
              <tbody>
                {revisiones.length > 0 ? (
                  revisiones.map((revision, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-2 px-4 border-b">{revision.fechaRevision}</td>
                      <td className="py-2 px-4 border-b">{revision.condicion}</td>
                      <td className="py-2 px-4 border-b">{revision.fechaRecuperacion || 'N/A'}</td>
                      <td className="py-2 px-4 border-b">{revision.diagnostico}</td>
                      <td className="py-2 px-4 border-b">{revision.temperatura}°C</td>
                      <td className="py-2 px-4 border-b">{revision.pesoActual} kg</td>
                      <td className="py-2 px-4 border-b">{revision.tratamiento || 'N/A'}</td>
                      <td className="py-2 px-4 border-b">{revision.observaciones || 'Sin observaciones'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-4 text-center text-gray-500">
                      No hay datos de revisiones disponibles
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {loading ? (
        <p>Cargando vacas...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>Error: {error}</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Código</th>
              <th style={thStyle}>Raza</th>
              <th style={thStyle}>Peso (kg)</th>
              <th style={thStyle}>Estado de salud</th>
              <th style={thStyle}>Activa</th>
              <th style={thStyle}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {vacasFiltradas.length > 0 ? (
              vacasFiltradas.map((vaca) => (
                <tr key={vaca.vacaID}>
                  <td style={tdStyle}>{vaca.vacaID}</td>
                  <td style={tdStyle}>{vaca.codigoVaca}</td>
                  <td style={tdStyle}>{vaca.raza || '-'}</td>
                  <td style={tdStyle}>{vaca.peso.toFixed(2)}</td>
                  <td style={tdStyle}>{vaca.estadoSalud}</td>
                  <td style={tdStyle}>{vaca.activo ? 'Sí' : 'No'}</td>
                  <td style={tdStyle}>
                    <button 
                      onClick={() => abrirModalEditarVaca(vaca)}
                      style={{ ...buttonStyle, backgroundColor: '#2196F3' }}
                    >
                      Editar
                    </button>
                    <button 
                      onClick={() => eliminarVaca(vaca.vacaID)}
                      style={{ ...buttonStyle, backgroundColor: '#f44336', marginLeft: '0.5rem' }}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '1rem' }}>
                  No se encontraron vacas que coincidan con los filtros
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* Modal para crear/editar vaca */}
      {modalAbierto && (
        <div style={modalStyle}>
          <div style={modalContentStyle}>
            <h2>{esEdicion ? 'Editar Vaca' : 'Nueva Vaca'}</h2>
            <form onSubmit={handleSubmit}>
              <div style={formGroupStyle}>
                <label style={labelStyle}>ID de Vaca *</label>
                <input
                  type="number"
                  name="vacaID"
                  value={vacaActual.vacaID || ''}
                  onChange={handleInputChange}
                  style={inputStyle}
                  required
                  min="1"
                  disabled={esEdicion}
                />
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>Código de Vaca *</label>
                <input
                  type="text"
                  name="codigoVaca"
                  value={vacaActual.codigoVaca || ''}
                  onChange={handleInputChange}
                  style={inputStyle}
                  required
                  maxLength={20}
                  placeholder="Ej: HOL-001"
                />
              </div>
              
              <div style={formGroupStyle}>
                <label style={labelStyle}>Raza</label>
                <input
                  type="text"
                  name="raza"
                  value={vacaActual.raza || ''}
                  onChange={handleInputChange}
                  style={inputStyle}
                  maxLength={50}
                  placeholder="Ej: Holstein, Jersey, etc."
                />
              </div>
              
              <div style={formGroupStyle}>
                <label style={labelStyle}>Peso (kg) *</label>
                <input
                  type="number"
                  name="peso"
                  value={vacaActual.peso || ''}
                  onChange={handleInputChange}
                  style={inputStyle}
                  step="0.01"
                  min="0"
                  max="2000"
                  required
                  placeholder="Ej: 450.50"
                />
              </div>
              
              <div style={formGroupStyle}>
                <label style={labelStyle}>Estado de salud *</label>
                <select
                  name="estadoSalud"
                  value={vacaActual.estadoSalud || 'Saludable'}
                  onChange={handleInputChange}
                  style={{ ...inputStyle, padding: '0.5rem' }}
                  required
                >
                  <option value="">Seleccione un estado</option>
                  {estadosSalud.map((estado) => (
                    <option key={estado} value={estado}>
                      {estado}
                    </option>
                  ))}
                </select>
              </div>
              
              <div style={formGroupStyle}>
                <label style={labelStyle}>Fecha de Creación *</label>
                <input
                  type="datetime-local"
                  name="fechaCreacion"
                  value={vacaActual.fechaCreacion || ''}
                  onChange={handleInputChange}
                  style={inputStyle}
                  required
                />
              </div>

              <div style={formGroupStyle}>
                <label style={{ ...labelStyle, display: 'inline-flex', alignItems: 'center' }}>
                  <input
                    type="checkbox"
                    name="activo"
                    checked={vacaActual.activo || false}
                    onChange={(e) => 
                      setVacaActual({
                        ...vacaActual,
                        activo: e.target.checked
                      })
                    }
                    style={{ marginRight: '0.5rem' }}
                  />
                  Activa
                </label>
              </div>
              
              <div style={buttonGroupStyle}>
                <button 
                  type="button" 
                  onClick={cerrarModal}
                  style={cancelButtonStyle}
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  style={buttonStyle}
                >
                  {esEdicion ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </div>
    
  );
};

export default Vacas;
