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

// Estilo para destacar cada ítem de servicio
const serviceItemStyle = {
  marginBottom: '30px',
  borderLeft: '4px solid #3498db', // Acento celeste pastel
  paddingLeft: '20px',
  backgroundColor: '#f9f9f9', // Gris claro para la sección
  padding: '15px 20px',
  borderRadius: '6px',
};

// Estilo del texto
const titleColor = '#2c3e50';
const accentColor = '#3498db';

function Servicios() {
  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: titleColor, borderBottom: '2px solid #ecf0f1', paddingBottom: '10px' }}>
        Nuestros Servicios
      </h1>

      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Ofrecemos soluciones tecnológicas integrales, desde la concepción de la idea hasta su lanzamiento y mantenimiento.
      </p>

      {/* SERVICIO 1: DESARROLLO MÓVIL */}
      <div style={serviceItemStyle}>
        <h2 style={{ color: accentColor, marginTop: 0, marginBottom: '10px' }}>
          Desarrollo de Aplicaciones Móviles
        </h2>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          Construcción de aplicaciones nativas de alto rendimiento utilizando **Flutter** y **React Native**, garantizando una experiencia de usuario fluida tanto en iOS como en Android.
        </p>
        <ul style={{ paddingLeft: '20px', color: '#777', fontSize: '14px' }}>
          <li>Diseño UI/UX adaptado a las pautas de las plataformas.</li>
          <li>Integración con servicios en la nube (Firebase, AWS, Google Cloud).</li>
        </ul>
      </div>

      {/* SERVICIO 2: DESARROLLO WEB */}
      <div style={serviceItemStyle}>
        <h2 style={{ color: accentColor, marginTop: 0, marginBottom: '10px' }}>
          Desarrollo Web Full-Stack (React)
        </h2>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          Creamos plataformas web dinámicas y escalables, utilizando **React** en el frontend y backends robustos para manejar grandes volúmenes de datos.
        </p>
        <ul style={{ paddingLeft: '20px', color: '#777', fontSize: '14px' }}>
          <li>Portales web, paneles de administración (dashboards) y SaaS.</li>
          <li>Optimización para SEO y velocidad de carga.</li>
        </ul>
      </div>
      
      {/* SERVICIO 3: CONSULTORÍA Y ESTRATEGIA */}
      <div style={serviceItemStyle}>
        <h2 style={{ color: accentColor, marginTop: 0, marginBottom: '10px' }}>
          Consultoría Tecnológica
        </h2>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          Asesoramiento estratégico para la digitalización de su empresa, ayudándole a seleccionar la pila tecnológica más eficiente y a planificar la arquitectura de su solución.
        </p>
      </div>

    </div>
  );
}

export default Servicios;
