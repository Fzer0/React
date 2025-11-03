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

const teamGridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '30px',
    marginTop: '40px',
};

const memberCardStyle = {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '10px',
    width: '250px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
    transition: 'transform 0.3s',
};

const avatarStyle = {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    backgroundColor: '#bdc3c7', // Placeholder gris
    margin: '0 auto 15px auto',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '30px',
    color: 'white',
};

function Equipo() {
  const teamMembers = [
    { name: "Carlos Soto", role: "CEO & Estratega", initial: "CS" },
    { name: "Andrea Vega", role: "Líder de Desarrollo Flutter", initial: "AV" },
    { name: "Martín López", role: "Diseñador UX/UI Principal", initial: "ML" },
    { name: "Sofía Ruiz", role: "Especialista en QA", initial: "SR" },
  ];

  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
        Conoce a Nuestro Equipo
      </h1>

      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Expertos apasionados por la tecnología y comprometidos con su visión.
      </p>

      <div style={teamGridStyle}>
        {teamMembers.map((member, index) => (
          <div 
            key={index} 
            style={memberCardStyle}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ ...avatarStyle, backgroundColor: '#3498db' }}>{member.initial}</div>
            <h3 style={{ color: '#2c3e50', margin: '0 0 5px 0' }}>{member.name}</h3>
            <p style={{ color: '#555', margin: 0, fontSize: '14px' }}>{member.role}</p>
          </div>
        ))}
      </div>
      
    </div>
  );
}

export default Equipo;
