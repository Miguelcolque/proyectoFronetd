import { useState, useEffect } from 'react';

interface Solicitud {
  solicitudFabricaID?: number;
  litrosSolicitados: number;
  fecha: string;
  estado: string;
}

export const CreacionSolicitud = () => {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [nuevaSolicitud, setNuevaSolicitud] = useState<{
    litrosSolicitados: string;
  }>({ litrosSolicitados: '' });

  const API_URL = 'https://proyecto1-production-daf8.up.railway.app/api/SolicitudesFabrica';

  const fetchSolicitudes = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Error al obtener las solicitudes');
      }
      const data = await response.json();
      setSolicitudes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNuevaSolicitud(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!nuevaSolicitud.litrosSolicitados || isNaN(Number(nuevaSolicitud.litrosSolicitados))) {
      setError('Por favor ingrese una cantidad válida');
      return;
    }

    try {
      setLoading(true);
      // Crear objeto con todos los campos requeridos
      const solicitudData = {
        litrosSolicitados: parseFloat(nuevaSolicitud.litrosSolicitados),
        fecha: new Date().toISOString(),
        estado: 'Pendiente'
        // El ID será generado automáticamente por el servidor
      };

      console.log('Enviando datos:', solicitudData); // Para depuración
      
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(solicitudData),
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error('Error en la respuesta:', errorData);
        throw new Error(`Error al crear la solicitud: ${response.status} ${response.statusText}`);
      }

      if (!response.ok) {
        throw new Error('Error al crear la solicitud');
      }

      // Reset form and hide it
      setNuevaSolicitud({ litrosSolicitados: '' });
      setShowForm(false);
      
      // Refresh the list
      await fetchSolicitudes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido al crear la solicitud');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSolicitudes();
  }, []);

  // Función para formatear la fecha
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Ordenar solicitudes por fecha (más recientes primero)
  const solicitudesOrdenadas = [...solicitudes].sort((a, b) => 
    new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  );

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Solicitudes de Leche</h1>
      
      <button 
        onClick={() => setShowForm(!showForm)}
        disabled={loading}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '20px'
        }}
      >
        {showForm ? 'Cancelar' : 'Solicitar Leche'}
      </button>

      {showForm && (
        <div style={{
          backgroundColor: '#f9f9f9',
          padding: '20px',
          borderRadius: '5px',
          marginBottom: '20px',
          border: '1px solid #ddd'
        }}>
          <h3>Nueva Solicitud de Leche</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{
                display: 'block',
                marginBottom: '5px',
                fontWeight: 'bold'
              }}>
                Cantidad de Litros:
              </label>
              <input
                type="number"
                name="litrosSolicitados"
                value={nuevaSolicitud.litrosSolicitados}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ddd',
                  fontSize: '16px'
                }}
                required
              />
            </div>
            <div>
              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#4CAF50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  marginRight: '10px'
                }}
              >
                {loading ? 'Enviando...' : 'Enviar Solicitud'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#f44336',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {error && <div style={{ color: 'red', marginBottom: '20px' }}>{error}</div>}

      <h2>Historial de Solicitudes</h2>
      {loading && solicitudes.length === 0 ? (
        <p>Cargando solicitudes...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Litros Solicitados</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Fecha</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {solicitudesOrdenadas.map((solicitud, index) => (
              <tr 
                key={solicitud.solicitudFabricaID || index} 
                style={{
                  backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white',
                  borderBottom: '1px solid #ddd'
                }}
              >
                <td style={{ padding: '12px' }}>{solicitud.solicitudFabricaID || 'N/A'}</td>
                <td style={{ padding: '12px' }}>{solicitud.litrosSolicitados} L</td>
                <td style={{ padding: '12px' }}>{formatDate(solicitud.fecha)}</td>
                <td style={{ 
                  padding: '12px',
                  color: solicitud.estado === 'Entregado' ? 'green' : 'orange',
                  fontWeight: solicitud.estado === 'Pendiente' ? 'bold' : 'normal'
                }}>
                  {solicitud.estado}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CreacionSolicitud;
