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

const articleListStyle = {
    listStyle: 'none',
    padding: 0,
};

const articleItemStyle = {
    borderBottom: '1px solid #ecf0f1',
    padding: '20px 0',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
};

function Blog() {
  // Datos ficticios para el blog
  const articles = [
    { id: 1, title: "Los 5 Errores Más Comunes al Adoptar Flutter", date: "15/05/2024" },
    { id: 2, title: "Estrategias de Optimización de Rendimiento en React", date: "01/05/2024" },
    { id: 3, title: "Cómo Usar Firebase como Backend para tu Startup", date: "20/04/2024" },
    { id: 4, title: "Diseño UI/UX Minimalista: Tendencias para el 2025", date: "10/04/2024" },
  ];

  return (
    <div style={contentCardStyle}>
      <h1 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
        Blog Tecnológico y de Desarrollo
      </h1>
      
      <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
        Nuestras ideas, análisis y novedades sobre el mundo de la tecnología, desarrollo móvil y web.
      </p>

      <ul style={articleListStyle}>
        {articles.map(article => (
          <li 
            key={article.id} 
            style={articleItemStyle}
            // Agregamos un efecto hover simple
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f4f4f4'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'white'}
          >
            <h2 style={{ color: '#3498db', fontSize: '20px', margin: '0 0 5px 0' }}>
              {article.title}
            </h2>
            <p style={{ color: '#888', margin: 0, fontSize: '14px' }}>
              Publicado el {article.date}
            </p>
          </li>
        ))}
      </ul>
      
      <p style={{ textAlign: 'center', marginTop: '30px', color: '#555' }}>
        <a href="#" style={{ color: '#3498db', textDecoration: 'none' }}>Ver más artículos...</a>
      </p>

    </div>
  );
}

export default Blog;
