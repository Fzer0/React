import React from 'react';

const contentCardStyle = {
  padding: '40px',
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '900px',
  margin: '0 auto',
  textAlign: 'center',
};

const principleBoxStyle = {
    padding: '25px',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px',
    marginBottom: '30px',
    borderBottom: '4px solid #3498db',
};

function MisionVision() {
  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: '#2c3e50', borderBottom: '2px solid #ecf0f1', paddingBottom: '10px' }}>
        Misión, Visión y Valores
      </h1>

      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Definimos nuestro rumbo con claridad y nuestros valores guían cada proyecto que emprendemos.
      </p>

      {/* MISIÓN */}
      <div style={principleBoxStyle}>
        <h2 style={{ color: '#3498db', marginTop: 0 }}>Nuestra Misión</h2>
        <p style={{ color: '#666' }}>
          Ofrecer soluciones de desarrollo de software ágiles y de alta calidad, empoderando a nuestros clientes para que alcancen sus objetivos de negocio mediante la innovación tecnológica.
        </p>
      </div>

      {/* VISIÓN */}
      <div style={principleBoxStyle}>
        <h2 style={{ color: '#3498db' }}>Nuestra Visión</h2>
        <p style={{ color: '#666' }}>
          Ser la consultora de desarrollo de aplicaciones móviles y web líder en la región, reconocida por la excelencia técnica, la transparencia y el impacto positivo en la digitalización de la industria.
        </p>
      </div>

      {/* VALORES */}
      <div style={{ ...principleBoxStyle, borderBottom: '4px solid #2c3e50' }}>
        <h2 style={{ color: '#2c3e50' }}>Valores Centrales</h2>
        <ul style={{ listStyleType: 'disc', textAlign: 'left', maxWidth: '500px', margin: '15px auto', color: '#666' }}>
            <li>**Innovación:** Liderar con tecnologías de vanguardia.</li>
            <li>**Transparencia:** Comunicación abierta en todo el proceso.</li>
            <li>**Compromiso:** Dedicación total al éxito del cliente.</li>
        </ul>
      </div>

    </div>
  );
}

export default MisionVision;
