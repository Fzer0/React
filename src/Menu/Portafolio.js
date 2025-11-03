import React from 'react';

const contentCardStyle = {
  padding: '40px',
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '1200px',
  margin: '0 auto',
  textAlign: 'center',
};

const galleryGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
    marginTop: '40px',
};

const projectCardStyle = {
    backgroundColor: '#f9f9f9',
    borderRadius: '10px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    textAlign: 'left',
    transition: 'transform 0.3s',
};

const placeholderImageStyle = {
    width: '100%',
    height: '200px',
    backgroundColor: '#ecf0f1', // Gris para placeholder
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#bdc3c7',
    fontSize: '20px',
    fontWeight: 'bold',
};

function Portafolio() {
  const projects = [
    { name: "Gestor de Eventos Educativos", tech: "Flutter, Firebase", type: "Móvil" },
    { name: "CRM Personalizado Web", tech: "React, Node.js", type: "Web" },
    { name: "Marketplace de Servicios Locales", tech: "React Native", type: "Móvil" },
    { name: "Dashboard Analítico", tech: "React, D3.js", type: "Web" },
  ];

  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
        Nuestro Portafolio de Proyectos
      </h1>

      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Una selección de nuestros trabajos más recientes y desafiantes en desarrollo web y móvil.
      </p>

      <div style={galleryGridStyle}>
        {projects.map((project, index) => (
          <div 
            key={index} 
            style={projectCardStyle}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div style={placeholderImageStyle}>
                {project.type} Placeholder
            </div>
            <div style={{ padding: '15px' }}>
              <h3 style={{ color: '#3498db', margin: '0 0 5px 0' }}>{project.name}</h3>
              <p style={{ color: '#555', margin: 0, fontSize: '14px' }}>Tecnología: {project.tech}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portafolio;
