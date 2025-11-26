import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Distribucion {
  distribucionID?: number;
  empleadoID: number;
  empleadoNombre: string;
  fecha: string;
  litrosEntregados: number;
  destino: string;
  estado: string;
  fechaRegistro?: string;
}

const Produccion: React.FC = () => {
  const [distribuciones, setDistribuciones] = useState<Distribucion[]>([]);
  const [formData, setFormData] = useState<Omit<Distribucion, 'distribucionID' | 'fechaRegistro'>>({ 
    empleadoID: 0,
    empleadoNombre: '',
    fecha: new Date().toISOString().split('T')[0],
    litrosEntregados: 0,
    destino: 'fabrica',
    estado: 'Pendiente'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const API_URL = '/api/api/distribuciones';

  // Fetch distribuciones on component mount
  useEffect(() => {
    const fetchDistribuciones = async () => {
      try {
        const response = await axios.get(API_URL);
        setDistribuciones(response.data);
        setLoading(false);
      } catch (err) {
        setError('Error al cargar las distribuciones');
        setLoading(false);
        console.error('Error fetching distribuciones:', err);
      }
    };

    fetchDistribuciones();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'empleadoID' || name === 'litrosEntregados' ? Number(value) : value
    }));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0]; // Returns date in YYYY-MM-DD format
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      // Format the status to match backend expectations
      const formatEstado = (estado: string) => {
        if (!estado) return 'Pendiente';
        return estado.charAt(0).toUpperCase() + estado.slice(1).toLowerCase();
      };

      const formattedEstado = formatEstado(formData.estado);

      // Prepare the data to send
      const dataToSend = {
        empleadoID: Number(formData.empleadoID),
        empleadoNombre: formData.empleadoNombre.trim(),
        litrosEntregados: Number(formData.litrosEntregados),
        fecha: formatDate(formData.fecha),
        destino: formData.destino.trim(),
        estado: formattedEstado
      };

      console.log('Sending data:', JSON.stringify(dataToSend, null, 2));

      const config = {
        headers: {
          'Content-Type': 'application/json',
        }
      };

      if (editingId) {
        // For update
        console.log(`Updating distribution ${editingId}...`);
        const response = await axios.put(
          `${API_URL}/${editingId}`,
          dataToSend,
          config
        );
        console.log('Update successful:', response.data);
        setDistribuciones(distribuciones.map(dist => 
          dist.distribucionID === editingId ? response.data : dist
        ));
        setSuccess('Distribución actualizada correctamente');
      } else {
        // For create
        console.log('Creating new distribution...');
        const response = await axios.post(
          API_URL,
          dataToSend,
          config
        );
        console.log('Create successful:', response.data);
        setDistribuciones([...distribuciones, response.data]);
        setSuccess('Distribución creada correctamente');
      }

      resetForm();
    } catch (err) {
      console.error('Error saving distribution:', err);
      if (axios.isAxiosError(err)) {
        console.error('Error details:', {
          status: err.response?.status,
          statusText: err.response?.statusText,
          data: err.response?.data,
          headers: err.response?.headers
        });
        const errorMessage = err.response?.data?.message || err.message;
        setError(`Error al guardar la distribución: ${errorMessage}`);
      } else if (err instanceof Error) {
        setError(`Error: ${err.message}`);
      } else {
        setError('Error desconocido al guardar la distribución');
      }
    }
  };

  const handleEdit = (dist: Distribucion) => {
    if (dist.distribucionID) {
      setEditingId(dist.distribucionID);
      // Ensure we're using the correct date format for the date input
      const fecha = dist.fecha.includes('T') ? dist.fecha.split('T')[0] : dist.fecha;
      setFormData({
        empleadoID: dist.empleadoID,
        empleadoNombre: dist.empleadoNombre,
        fecha: fecha,
        litrosEntregados: dist.litrosEntregados,
        destino: dist.destino,
        estado: dist.estado
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Está seguro de eliminar esta distribución?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setDistribuciones(distribuciones.filter(d => d.distribucionID !== id));
        setSuccess('Distribución eliminada correctamente');
      } catch (err) {
        console.error('Error deleting distribution:', err);
        setError('Error al eliminar la distribución');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      empleadoID: 0,
      empleadoNombre: '',
      fecha: new Date().toISOString().split('T')[0],
      litrosEntregados: 0,
      destino: 'fabrica',
      estado: 'Pendiente'
    });
    setEditingId(null);
  };

  // Styles
  const containerStyle: React.CSSProperties = {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const formStyle: React.CSSProperties = {
    backgroundColor: '#f5f5f5',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px'
  };

  const formGroupStyle: React.CSSProperties = {
    marginBottom: '15px'
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold'
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    boxSizing: 'border-box'
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '10px 15px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '10px'
  };

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px'
  };

  const thStyle: React.CSSProperties = {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '12px',
    textAlign: 'left'
  };

  const tdStyle: React.CSSProperties = {
    border: '1px solid #ddd',
    padding: '8px'
  };

  const trStyle: React.CSSProperties = {};

  // Add some styling for the status badges
  const getStatusStyle = (estado: string) => {
    const status = estado.toLowerCase();
    switch (status) {
      case 'completado':
        return { backgroundColor: '#4CAF50' };
      case 'entregado':
        return { backgroundColor: '#2196F3' };
      case 'pendiente':
      case 'espera':
      default:
        return { backgroundColor: '#FFC107' };
    }
  };

  return (
    <div style={containerStyle}>
      <h2>Gestión de Producción</h2>
      
      <div style={formStyle}>
        <h3>{editingId ? 'Editar' : 'Agregar Nueva'} Distribución</h3>
        {error && <div style={{ color: 'red', margin: '10px 0' }}>{error}</div>}
        {success && <div style={{ color: 'green', margin: '10px 0' }}>{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>ID del Empleado:</label>
            <input
              type="number"
              name="empleadoID"
              value={formData.empleadoID}
              onChange={handleInputChange}
              style={inputStyle}
              required
            />
          </div>
          
          <div style={formGroupStyle}>
            <label style={labelStyle}>Nombre del Empleado:</label>
            <input
              type="text"
              name="empleadoNombre"
              value={formData.empleadoNombre}
              onChange={handleInputChange}
              style={inputStyle}
              required
            />
          </div>
          
          <div style={formGroupStyle}>
            <label style={labelStyle}>Fecha:</label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleInputChange}
              style={inputStyle}
              required
            />
          </div>
          
          <div style={formGroupStyle}>
            <label style={labelStyle}>Litros Entregados:</label>
            <input
              type="number"
              name="litrosEntregados"
              value={formData.litrosEntregados}
              onChange={handleInputChange}
              step="0.01"
              min="0"
              style={inputStyle}
              required
            />
          </div>
          
          <div style={formGroupStyle}>
            <label style={labelStyle}>Destino:</label>
            <select
              name="destino"
              value={formData.destino}
              onChange={handleInputChange}
              style={inputStyle}
              required
            >
              <option value="fabrica">Fábrica</option>
              <option value="almacen">Almacén</option>
              <option value="distribuidor">Distribuidor</option>
            </select>
          </div>
          
          <div style={formGroupStyle}>
            <label style={labelStyle}>Estado:</label>
            <select
              name="estado"
              value={formData.estado}
              onChange={handleInputChange}
              style={inputStyle}
              required
            >
              <option value="Pendiente">Pendiente</option>
              <option value="Completado">Completado</option>
              <option value="Entregado">Entregado</option>
            </select>
          </div>

          <button type="submit" style={buttonStyle}>
            {editingId ? 'Actualizar' : 'Agregar'} Distribución
          </button>
          {editingId && (
            <button 
              type="button" 
              onClick={resetForm}
              style={{ ...buttonStyle, backgroundColor: '#6c757d', marginLeft: '10px' }}
            >
              Cancelar
            </button>
          )}
        </form>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>Lista de Distribuciones</h3>
        {loading ? (
          <p>Cargando distribuciones...</p>
        ) : distribuciones.length === 0 ? (
          <p>No hay distribuciones registradas.</p>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Empleado</th>
                <th style={thStyle}>Fecha</th>
                <th style={thStyle}>Litros</th>
                <th style={thStyle}>Destino</th>
                <th style={thStyle}>Estado</th>
                <th style={thStyle}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {distribuciones.map((dist) => (
                <tr key={dist.distribucionID} style={trStyle}>
                  <td style={tdStyle}>{dist.distribucionID}</td>
                  <td style={tdStyle}>{dist.empleadoNombre} (ID: {dist.empleadoID})</td>
                  <td style={tdStyle}>{new Date(dist.fecha).toLocaleDateString()}</td>
                  <td style={tdStyle}>{dist.litrosEntregados} L</td>
                  <td style={tdStyle}>
                    {dist.destino === 'fabrica' ? 'Fábrica' : 
                     dist.destino === 'almacen' ? 'Almacén' : 'Distribuidor'}
                  </td>
                  <td style={tdStyle}>
                    <span style={{
                      ...getStatusStyle(dist.estado),
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '0.8em',
                      textTransform: 'capitalize'
                    }}>
                      {dist.estado}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <button 
                      onClick={() => handleEdit(dist)}
                      style={{ 
                        ...buttonStyle, 
                        backgroundColor: '#ffc107', 
                        color: '#000', 
                        padding: '5px 10px',
                        marginRight: '5px'
                      }}
                    >
                      Editar
                    </button>
                    <button 
                      onClick={() => dist.distribucionID && handleDelete(dist.distribucionID)}
                      style={{ 
                        ...buttonStyle, 
                        backgroundColor: '#dc3545', 
                        padding: '5px 10px' 
                      }}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Produccion;