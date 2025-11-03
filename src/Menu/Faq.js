import React, { useState } from 'react';

const contentCardStyle = {
  padding: '40px',
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '900px',
  margin: '0 auto',
  textAlign: 'left',
};

const questionData = [
    { 
        q: "¿Qué tecnologías utilizan principalmente?", 
        a: "Nos especializamos en el ecosistema React (para desarrollo web) y Flutter (para desarrollo móvil multiplataforma), complementados con Firebase para el backend." 
    },
    { 
        q: "¿Cuál es el tiempo promedio de desarrollo de una aplicación?", 
        a: "Depende de la complejidad, pero un proyecto MVP (Producto Mínimo Viable) toma generalmente entre 8 y 12 semanas. La planificación detallada ofrece un cronograma más preciso." 
    },
    { 
        q: "¿Ofrecen soporte post-lanzamiento?", 
        a: "Sí, ofrecemos paquetes de mantenimiento y soporte opcionales para garantizar que su aplicación se mantenga actualizada, segura y libre de errores." 
    },
    { 
        q: "¿Cómo se calcula el costo de un proyecto?", 
        a: "El costo se basa en el alcance, la complejidad de las funcionalidades, y las horas de trabajo estimadas. Puede solicitar un presupuesto gratuito a través de nuestra sección de Contacto." 
    },
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
        Preguntas Frecuentes (FAQ)
      </h1>

      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Encuentre respuestas rápidas a las consultas más comunes sobre nuestros servicios y procesos.
      </p>

      <div style={{ border: '1px solid #ecf0f1', borderRadius: '8px' }}>
        {questionData.map((item, index) => (
          <div key={index} style={{ borderBottom: index < questionData.length - 1 ? '1px solid #ecf0f1' : 'none' }}>
            {/* PREGUNTA (BOTÓN) */}
            <button
              onClick={() => toggleAnswer(index)}
              style={{
                width: '100%',
                backgroundColor: openIndex === index ? '#f9f9f9' : 'white',
                padding: '18px',
                textAlign: 'left',
                border: 'none',
                cursor: 'pointer',
                fontSize: '17px',
                color: '#2c3e50',
                fontWeight: 'bold',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              {item.q}
              <span style={{ fontSize: '20px', color: '#3498db' }}>{openIndex === index ? '▲' : '▼'}</span>
            </button>

            {/* RESPUESTA (CONTENIDO DESPLEGABLE) */}
            {openIndex === index && (
              <div style={{ padding: '15px 18px 25px 18px', backgroundColor: '#f9f9f9' }}>
                <p style={{ margin: 0, color: '#666', lineHeight: '1.6' }}>{item.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <p style={{ textAlign: 'center', marginTop: '30px', color: '#555' }}>
        Si su pregunta no está aquí, <a href="/contacto" style={{ color: '#3498db', textDecoration: 'none', fontWeight: 'bold' }}>contáctenos.</a>
      </p>

    </div>
  );
}

export default Faq;
