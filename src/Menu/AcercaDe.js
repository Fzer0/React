import React from 'react';

// Estilos de la tarjeta de contenido principal
const contentCardStyle = {
  padding: '40px',
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '900px',
  margin: '0 auto',
  textAlign: 'left',
};

// Estilo para cada sección interna
const sectionStyle = {
    marginBottom: '30px',
    padding: '20px',
    borderLeft: '4px solid #3498db', // Acento celeste pastel
    backgroundColor: '#f9f9f9', // Gris claro de fondo
    borderRadius: '6px',
};

// Estilos del texto
const titleColor = '#2c3e50';
const accentColor = '#3498db';

function AcercaDe() {
  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: titleColor, borderBottom: '2px solid #ecf0f1', paddingBottom: '10px' }}>
        Acerca de Nosotros
      </h1>

      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Somos una consultora tecnológica apasionada por la **innovación** y la **excelencia**. Nuestro objetivo es construir el futuro digital de nuestros clientes.
      </p>

      {/* SECCIÓN 1: IDENTIDAD Y EXPERIENCIA */}
      <div style={sectionStyle}>
        <h2 style={{ color: titleColor, marginTop: 0, borderBottom: '1px solid #bdc3c7', paddingBottom: '10px' }}>
          Quiénes Somos
        </h2>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          Fundados en [Año], nos especializamos en el desarrollo de aplicaciones web y móviles. Nuestro equipo está compuesto por desarrolladores certificados en **React, Flutter** y arquitectos de soluciones en la nube. Creemos que la tecnología bien aplicada es el motor del crecimiento empresarial.
        </p>
      </div>

      {/* SECCIÓN 2: NUESTRA CULTURA */}
      <div style={sectionStyle}>
        <h2 style={{ color: titleColor, borderBottom: '1px solid #bdc3c7', paddingBottom: '10px' }}>
          Nuestra Cultura y Valores
        </h2>
        <ul style={{ paddingLeft: '20px', color: '#666', lineHeight: '1.8' }}>
            <li style={{ color: accentColor }}>**Transparencia:** Comunicación clara y honesta en cada etapa del proyecto.</li>
            <li style={{ color: accentColor }}>**Innovación:** Adoptamos continuamente las mejores y más recientes herramientas.</li>
            <li style={{ color: accentColor }}>**Calidad:** Entrega de código limpio, mantenible y de alto rendimiento.</li>
            <li style={{ color: accentColor }}>**Orientación al Cliente:** Su éxito es nuestra prioridad.</li>
        </ul>
      </div>
      
       <p style={{ textAlign: 'center', marginTop: '50px', fontSize: '16px', color: '#555' }}>
        ¿Listo para trabajar con un equipo apasionado? <a href="/contacto" style={{ color: accentColor, textDecoration: 'none', fontWeight: 'bold' }}>Contáctenos aquí.</a>
      </p>

    </div>
  );
}

export default AcercaDe;
