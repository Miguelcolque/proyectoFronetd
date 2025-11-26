import React, { useState, useEffect } from 'react';

interface Solicitud {
  solicitudFabricaID?: number | string;  // Hacerlo compatible con string para MongoDB
  _id?: string;  // Añadir soporte para _id de MongoDB
  litrosSolicitados: number;
  fecha: string;
  estado: string;
  activo?: boolean;
}

const API_URL = 'https://proyecto1-production-daf8.up.railway.app/api/SolicitudesFabrica';

const Solicitud: React.FC = () => {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [editingSolicitud, setEditingSolicitud] = useState<Solicitud | null>(null);
  const [editForm, setEditForm] = useState({
    litrosSolicitados: '',
    estado: 'Pendiente'
  });

  // Obtener todas las solicitudes
  const fetchSolicitudes = async () => {
    try {
      setLoading(true);
      console.log('Solicitando datos de:', API_URL);
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error en la respuesta del servidor:', errorText);
        throw new Error(`Error al obtener las solicitudes: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log('Datos recibidos del servidor:', data);
      
      if (!Array.isArray(data)) {
        throw new Error('La respuesta del servidor no es un array');
      }
      
      // Mapear los datos para asegurar un formato consistente
      const solicitudesMapeadas = data.map((solicitud: any, index: number) => {
        // Extraer el ID numérico asegurándonos de que sea un número
        const id = Number(
          solicitud.SolicitudFabricaID || 
          solicitud.solicitudFabricaID || 
          solicitud.id || 
          solicitud._id || 
          (index + 1) // Usar el índice + 1 como último recurso
        );
        
        if (isNaN(id)) {
          console.error('No se pudo obtener un ID numérico para la solicitud:', solicitud);
          throw new Error('Formato de ID inválido en los datos del servidor');
        }
        
        return {
          ...solicitud,
          // Asegurarse de que el ID sea un número
          solicitudFabricaID: id,
          // Mapear los campos con diferentes mayúsculas/minúsculas
          litrosSolicitados: Number(solicitud.LitrosSolicitados || solicitud.litrosSolicitados || 0),
          fecha: solicitud.Fecha || solicitud.fecha || new Date().toISOString(),
          estado: solicitud.Estado || solicitud.estado || 'Pendiente',
          activo: solicitud.Activo !== undefined ? Boolean(solicitud.Activo) : true
        };
      });
      
      console.log('Solicitudes mapeadas:', solicitudesMapeadas);
      setSolicitudes(solicitudesMapeadas);
    } catch (err) {
      console.error('Error al cargar las solicitudes:', err);
      setError(err instanceof Error ? err.message : 'Error desconocido al cargar las solicitudes');
    } finally {
      setLoading(false);
    }
  };

  // Eliminar (desactivar) una solicitud
  const handleDelete = async (id: number | string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta solicitud?')) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Error al eliminar la solicitud');
        }
        
        // Actualizar el estado local eliminando la solicitud
        setSolicitudes(solicitudes.filter(s => s.solicitudFabricaID !== id));
        setError(null);
      } catch (err) {
        console.error('Error al eliminar la solicitud:', err);
        setError(err instanceof Error ? err.message : 'Error al eliminar la solicitud');
      }
    }
  };

  // Iniciar la edición de una solicitud
  const startEditing = (solicitud: Solicitud) => {
    console.log('Datos completos de la solicitud:', JSON.stringify(solicitud, null, 2));
    
    if (!solicitud) {
      const errorMsg = 'No se proporcionó una solicitud para editar';
      console.error(errorMsg);
      setError(errorMsg);
      return;
    }
    
    // Verificar si el ID existe
    const solicitudId = solicitud.solicitudFabricaID || solicitud._id;
    
    if (!solicitudId) {
      const errorMsg = 'La solicitud no tiene un ID válido';
      console.error(errorMsg, { solicitud });
      setError(errorMsg);
      return;
    }
    
    // Crear una copia de la solicitud con el ID asegurado
    const solicitudConId = { 
      ...solicitud, 
      solicitudFabricaID: solicitudId, // Asegurar que siempre haya un ID
      _id: solicitud._id || String(solicitudId) // Mantener el _id si existe
    };
    
    setEditingSolicitud(solicitudConId);
    setEditForm({
      litrosSolicitados: String(solicitud.litrosSolicitados || ''),
      estado: solicitud.estado || 'Pendiente'
    });
    
    // Limpiar cualquier error previo
    setError(null);
  };

  // Manejar cambios en el formulario de edición
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Actualizar una solicitud existente
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Iniciando actualización, editingSolicitud:', editingSolicitud);
    
    if (!editingSolicitud) {
      const errorMsg = 'No hay ninguna solicitud seleccionada para editar';
      console.error(errorMsg);
      setError(errorMsg);
      return;
    }
    
    // Asegurarse de que tengamos un ID numérico válido
    const solicitudId = Number(editingSolicitud.solicitudFabricaID);
    
    if (isNaN(solicitudId) || solicitudId <= 0) {
      const errorMsg = 'ID de solicitud inválido. No se puede actualizar.';
      console.error(errorMsg, { solicitudId, editingSolicitud });
      setError(errorMsg);
      return;
    }
    
    if (!solicitudId) {
      const errorMsg = 'No se pudo determinar el ID de la solicitud';
      console.error(errorMsg, { editingSolicitud });
      setError(errorMsg);
      return;
    }
    
    console.log('ID de solicitud a actualizar:', solicitudId);

    try {
      setError(null);
      
      // Crear el objeto con solo los campos necesarios
      const datosActualizacion = {
        ...editingSolicitud, // Mantener todos los datos existentes
        estado: editForm.estado || editingSolicitud.estado,
        // Asegurarse de que el ID esté incluido
        solicitudFabricaID: solicitudId,
        // Mantener la fecha original si existe
        fecha: editingSolicitud.fecha || new Date().toISOString(),
        activo: true
      };
      
      console.log('Datos a enviar a la API:', datosActualizacion);

      console.log('Enviando datos de actualización:', datosActualizacion);
      
      const url = `${API_URL}/${solicitudId}`;
      console.log('URL de la API:', url);
      console.log('URL de la solicitud PUT:', url);

      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(datosActualizacion),
      });

      let updatedSolicitud;
      
      // Verificar si hay contenido en la respuesta antes de intentar parsear JSON
      const responseText = await response.text();
      
      if (!response.ok) {
        console.error('Error en la respuesta del servidor:', response.status, response.statusText, responseText);
        throw new Error(`Error al actualizar la solicitud: ${response.status} ${response.statusText}`);
      }

      // Si la respuesta está vacía, usar los datos que enviamos
      if (!responseText.trim()) {
        console.log('El servidor devolvió una respuesta vacía. Usando datos de actualización locales.');
        updatedSolicitud = datosActualizacion;
      } else {
        try {
          updatedSolicitud = JSON.parse(responseText);
        } catch (e) {
          console.warn('No se pudo analizar la respuesta JSON. Usando datos de actualización locales.');
          updatedSolicitud = datosActualizacion;
        }
      }
      
      console.log('Solicitud actualizada:', updatedSolicitud);
      
      // Actualizar el estado local con los nuevos datos
      setSolicitudes(solicitudes.map(s => 
        s.solicitudFabricaID === solicitudId 
          ? { ...s, ...updatedSolicitud, solicitudFabricaID: solicitudId } 
          : s
      ));
      
      // Cerrar el formulario de edición
      setEditingSolicitud(null);
      setError(null);
    } catch (err) {
      console.error('Error al actualizar la solicitud:', err);
      setError(err instanceof Error ? err.message : 'Error al actualizar la solicitud');
    }
  };

  // Cancelar la edición
  const cancelEdit = () => {
    setEditingSolicitud(null);
    setError(null);
  };

  // Navegar a la vista de creación de solicitud
  const handleCreateSolicitud = () => {
    window.location.hash = 'crear-solicitud';
  };

  // Cargar las solicitudes al montar el componente
  useEffect(() => {
    fetchSolicitudes();
  }, []);

  // Estilos
  const containerStyle = {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  };

  const titleStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
  };

  const buttonStyle = {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '10px 15px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse' as const,
    marginTop: '20px',
  };

  const thStyle = {
    backgroundColor: '#f2f2f2',
    padding: '12px',
    textAlign: 'left' as const,
    borderBottom: '1px solid #ddd',
  };

  const tdStyle = {
    padding: '12px',
    borderBottom: '1px solid #ddd',
  };

  const actionButtonStyle = {
    padding: '5px 10px',
    margin: '0 5px',
    cursor: 'pointer',
    border: 'none',
    borderRadius: '4px',
  };

  const editButtonStyle = {
    ...actionButtonStyle,
    backgroundColor: '#2196F3',
    color: 'white',
  };

  const deleteButtonStyle = {
    ...actionButtonStyle,
    backgroundColor: '#f44336',
    color: 'white',
  };

  if (loading) return <div style={containerStyle}>Cargando...</div>;
  if (error) return <div style={containerStyle}>Error: {error}</div>;

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Solicitudes de Fábrica</h1>
        <button 
          onClick={handleCreateSolicitud}
          style={buttonStyle}
        >
          Crear Solicitud
        </button>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Litros Solicitados</th>
            <th style={thStyle}>Fecha</th>
            <th style={thStyle}>Estado</th>
            <th style={thStyle}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {solicitudes.map((solicitud, index) => (
            <tr key={`solicitud-${solicitud.solicitudFabricaID || index}`}>
              <td style={tdStyle}>{solicitud.solicitudFabricaID}</td>
              <td style={tdStyle}>{solicitud.litrosSolicitados}</td>
              <td style={tdStyle}>{new Date(solicitud.fecha).toLocaleDateString()}</td>
              <td style={tdStyle}>
                <span style={{ 
                  color: solicitud.estado === 'Pendiente' ? '#FFA500' : 
                         solicitud.estado === 'Entregado' ? '#4CAF50' : '#f44336',
                  fontWeight: 'bold'
                }}>
                  {solicitud.estado}
                </span>
              </td>
              <td style={tdStyle}>
                <button 
                  style={editButtonStyle}
                  onClick={() => startEditing(solicitud)}
                >
                  Editar
                </button>
                <button 
                  style={deleteButtonStyle}
                  onClick={() => solicitud.solicitudFabricaID !== undefined && handleDelete(solicitud.solicitudFabricaID)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Formulario de edición */}
      {editingSolicitud && (
        <div style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#f9f9f9',
          borderRadius: '5px',
          border: '1px solid #ddd'
        }}>
          <h3>Editar Solicitud #{editingSolicitud.solicitudFabricaID}</h3>
          <form onSubmit={handleUpdate} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            maxWidth: '500px',
            marginTop: '15px'
          }}>
            <div>
              <label style={{
                display: 'block',
                fontWeight: 'bold'
              }}>
                Estado:
              </label>
              <select
                name="estado"
                value={editForm.estado}
                onChange={handleEditChange}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ddd'
                }}
                required
              >
                <option value="Pendiente">Pendiente</option>
                <option value="Entregado">Entregado</option>
                <option value="Rechazada">Rechazada</option>
              </select>
            </div>
            
            {error && (
              <div style={{ color: 'red', margin: '10px 0' }}>
                {error}
              </div>
            )}
            
            <div style={{
              display: 'flex',
              gap: '10px',
              marginTop: '10px'
            }}>
              <button
                type="submit"
                style={{
                  ...buttonStyle,
                  backgroundColor: '#2196F3'
                }}
              >
                Guardar Cambios
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                style={{
                  ...buttonStyle,
                  backgroundColor: '#f44336'
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ marginTop: '20px', color: '#666' }}>
        <p>Endpoints disponibles:</p>
        <ul>
          <li>GET: {API_URL} - Obtener todas las solicitudes</li>
          <li>PUT: {API_URL}/1 - Actualizar una solicitud existente</li>
          <li>DELETE: {API_URL}/1 - Eliminar (desactivar) una solicitud</li>
        </ul>
      </div>
    </div>
  );
};

export default Solicitud;
