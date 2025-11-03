import React from 'react';

const contentCardStyle = {
  padding: '60px 40px',
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '900px',
  margin: '0 auto',
  textAlign: 'center',
};

const headerStyle = {
    color: '#3498db', // Celeste pastel
    fontSize: '48px',
    marginBottom: '10px',
};

const subHeaderStyle = {
    color: '#2c3e50',
    fontSize: '28px',
    marginBottom: '20px',
};

const paragraphStyle = {
    fontSize: '18px',
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '20px',
};

function Bienvenida() {
  return (
    <div style={contentCardStyle}>
      <h1 style={headerStyle}>
        ¡Bienvenido a Nuestra Plataforma!
      </h1>
      
      <h2 style={subHeaderStyle}>
        La excelencia digital comienza aquí.
      </h2>

      <p style={paragraphStyle}>
        Gracias por tomarse el tiempo de explorar nuestros servicios y nuestra visión.
        En esta plataforma, descubrirá cómo podemos transformar sus desafíos tecnológicos en soluciones
        escalables y de alto rendimiento.
      </p>
      
      <p style={paragraphStyle}>
        Navegue por el menú superior para conocer a nuestro equipo, ver nuestros casos de éxito
        y acceder a nuestros recursos de soporte y documentación.
      </p>

      <a 
        href="/contacto" 
        style={{ 
            display: 'inline-block',
            marginTop: '30px',
            padding: '12px 30px',
            backgroundColor: '#2c3e50', // Gris oscuro
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
            transition: 'background-color 0.3s'
        }}
      >
        Empezar Ahora
      </a>

    </div>
  );
}

export default Bienvenida;
