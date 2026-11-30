import React, { useState } from 'react';
import gorroNavidad from '../assets/gorro-navidad.svg';
import { NAVIDAD_ACTIVA } from '../../../config/temporada';
import './Header.css';

const Header = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [serviciosAbierto, setServiciosAbierto] = useState(false);

  const cerrarMenu = () => {
    setMenuAbierto(false);
    setServiciosAbierto(false);
  };

  return (
    <header className="header" id="encabezado">
      {NAVIDAD_ACTIVA && (
        <div className="luces-navidenas" aria-hidden="true">
          {Array.from({ length: 18 }, (_, indice) => <span key={indice} className="foco-navideno" />)}
        </div>
      )}

      <a className="logo" href="#inicio" onClick={cerrarMenu} aria-label="STEM Instituto México, ir al inicio">
        <span className="logo-stem">
          STEM
          {NAVIDAD_ACTIVA && <img className="gorro-navidad" src={gorroNavidad} alt="" aria-hidden="true" />}
        </span>
        <span className="logo-sub">INSTITUTO MÉXICO</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuAbierto(!menuAbierto)}
        aria-label={menuAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
        aria-expanded={menuAbierto}
        aria-controls="navegacion-principal"
      >
        {menuAbierto ? '✕' : '☰'}
      </button>

      <div className="nav-wrapper">
        <nav id="navegacion-principal" className={`nav ${menuAbierto ? 'activo' : ''}`} aria-label="Navegación principal">
          <a href="#inicio" onClick={cerrarMenu}>Inicio</a>
          <a className="nav-ofertas" href="#ofertas" onClick={cerrarMenu}>
            <span aria-hidden="true">✦</span> Ofertas especiales <span aria-hidden="true">✦</span>
          </a>
          <a href="#nosotros" onClick={cerrarMenu}>Nosotros</a>

          <div className={`dropdown ${serviciosAbierto ? 'abierto' : ''}`}>
            <button
              className="dropbtn"
              type="button"
              onClick={() => setServiciosAbierto(!serviciosAbierto)}
              aria-expanded={serviciosAbierto}
              aria-controls="submenu-servicios"
            >
              Servicios <span aria-hidden="true">▾</span>
            </button>
            <div className="dropdown-content" id="submenu-servicios">
              <a href="#servicios-cursos" onClick={cerrarMenu}>Cursos y Programas de Capacitación</a>
              <a href="#liderazgo-desarrollo" onClick={cerrarMenu}>Liderazgo y Desarrollo</a>
              <a href="#servicios-materiales" onClick={cerrarMenu}>Desarrollo de Materiales Profesionales</a>
              <a href="#servicios-consultorias" onClick={cerrarMenu}>Consultorías Especializadas</a>
            </div>
          </div>

          <a href="#contacto" onClick={cerrarMenu}>Contacto</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
