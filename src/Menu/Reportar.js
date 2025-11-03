import React from 'react';

const contentCardStyle = {
  padding: '40px',
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '600px',
  margin: '0 auto',
  textAlign: 'left',
};

const inputStyle = {
    width: '100%',
    padding: '12px',
    marginBottom: '20px',
    borderRadius: '6px',
    border: '1px solid #bdc3c7',
    fontSize: '16px',
};

const buttonStyle = {
    width: '100%',
    padding: '15px',
    backgroundColor: '#e74c3c', // Rojo para alerta/problema
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '18px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
};

function Reportar() {
  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: '#2c3e50', borderBottom: '2px solid #e74c3c', paddingBottom: '10px' }}>
        Reportar un Problema o Bug
      </h1>

      <p style={{ fontSize: '16px', color: '#555', marginBottom: '30px' }}>
        Ayúdanos a mejorar. Describe el problema detalladamente para que nuestro equipo técnico pueda solucionarlo rápidamente.
      </p>

      <form onSubmit={(e) => { e.preventDefault(); alert("Reporte de problema simulado enviado. ¡Gracias!"); }}>
        <select 
          style={inputStyle} 
          required
        >
          <option value="">Seleccione el tipo de problema</option>
          <option value="bug">Bug / Error</option>
          <option value="funcionalidad">Problema de Funcionalidad</option>
          <option value="sugerencia">Sugerencia de Mejora</option>
          <option value="otro">Otro</option>
        </select>
        
        <input 
          type="text" 
          placeholder="Asunto (e.g., Error en el Login)" 
          style={inputStyle} 
          required
        />
        
        <textarea 
          placeholder="Descripción detallada (pasos para reproducir el error, qué esperabas, qué sucedió realmente)"
          rows="7"
          style={{ ...inputStyle, resize: 'vertical' }} 
          required
        ></textarea>
        
        <button 
          type="submit" 
          style={buttonStyle}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#c0392b'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#e74c3c'}
        >
          Enviar Reporte
        </button>
      </form>

    </div>
  );
}

export default Reportar;
