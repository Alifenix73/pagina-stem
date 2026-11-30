import React, { useState } from 'react';
import { cursosLiderazgo } from '../../../data/capacitacion';
import './LiderazgoDesarrollo.css';

const LiderazgoDesarrollo = () => {
  const [seleccionado, setSeleccionado] = useState(null);
  const elegido = cursosLiderazgo.find((curso) => curso.id === seleccionado);

  return (
    <section id="liderazgo-desarrollo" className="liderazgo-seccion" aria-labelledby="liderazgo-titulo">
      <div className="liderazgo-encabezado">
        <p className="liderazgo-sobretitulo">Competencias empresariales</p>
        <h3 id="liderazgo-titulo">Liderazgo y Desarrollo</h3>
        <p>Capacitación en habilidades humanas, liderazgo y gestión empresarial. Selecciona un curso para consultar su duración y temario base.</p>
      </div>

      <div className="liderazgo-botones" aria-label="Catálogo de Liderazgo y Desarrollo">
        {cursosLiderazgo.map((curso) => (
          <button
            key={curso.id}
            type="button"
            className={`liderazgo-curso-boton ${seleccionado === curso.id ? 'activo' : ''}`}
            onClick={() => setSeleccionado(seleccionado === curso.id ? null : curso.id)}
            aria-expanded={seleccionado === curso.id}
            aria-controls="liderazgo-detalle"
          >
            <span>{curso.nombre}</span>
            <strong>{curso.horas} h</strong>
          </button>
        ))}
      </div>

      <div id="liderazgo-detalle" className="liderazgo-detalle" aria-live="polite">
        {elegido ? (
          <>
            <div className="liderazgo-detalle-titulo">
              <h4>{elegido.nombre}</h4>
              <span>{elegido.horas} horas</span>
            </div>
            <p>{elegido.objetivo}</p>
            <h5>Temario base</h5>
            <ol>
              {elegido.modulos.map((modulo) => <li key={modulo.nombre}><span>{modulo.nombre}</span><strong>{modulo.horas} h</strong></li>)}
            </ol>
            <p><strong>Actividad práctica:</strong> {elegido.practica}</p>
            <p><strong>Evidencia de aprendizaje:</strong> {elegido.evidencia}</p>
            <a className="liderazgo-consulta" href="#contacto">Consultar este curso</a>
          </>
        ) : (
          <p className="liderazgo-instruccion">Selecciona uno de los doce cursos para ver su temario y la distribución de horas.</p>
        )}
      </div>

      <p className="liderazgo-beneficios">
        <strong>Todos los cursos de Liderazgo y Desarrollo:</strong> modalidad presencial o en línea · Material didáctico digital · Seguimiento previo a la capacitación · Constancia de participación emitida por STEM Instituto México.
      </p>
    </section>
  );
};

export default LiderazgoDesarrollo;
