import React from 'react';

const contentCardStyle = {
  padding: '40px',
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '1000px',
  margin: '0 auto',
  textAlign: 'left',
};

const caseStudyStyle = {
    backgroundColor: '#f9f9f9',
    padding: '25px',
    borderRadius: '8px',
    marginBottom: '30px',
};

const challengeStyle = {
    color: '#e74c3c',
    fontWeight: 'bold',
};

const resultStyle = {
    color: '#27ae60',
    fontWeight: 'bold',
};

function CasosExito() {
  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
        Nuestros Casos de Éxito
      </h1>

      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Historias reales de cómo nuestras soluciones han transformado a nuestros clientes.
      </p>

      {/* CASO 1: FINTECH */}
      <div style={caseStudyStyle}>
        <h2 style={{ color: '#2c3e50', borderBottom: '1px solid #ecf0f1', paddingBottom: '10px' }}>
          App Móvil para Servicios Financieros (FinTech)
        </h2>
        <p><span style={challengeStyle}>DESAFÍO:</span> Migrar una plataforma web antigua a una aplicación móvil nativa con alta seguridad y rapidez de transacción.</p>
        <p>
            <span style={{ color: '#3498db', fontWeight: 'bold' }}>SOLUCIÓN:</span> Implementación de una aplicación con Flutter con autenticación biométrica y arquitectura de microservicios en Firebase, garantizando la escalabilidad.
        </p>
        <p><span style={resultStyle}>RESULTADO:</span> Aumento del 60% en la retención de usuarios en los primeros 3 meses y una calificación de 4.8 estrellas en tiendas de apps.</p>
      </div>

      {/* CASO 2: E-LEARNING */}
      <div style={caseStudyStyle}>
        <h2 style={{ color: '#2c3e50', borderBottom: '1px solid #ecf0f1', paddingBottom: '10px' }}>
          Plataforma de E-Learning para Universidades
        </h2>
        <p><span style={challengeStyle}>DESAFÍO:</span> Crear un sistema de gestión de cursos flexible y accesible que soporte miles de estudiantes simultáneamente.</p>
        <p>
            <span style={{ color: '#3498db', fontWeight: 'bold' }}>SOLUCIÓN:</span> Desarrollo de una aplicación web progresiva (PWA) con React y optimización de base de datos para consultas rápidas de contenido multimedia.
        </p>
        <p><span style={resultStyle}>RESULTADO:</span> Reducción del 25% en los costos operativos de infraestructura y disponibilidad garantizada (uptime) del 99.9%.</p>
      </div>
    </div>
  );
}

export default CasosExito;
