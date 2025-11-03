import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // ⬅ IMPORTA Link

function MenuNavegacion() {
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  const closeMenu = () => {
    setActiveMenu(null);
  };

  const menuItemStyle = {
    padding: '10px 20px',
    cursor: 'pointer',
    color: '#2c3e50',
    textDecoration: 'none',
    display: 'block'
  };

  return (
    <nav style={{
      backgroundColor: '#2c3e50',
      padding: '0',
      borderRadius: '8px',
      marginBottom: '30px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <ul style={{
        listStyle: 'none',
        margin: 0,
        padding: 0,
        display: 'flex',
        flexWrap: 'wrap'
      }}>
        
        {/* MENÚ INICIO */}
        <li style={{ position: 'relative' }}>
          <button
            onClick={() => toggleMenu('inicio')}
            style={{
              padding: '15px 20px',
              backgroundColor: 'transparent',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            Inicio ▼
          </button>
          
          {activeMenu === 'inicio' && (
            <ul style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              backgroundColor: 'white',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              listStyle: 'none',
              margin: 0,
              padding: '10px 0',
              minWidth: '200px',
              borderRadius: '4px',
              zIndex: 1000
            }}>
              <li>
                <Link 
                  to="/bienvenida" 
                  style={menuItemStyle}
                  onClick={closeMenu}
                >
                  Bienvenida
                </Link>
              </li>
              <li>
                <Link 
                  to="/acerca-de" 
                  style={menuItemStyle}
                  onClick={closeMenu}
                >
                  Acerca de
                </Link>
              </li>
              <li>
                <Link 
                  to="/mision-vision" 
                  style={menuItemStyle}
                  onClick={closeMenu}
                >
                  Misión y Visión
                </Link>
              </li>
            </ul>
          )}
        </li>
        {/* NUEVO MENÚ: INFORMACIÓN */}
<li style={{ position: 'relative' }}>
  <button
    onClick={() => toggleMenu('informacion')}
    style={{
      padding: '15px 20px',
      backgroundColor: 'transparent',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold'
    }}
  >
    Información ▼
  </button>

  {activeMenu === 'informacion' && (
    <ul style={{
      position: 'absolute',
      top: '100%',
      left: 0,
      backgroundColor: 'white',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      listStyle: 'none',
      margin: 0,
      padding: '10px 0',
      minWidth: '200px',
      borderRadius: '4px',
      zIndex: 1000
    }}>
      <li>
        <Link to="/servicios" style={menuItemStyle} onClick={closeMenu}>
          Servicios
        </Link>
      </li>
      <li>
        <Link to="/equipo" style={menuItemStyle} onClick={closeMenu}>
          Equipo
        </Link>
      </li>
      <li>
        <Link to="/clientes" style={menuItemStyle} onClick={closeMenu}>
          Clientes
        </Link>
      </li>
      <li>
        <Link to="/contacto" style={menuItemStyle} onClick={closeMenu}>
          Contacto
        </Link>
      </li>
    </ul>
  )}
</li>

        {/* NUEVO MENÚ: PROYECTOS */}
<li style={{ position: 'relative' }}>
  <button
    onClick={() => toggleMenu('proyectos')}
    style={{
      padding: '15px 20px',
      backgroundColor: 'transparent',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold'
    }}
  >
    Proyectos ▼
  </button>

  {activeMenu === 'proyectos' && (
    <ul style={{
      position: 'absolute',
      top: '100%',
      left: 0,
      backgroundColor: 'white',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      listStyle: 'none',
      margin: 0,
      padding: '10px 0',
      minWidth: '200px',
      borderRadius: '4px',
      zIndex: 1000
    }}>
      <li>
        <Link to="/casos-exito" style={menuItemStyle} onClick={closeMenu}>
          Casos de Éxito
        </Link>
      </li>
      <li>
        <Link to="/portafolio" style={menuItemStyle} onClick={closeMenu}>
          Portafolio
        </Link>
      </li>
    </ul>
  )}
</li>

{/* NUEVO MENÚ: RECURSOS */}
<li style={{ position: 'relative' }}>
  <button
    onClick={() => toggleMenu('recursos')}
    style={{
      padding: '15px 20px',
      backgroundColor: 'transparent',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold'
    }}
  >
    Recursos ▼
  </button>

  {activeMenu === 'recursos' && (
    <ul style={{
      position: 'absolute',
      top: '100%',
      left: 0,
      backgroundColor: 'white',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      listStyle: 'none',
      margin: 0,
      padding: '10px 0',
      minWidth: '200px',
      borderRadius: '4px',
      zIndex: 1000
    }}>
      <li>
        <Link to="/blog" style={menuItemStyle} onClick={closeMenu}>
          Blog
        </Link>
      </li>
      <li>
        <Link to="/documentacion" style={menuItemStyle} onClick={closeMenu}>
          Documentación
        </Link>
      </li>
      <li>
        <Link to="/faq" style={menuItemStyle} onClick={closeMenu}>
          Preguntas Frecuentes
        </Link>
      </li>
    </ul>
  )}
</li>

{/* NUEVO MENÚ: SOPORTE */}
<li style={{ position: 'relative' }}>
  <button
    onClick={() => toggleMenu('soporte')}
    style={{
      padding: '15px 20px',
      backgroundColor: 'transparent',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold'
    }}
  >
    Soporte ▼
  </button>

  {activeMenu === 'soporte' && (
    <ul style={{
      position: 'absolute',
      top: '100%',
      left: 0,
      backgroundColor: 'white',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      listStyle: 'none',
      margin: 0,
      padding: '10px 0',
      minWidth: '200px',
      borderRadius: '4px',
      zIndex: 1000
    }}>
      <li>
        <Link to="/ayuda" style={menuItemStyle} onClick={closeMenu}>
          Ayuda
        </Link>
      </li>
      <li>
        <Link to="/reportar" style={menuItemStyle} onClick={closeMenu}>
          Reportar Problema
        </Link>
      </li>
      <li>
        <Link to="/centro-soporte" style={menuItemStyle} onClick={closeMenu}>
          Centro de Soporte
        </Link>
      </li>
    </ul>
  )}
</li>

        {/* Continúa con los otros menús... */}
      </ul>
    </nav>
  );
}

export default MenuNavegacion;