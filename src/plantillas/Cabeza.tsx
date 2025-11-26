import React, { useState } from 'react';

interface CabezaProps {
  onNavigate: (view: string) => void;
  currentView: string;
}

const Cabeza: React.FC<CabezaProps> = ({ onNavigate, currentView }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const navItems = [
    { name: 'VACAS', path: 'vacas' },
    { name: 'EMPLEADOS', path: 'empleados' },
    { name: 'PRODUCCIÓN', path: 'produccion' },
    { name: 'DISTRIBUCIÓN', path: 'distribucion' },
    { name: 'SOLICITUDES DE FÁBRICA', path: 'solicitudes-fabrica' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Buscando:', searchTerm);
    // Aquí podrías implementar la lógica de búsqueda
  };

  const headerStyle = {
    backgroundColor: 'black',
    color: 'white',
    padding: '1rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '1rem',
  };

  const titleStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    margin: 0,
    textDecoration: 'none',
    color: 'white'
  };

  const navStyle = {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap' as const,
    justifyContent: 'center'
  };

  const navLinkStyle = (isActive: boolean) => ({
    color: 'white',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    backgroundColor: isActive ? '#4a5568' : 'transparent',
    transition: 'background-color 0.2s',
    '&:hover': {
      backgroundColor: '#4a5568'
    }
  });

  const searchFormStyle = {
    width: '100%',
    maxWidth: '400px',
    position: 'relative' as const
  };

  const searchInputStyle = {
    width: '100%',
    padding: '0.5rem 2rem 0.5rem 1rem',
    borderRadius: '4px',
    border: 'none',
    outline: 'none'
  };

  const searchButtonStyle = {
    position: 'absolute' as const,
    right: '0.5rem',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer'
  };

  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        <a href="#" style={titleStyle}>GRANJA</a>
        
        <form onSubmit={handleSearch} style={searchFormStyle}>
          <div>
            <input
              type="text"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={searchInputStyle}
            />
            <button type="submit" style={searchButtonStyle}>
              🔍
            </button>
          </div>
        </form>

        <nav style={navStyle}>
          {navItems.map((item) => (
            <a
              key={item.path}
              href={`#${item.path}`}
              style={navLinkStyle(currentView === item.path)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.path);
                window.history.pushState({}, '', `#${item.path}`);
              }}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Cabeza;
