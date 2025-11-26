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

interface Produccion {
  produccionID: number;
  vacaID: number;
  vacaCodigo: string;
  empleadoID: number;
  empleadoNombre: string;
  fecha: string;
  totalLitros: number;
  calidad: string;
  fechaRegistro: string;
}

interface Distribucion {
  distribucionID: number;
  empleadoID: number;
  empleadoNombre: string;
  fecha: string;
  litrosEntregados: number;
  destino: string;
  estado: string;
  fechaRegistro: string;
}

const Cuerpo: React.FC = () => {
  const [vacas, setVacas] = useState<Vaca[]>([]);
  const [producciones, setProducciones] = useState<Produccion[]>([]);
  const [distribuciones, setDistribuciones] = useState<Distribucion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'vacas' | 'produccion' | 'distribucion'>('vacas');

  // Efecto para manejar la animación del spinner
  useEffect(() => {
    // Crear y agregar el estilo para la animación
    const style = document.createElement('style');
    style.textContent = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);

    // Limpiar el estilo cuando el componente se desmonte
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Obtener datos de vacas
        const [vacasRes, prodRes, distRes] = await Promise.all([
          fetch('https://proyecto1-production-daf8.up.railway.app/api/vacas'),
          fetch('https://proyecto1-production-daf8.up.railway.app/api/producciones'),
          fetch('https://proyecto1-production-daf8.up.railway.app/api/distribuciones')
        ]);

        if (!vacasRes.ok) throw new Error('Error al cargar datos de vacas');
        if (!prodRes.ok) throw new Error('Error al cargar datos de producción');
        if (!distRes.ok) throw new Error('Error al cargar datos de distribución');

        const [vacasData, prodData, distData] = await Promise.all([
          vacasRes.json(),
          prodRes.json(),
          distRes.json()
        ]);
        
        setVacas(vacasData);
        setProducciones(prodData);
        setDistribuciones(distData);
        setError(null);
      } catch (err) {
        setError('Error al cargar los datos. Intente nuevamente más tarde.');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Calcular estadísticas
  const totalVacas = vacas.length;
  const vacasActivas = vacas.filter(v => v.activo).length;
  const totalProduccion = producciones.reduce((sum, prod) => sum + prod.totalLitros, 0);
  const totalDistribuido = distribuciones.reduce((sum, dist) => sum + dist.litrosEntregados, 0);
  const produccionPromedio = producciones.length > 0 
    ? (totalProduccion / producciones.length).toFixed(2) 
    : 0;
  const distribucionPendiente = distribuciones
    .filter(d => d.estado === 'espera')
    .reduce((sum, d) => sum + d.litrosEntregados, 0);

  // Estilos mejorados
  const containerStyle = {
    padding: '2rem',
    maxWidth: '1400px',
    margin: '0 auto',
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
  };

  const statsContainer = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem',
    margin: '2rem 0',
    padding: '0 1rem'
  };

  const statCard = {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '1.5rem',
    textAlign: 'center' as const,
    boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
    border: '1px solid #eee',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    ':hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 6px 16px rgba(0,0,0,0.1)'
    }
  } as React.CSSProperties;

  const statValue = {
    fontSize: '2.2rem',
    fontWeight: 'bold',
    color: '#1a1a1a',
    margin: '0.5rem 0',
    fontFamily: '"Segoe UI", system-ui, -apple-system, sans-serif'
  };

  const statLabel = {
    color: '#666666',
    fontSize: '0.95rem',
    fontWeight: 500,
    letterSpacing: '0.5px'
  };

  const tabContainer = {
    display: 'flex',
    gap: '0.5rem',
    margin: '2rem 0',
    padding: '0 1rem',
    borderBottom: '1px solid #eee',
    paddingBottom: '1rem'
  };

  const tabStyle = (isActive: boolean) => ({
    padding: '0.75rem 1.5rem',
    border: 'none',
    backgroundColor: isActive ? '#1a1a1a' : 'transparent',
    color: isActive ? 'white' : '#555',
    cursor: 'pointer',
    borderRadius: '8px',
    fontWeight: isActive ? '600' : '500',
    fontSize: '0.95rem',
    transition: 'all 0.2s ease',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
    ':hover': {
      backgroundColor: isActive ? '#1a1a1a' : '#f5f5f5',
      color: isActive ? 'white' : '#333'
    }
  } as React.CSSProperties);

  const tableContainer = {
    overflowX: 'auto' as const,
    margin: '2rem 0',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    border: '1px solid #eee',
    backgroundColor: 'white'
  };

  const table = {
    width: '100%',
    borderCollapse: 'separate' as const,
    borderSpacing: 0,
    borderRadius: '10px',
    overflow: 'hidden'
  };

  const th = {
    backgroundColor: '#1a1a1a',
    color: 'white',
    padding: '1rem 1.25rem',
    textAlign: 'left' as const,
    fontWeight: '500',
    fontSize: '0.9rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px'
  };

  const td = {
    padding: '1rem 1.25rem',
    borderBottom: '1px solid #f0f0f0',
    textAlign: 'left' as const,
    color: '#333',
    fontSize: '0.95rem',
    transition: 'background-color 0.2s ease'
  };

  const trHover = {
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    backgroundColor: 'white',
    ':hover': {
      backgroundColor: '#f9f9f9',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
    }
  } as React.CSSProperties;

  if (loading) return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '50vh',
      fontSize: '1.1rem',
      color: '#555'
    }}>
      <div style={{
        textAlign: 'center',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          margin: '0 auto 1rem',
          border: '3px solid #f3f3f3',
          borderTop: '3px solid #1a1a1a',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        Cargando datos...
      </div>
    </div>
  );

  if (error) return (
    <div style={{
      textAlign: 'center',
      padding: '2rem',
      backgroundColor: '#fff5f5',
      color: '#e53e3e',
      borderRadius: '8px',
      margin: '2rem',
      border: '1px solid #fed7d7'
    }}>
      <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Error</div>
      <div>{error}</div>
      <button 
        onClick={() => window.location.reload()}
        style={{
          marginTop: '1rem',
          padding: '0.5rem 1rem',
          backgroundColor: '#1a1a1a',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '0.9rem'
        }}
      >
        Reintentar
      </button>
    </div>
  );

  return (
    <div style={containerStyle}>
      <h2 style={{
        color: '#1a1a1a',
        fontSize: '1.8rem',
        marginBottom: '0.5rem',
        fontWeight: '600',
        letterSpacing: '-0.5px'
      }}>
</h2>
      <p style={{
        color: '#666',
        marginBottom: '2rem',
        fontSize: '1.05rem'
      }}>
        Gestión integral del ganado y producción lechera
      </p>
      
      <div style={statsContainer}>
        <div style={statCard}>
          <div style={statValue}>
            {totalVacas}
            <span style={{
              fontSize: '1rem',
              color: '#666',
              marginLeft: '0.5rem',
              fontWeight: 'normal'
            }}>cabezas</span>
          </div>
          <div style={statLabel}>Total de Vacas</div>
          <div style={{
            marginTop: '0.5rem',
            color: vacasActivas === totalVacas ? '#38a169' : '#e53e3e',
            fontSize: '0.9rem',
            fontWeight: 500
          }}>
            {vacasActivas} activas ({Math.round((vacasActivas / totalVacas) * 100)}%)
          </div>
        </div>
        
        <div style={statCard}>
          <div style={statValue}>
            {totalProduccion.toFixed(0)}
            <span style={{
              fontSize: '1rem',
              color: '#666',
              marginLeft: '0.5rem',
              fontWeight: 'normal'
            }}>litros</span>
          </div>
          <div style={statLabel}>Producción Total</div>
          <div style={{
            marginTop: '0.5rem',
            color: '#3182ce',
            fontSize: '0.9rem',
            fontWeight: 500
          }}>
            {producciones.length} registros
          </div>
        </div>
        
        <div style={statCard}>
          <div style={statValue}>
            {produccionPromedio}
            <span style={{
              fontSize: '1rem',
              color: '#666',
              marginLeft: '0.5rem',
              fontWeight: 'normal'
            }}>L/promedio</span>
          </div>
          <div style={statLabel}>Rendimiento</div>
          <div style={{
            marginTop: '0.5rem',
            color: '#3182ce',
            fontSize: '0.9rem',
            fontWeight: 500
          }}>
            {vacasActivas > 0 ? (totalProduccion / vacasActivas).toFixed(1) : '0'} L/vaca
          </div>
        </div>
        
        <div style={statCard}>
          <div style={statValue}>
            {totalDistribuido.toFixed(0)}
            <span style={{
              fontSize: '1rem',
              color: '#666',
              marginLeft: '0.5rem',
              fontWeight: 'normal'
            }}>litros</span>
          </div>
          <div style={statLabel}>Distribuido</div>
          <div style={{
            marginTop: '0.5rem',
            color: distribucionPendiente > 0 ? '#e53e3e' : '#38a169',
            fontSize: '0.9rem',
            fontWeight: 500
          }}>
            {distribucionPendiente > 0 
              ? `${distribucionPendiente}L pendientes` 
              : 'Todo distribuido'}
          </div>
        </div>
      </div>

      <div style={tabContainer}>
        <button 
          style={tabStyle(activeTab === 'vacas')} 
          onClick={() => setActiveTab('vacas')}
        >
          Vacas
        </button>
        <button 
          style={tabStyle(activeTab === 'produccion')}
          onClick={() => setActiveTab('produccion')}
        >
          Producción
        </button>
        <button 
          style={tabStyle(activeTab === 'distribucion')}
          onClick={() => setActiveTab('distribucion')}
        >
          Distribución
        </button>
      </div>

      <div style={tableContainer}>
        {activeTab === 'vacas' ? (
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Código</th>
                <th style={th}>Raza</th>
                <th style={th}>Peso (kg)</th>
                <th style={th}>Estado de Salud</th>
                <th style={th}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {vacas.map((vaca) => (
                <tr key={vaca.vacaID} style={trHover}>
                  <td style={td}>
                    <span style={{
                      backgroundColor: '#f0f4f8',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                      color: '#2c5282'
                    }}>
                      #{vaca.vacaID}
                    </span>
                  </td>
                  <td style={td}>
                    <div style={{ fontWeight: '600', color: '#2d3748' }}>{vaca.codigoVaca}</div>
                    <div style={{ fontSize: '0.8rem', color: '#718096' }}>
                      {new Date(vaca.fechaCreacion).toLocaleDateString()}
                    </div>
                  </td>
                  <td style={td}>{vaca.raza}</td>
                  <td style={td}>
                    <span style={{
                      fontWeight: '600',
                      color: vaca.peso > 500 ? '#2f855a' : '#c05621'
                    }}>
                      {vaca.peso} kg
                    </span>
                  </td>
                  <td style={td}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <span style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        backgroundColor: vaca.estadoSalud === 'Saludable' ? '#38a169' : 
                                       vaca.estadoSalud === 'En observación' ? '#d69e2e' : '#e53e3e'
                      }}></span>
                      {vaca.estadoSalud}
                    </span>
                  </td>
                  <td style={td}>
                    <span style={{
                      display: 'inline-block',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      backgroundColor: vaca.activo ? '#e6fffa' : '#fff5f5',
                      color: vaca.activo ? '#2c7a7b' : '#c53030',
                      fontWeight: '500',
                      fontSize: '0.85rem',
                      border: `1px solid ${vaca.activo ? '#b2f5ea' : '#fed7d7'}`
                    }}>
                      {vaca.activo ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : activeTab === 'produccion' ? (
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Vaca</th>
                <th style={th}>Empleado</th>
                <th style={th}>Fecha</th>
                <th style={th}>Litros</th>
                <th style={th}>Calidad</th>
              </tr>
            </thead>
            <tbody>
              {producciones.map((prod) => (
                <tr key={prod.produccionID} style={trHover}>
                  <td style={td}>
                    <span style={{
                      backgroundColor: '#ebf8ff',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                      color: '#2b6cb0'
                    }}>
                      #{prod.produccionID}
                    </span>
                  </td>
                  <td style={td}>
                    <div style={{ fontWeight: '600' }}>{prod.vacaCodigo}</div>
                    <div style={{ fontSize: '0.8rem', color: '#718096' }}>ID: {prod.vacaID}</div>
                  </td>
                  <td style={td}>
                    <div>{prod.empleadoNombre}</div>
                    <div style={{ fontSize: '0.8rem', color: '#718096' }}>ID: {prod.empleadoID}</div>
                  </td>
                  <td style={td}>
                    {new Date(prod.fecha).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </td>
                  <td style={td}>
                    <span style={{ 
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: prod.totalLitros > 25 ? '#2f855a' : '#c05621',
                      fontWeight: '600'
                    }}>
                      {prod.totalLitros.toFixed(1)} L
                    </span>
                  </td>
                  <td style={td}>
                    <span style={{
                      display: 'inline-block',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '12px',
                      backgroundColor: 
                        prod.calidad === 'Excelente' ? '#f0fff4' : 
                        prod.calidad === 'Buena' ? '#fffaf0' : '#fff5f5',
                      color: 
                        prod.calidad === 'Excelente' ? '#2f855a' : 
                        prod.calidad === 'Buena' ? '#975a16' : '#c53030',
                      fontWeight: '500',
                      fontSize: '0.85rem',
                      border: `1px solid ${
                        prod.calidad === 'Excelente' ? '#c6f6d5' : 
                        prod.calidad === 'Buena' ? '#feebc8' : '#fed7d7'
                      }`
                    }}>
                      {prod.calidad}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Empleado</th>
                <th style={th}>Fecha</th>
                <th style={th}>Litros</th>
                <th style={th}>Destino</th>
                <th style={th}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {distribuciones.map((dist) => (
                <tr key={dist.distribucionID} style={trHover}>
                  <td style={td}>
                    <span style={{
                      backgroundColor: '#faf5ff',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                      color: '#6b46c1'
                    }}>
                      #{dist.distribucionID}
                    </span>
                  </td>
                  <td style={td}>
                    <div style={{ fontWeight: '600' }}>{dist.empleadoNombre}</div>
                    <div style={{ fontSize: '0.8rem', color: '#718096' }}>ID: {dist.empleadoID}</div>
                  </td>
                  <td style={td}>
                    {new Date(dist.fecha).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </td>
                  <td style={td}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: dist.litrosEntregados > 400 ? '#2f855a' : '#c05621',
                      fontWeight: '600'
                    }}>
                      {dist.litrosEntregados.toFixed(1)} L
                    </span>
                  </td>
                  <td style={td}>
                    <span style={{
                      textTransform: 'capitalize',
                      padding: '0.25rem 0.5rem',
                      backgroundColor: '#ebf8ff',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      color: '#2b6cb0'
                    }}>
                      {dist.destino}
                    </span>
                  </td>
                  <td style={td}>
                    <span style={{
                      display: 'inline-block',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '12px',
                      backgroundColor: dist.estado === 'entregado' ? '#f0fff4' : '#fffaf0',
                      color: dist.estado === 'entregado' ? '#2f855a' : '#975a16',
                      fontWeight: '500',
                      fontSize: '0.85rem',
                      border: `1px solid ${dist.estado === 'entregado' ? '#c6f6d5' : '#feebc8'}`,
                      textTransform: 'capitalize'
                    }}>
                      {dist.estado}
                    </span>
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

export default Cuerpo;
