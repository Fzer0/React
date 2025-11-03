import React from 'react';

const contentCardStyle = {
  padding: '40px',
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '800px',
  margin: '0 auto',
  textAlign: 'center',
};

const linkBoxStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginTop: '30px',
};

const buttonStyle = {
    padding: '15px 25px',
    backgroundColor: '#3498db', // Celeste pastel
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
    textDecoration: 'none',
    display: 'inline-block',
};

function Ayuda() {
  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: '#2c3e50', borderBottom: '2px solid #ecf0f1', paddingBottom: '10px' }}>
        ¿En qué podemos ayudarte?
      </h1>
      
      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Explora nuestros recursos o contacta directamente con nuestro equipo de soporte.
      </p>

      <input 
        type="text" 
        placeholder="Buscar en la base de conocimientos..."
        style={{
            width: '80%',
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #bdc3c7', // Gris claro
            fontSize: '16px',
            marginBottom: '30px',
        }}
      />

      <div style={linkBoxStyle}>
        <a href="/faq" style={buttonStyle}>
            Preguntas Frecuentes (FAQ)
        </a>
        <a href="/centro-soporte" style={{ ...buttonStyle, backgroundColor: '#5DADE2' }}>
            Ir al Centro de Soporte
        </a>
        <a href="/reportar" style={{ ...buttonStyle, backgroundColor: '#e74c3c' }}>
            Reportar un Problema
        </a>
      </div>

    </div>
  );
}

export default Ayuda;
