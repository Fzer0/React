//App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//import MenuNavegacion from './MenuNavegacion';
import MenuNavegacion from './MenuNavegacion';

import Bienvenida from './Menu/Bienvenida';
import AcercaDe from './Menu/AcercaDe';
import MisionVision from './Menu/MisionVision';
import Servicios from './Menu/Servicios';
import Equipo from './Menu/Equipo';
import Clientes from './Menu/Clientes';
import Contacto from './Menu/Contacto';
import CasosExito from './Menu/CasosExito';
import Portafolio from './Menu/Portafolio';
import Blog from './Menu/Blog';
import Documentacion from './Menu/Documentacion';
import Faq from './Menu/Faq';
import Ayuda from './Menu/Ayuda';
import Reportar from './Menu/Reportar';
import CentroSoporte from './Menu/CentroSoporte';

function App() {
  return (
    <Router>
      <MenuNavegacion />

      {/* padding-top = altura del menú para que el contenido no quede detrás */}
      <div style={{ paddingTop: '70px', minHeight: '100vh', backgroundColor: '#f5f7fa' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bienvenida" element={<Bienvenida />} />
          <Route path="/acerca-de" element={<AcercaDe />} />
          <Route path="/mision-vision" element={<MisionVision />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/equipo" element={<Equipo />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/casos-exito" element={<CasosExito />} />
          <Route path="/portafolio" element={<Portafolio />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/documentacion" element={<Documentacion />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/ayuda" element={<Ayuda />} />
          <Route path="/reportar" element={<Reportar />} />
          <Route path="/centro-soporte" element={<CentroSoporte />} />
        </Routes>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <div
      style={{
        padding: '40px',
        textAlign: 'center',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        maxWidth: '900px',
        margin: '0 auto'
      }}
    >
      <h1 style={{ color: '#2c3e50' }}>Página de Inicio</h1>
      <p style={{ fontSize: '18px', color: '#555' }}>
        Selecciona una opción del menú
      </p>
    </div>
  );
}

export default App;