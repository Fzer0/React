import React from 'react';
import '../App.css';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaUser } from 'react-icons/fa';

function Contacto() {
  return (
    <div className="page-card contacto">
      <div className="contacto-header">
        <h1>
          <FaEnvelope className="header-icon"/> 
          Contáctanos
        </h1>
        <p className="contacto-subtitle">
          ¿Tienes dudas o sugerencias? Estamos aquí para ayudarte.
        </p>
      </div>

      <div className="contacto-grid">
        <div className="contacto-item">
          <div className="contacto-icon-wrapper">
            <FaUser className="contacto-icon"/>
          </div>
          <div className="contacto-info">
            <h3>Nombre</h3>
            <p>Jorge Miguel Martínez</p>
          </div>
        </div>

        <div className="contacto-item">
          <div className="contacto-icon-wrapper">
            <FaPhone className="contacto-icon"/>
          </div>
          <div className="contacto-info">
            <h3>Teléfono</h3>
            <p>+593 96 197 2279</p>
          </div>
        </div>

        <div className="contacto-item">
          <div className="contacto-icon-wrapper">
            <FaEnvelope className="contacto-icon"/>
          </div>
          <div className="contacto-info">
            <h3>Correo</h3>
            <p>jmmartinezr@itsjapon.edu.ec</p>
          </div>
        </div>

        <div className="contacto-item">
          <div className="contacto-icon-wrapper">
            <FaMapMarkerAlt className="contacto-icon"/>
          </div>
          <div className="contacto-info">
            <h3>Ubicación</h3>
            <p>Mitad del Mundo, Quito, Ecuador</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacto;