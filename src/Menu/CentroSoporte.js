import React from 'react';

const contentCardStyle = {
  padding: '40px',
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '900px',
  margin: '0 auto',
  textAlign: 'left',
};

const topicCardStyle = {
    backgroundColor: '#f9f9f9',
    border: '1px solid #ecf0f1',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px',
    cursor: 'pointer',
    transition: 'transform 0.2s',
};

function CentroSoporte() {
  const supportTopics = [
    { title: "Primeros Pasos y Configuración", count: 5 },
    { title: "Preguntas de Facturación y Pagos", count: 8 },
    { title: "Documentación API para Desarrolladores", count: 12 },
    { title: "Problemas Técnicos Comunes", count: 4 },
  ];

  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
        Centro de Soporte y Ayuda
      </h1>

      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Encuentra guías, tutoriales y soluciones a tus preguntas en nuestra base de conocimientos.
      </p>

      {supportTopics.map((topic, index) => (
        <div 
            key={index} 
            style={topicCardStyle}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <h2 style={{ color: '#3498db', fontSize: '20px', margin: '0 0 5px 0' }}>
            {topic.title}
          </h2>
          <p style={{ color: '#888', margin: 0, fontSize: '14px' }}>
            {topic.count} artículos disponibles
          </p>
        </div>
      ))}
      
      <p style={{ textAlign: 'center', marginTop: '30px', color: '#555' }}>
        ¿No encuentras lo que buscas? <a href="/contacto" style={{ color: '#2c3e50', textDecoration: 'none', fontWeight: 'bold' }}>Contacta un agente.</a>
      </p>

    </div>
  );
}

export default CentroSoporte;
