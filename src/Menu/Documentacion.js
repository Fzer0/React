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

const guideLinkStyle = {
    display: 'block',
    padding: '15px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    marginBottom: '15px',
    textDecoration: 'none',
    color: '#2c3e50',
    borderLeft: '4px solid #3498db',
    transition: 'background-color 0.2s',
};

function Documentacion() {
  const docs = [
    { title: "Guía de Integración con API", subtitle: "Instrucciones paso a paso para la conexión de servicios.", link: "#" },
    { title: "Convenciones de Código (React/Flutter)", subtitle: "Estándares y buenas prácticas de desarrollo.", link: "#" },
    { title: "Mantenimiento y Despliegue (CI/CD)", subtitle: "Procesos automatizados para la entrega de código.", link: "#" },
    { title: "Estructura del Proyecto y Módulos", subtitle: "Diagrama y descripción de la arquitectura.", link: "#" },
  ];

  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
        Documentación Técnica
      </h1>

      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Nuestra biblioteca de recursos técnicos, guías de desarrollo y convenciones de código.
      </p>

      {docs.map((doc, index) => (
        <a 
          key={index} 
          href={doc.link} 
          style={guideLinkStyle}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#ecf0f1'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f9f9f9'}
        >
          <h2 style={{ color: '#2c3e50', fontSize: '20px', margin: '0 0 5px 0' }}>{doc.title}</h2>
          <p style={{ color: '#555', margin: 0, fontSize: '14px' }}>{doc.subtitle}</p>
        </a>
      ))}

    </div>
  );
}

export default Documentacion;
