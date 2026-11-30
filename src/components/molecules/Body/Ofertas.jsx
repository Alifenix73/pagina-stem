import React, { useEffect, useMemo, useRef, useState } from 'react';
import { paquetesTecnicos, cursosLiderazgo } from '../../../data/capacitacion';
import { mensajesOfertas } from '../../../data/mensajesOfertas';
import { NAVIDAD_ACTIVA } from '../../../config/temporada';
import './Ofertas.css';

const TELEFONO = '229 373 1604';
const CORREO = 'contacto@steminstitutomexico.com';
const INTERVALO_MS = 12000;
const ofertasCompletas = [
  ...paquetesTecnicos.map((item) => ({ ...item, tipo: 'paquete', categoria: 'Paquetes técnicos' })),
  ...cursosLiderazgo.map((item) => ({ ...item, tipo: 'curso', categoria: 'Liderazgo y Desarrollo' }))
];

const Ofertas = () => {
  const [filtro, setFiltro] = useState('todas');
  const [indice, setIndice] = useState(0);
  const [pausaManual, setPausaManual] = useState(false);
  const [interactuando, setInteractuando] = useState(false);
  const inicioToque = useRef(null);
  const ofertas = useMemo(() => ofertasCompletas.filter((item) =>
    filtro === 'todas' || (filtro === 'paquetes' && item.tipo === 'paquete') ||
    (filtro === 'liderazgo' && item.tipo === 'curso')
  ), [filtro]);
  const reducido = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (pausaManual || interactuando || reducido || ofertas.length < 2) return undefined;
    const temporizador = window.setInterval(() => setIndice((actual) => (actual + 1) % ofertas.length), INTERVALO_MS);
    return () => window.clearInterval(temporizador);
  }, [pausaManual, interactuando, reducido, ofertas.length, filtro]);

  const navegar = (pasos) => setIndice((actual) => (actual + pasos + ofertas.length) % ofertas.length);
  const cambiarFiltro = (nuevoFiltro) => { setFiltro(nuevoFiltro); setIndice(0); };
  const oferta = ofertas[indice];
  const mensajeOferta = mensajesOfertas[oferta.id];
  const mensaje = `Hola, me gustaría recibir una cotización para ${oferta.nombre} (${oferta.horas} horas) de STEM Instituto México.`;
  const whatsapp = `https://wa.me/522293731604?text=${encodeURIComponent(mensaje)}`;

  return (
    <section id="ofertas" className={`ofertas-container ${NAVIDAD_ACTIVA ? 'ofertas-navidad' : ''}`} aria-labelledby="titulo-ofertas">
      {NAVIDAD_ACTIVA && (
        <div className="ofertas-luces" aria-hidden="true">
          {Array.from({ length: 24 }, (_, numero) => <span className="ofertas-foco" key={numero} />)}
        </div>
      )}
      <div className="ofertas-cabecera">
        <span className="ofertas-sobretitulo">Capacitación empresarial 2027</span>
        <h2 id="titulo-ofertas">Ofertas especiales</h2>
        <p className="ofertas-fecha">Reserva tu capacitación hasta el 31 de enero de 2027</p>
      </div>
      <div className="ofertas-filtros" role="group" aria-label="Filtrar ofertas">
        <button type="button" className={filtro === 'todas' ? 'seleccionado' : ''} onClick={() => cambiarFiltro('todas')} aria-pressed={filtro === 'todas'}>Todas ({ofertasCompletas.length})</button>
        <button type="button" className={filtro === 'paquetes' ? 'seleccionado' : ''} onClick={() => cambiarFiltro('paquetes')} aria-pressed={filtro === 'paquetes'}>Paquetes técnicos ({paquetesTecnicos.length})</button>
        <button type="button" className={filtro === 'liderazgo' ? 'seleccionado' : ''} onClick={() => cambiarFiltro('liderazgo')} aria-pressed={filtro === 'liderazgo'}>Liderazgo y Desarrollo ({cursosLiderazgo.length})</button>
      </div>
      <div
        className="ofertas-carrusel"
        aria-label="Promociones de capacitación"
        aria-roledescription="carrusel"
        onMouseEnter={() => setInteractuando(true)}
        onMouseLeave={() => setInteractuando(false)}
        onFocusCapture={() => setInteractuando(true)}
        onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setInteractuando(false); }}
        onTouchStart={(e) => { inicioToque.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (inicioToque.current === null) return;
          const desplazamiento = e.changedTouches[0].clientX - inicioToque.current;
          if (Math.abs(desplazamiento) > 60) navegar(desplazamiento < 0 ? 1 : -1);
          inicioToque.current = null;
        }}
      >
        <article className="oferta-principal" key={oferta.tipo + '-' + oferta.id} aria-label={`${oferta.nombre}; oferta ${indice + 1} de ${ofertas.length}`}>
          <div className="oferta-banda-superior">
            <span className="oferta-categoria">{oferta.categoria}</span>
            <span className="oferta-horas">{oferta.horas} horas de capacitación</span>
          </div>
          <div className="oferta-composicion">
            <div className="oferta-mensaje">
              <span className="oferta-microtitulo">UNA OPORTUNIDAD PARA TU EMPRESA</span>
              <h3>{oferta.nombre}</h3>
              <p className="oferta-frase">{mensajeOferta.frase}</p>
              <div className="oferta-sello" aria-label="Cotización personalizada">Cotización personalizada · Sin precios publicados</div>
              {oferta.variante && <p className="oferta-variante">Disponible también: {oferta.variante}</p>}
            </div>
            <div className="oferta-destacados">
              <p className="oferta-destacados-titulo">Lo que fortalecerá tu equipo</p>
              <ul>
                {mensajeOferta.destacados.map((contenido) => <li key={contenido}><span className="oferta-palomita" aria-hidden="true">✓</span>{contenido}</li>)}
              </ul>
              <div className="oferta-modalidad">
                {oferta.tipo === 'curso' ? 'Presencial o en línea · Material digital · Seguimiento previo · Constancia de participación' : 'Capacitación por grupos · Programa y fechas según cotización'}
              </div>
            </div>
          </div>
          <div className="oferta-pie">
            <div className="oferta-datos-contacto">
              <a href={`mailto:${CORREO}`}>{CORREO}</a>
              <a href="tel:+522293731604">{TELEFONO}</a>
            </div>
            <a className="oferta-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer">Solicitar cotización por WhatsApp</a>
          </div>
        </article>
        <div className="ofertas-controles">
          <button type="button" className="oferta-flecha" onClick={() => navegar(-1)} aria-label="Oferta anterior">←</button>
          <span className="oferta-indicador" aria-live="off">{String(indice + 1).padStart(2, '0')} / {String(ofertas.length).padStart(2, '0')}</span>
          <button type="button" className="oferta-flecha" onClick={() => navegar(1)} aria-label="Oferta siguiente">→</button>
          <button type="button" className="oferta-pausa" onClick={() => setPausaManual(!pausaManual)} aria-label={pausaManual ? 'Reanudar avance automático' : 'Pausar avance automático'}>{pausaManual ? '▶ Reanudar' : 'Ⅱ Pausar'}</button>
        </div>
      </div>
      <div className="ofertas-condiciones" aria-label="Términos y condiciones de ofertas">
        <strong>Términos y condiciones:</strong> Promociones para grupos de 5 a 10 participantes. Contratación hasta el <strong>31 de enero de 2027</strong> con anticipo del <strong>50 %</strong>. Una vez reservado, se respeta el precio cotizado durante todo <strong>2027</strong>.
        <details><summary>Consultar condiciones completas</summary><p>Ofertas válidas para grupos de 5 a 10 participantes y para contrataciones realizadas hasta el 31 de enero de 2027. Para reservar una promoción se requiere un anticipo equivalente al 50 % del importe cotizado dentro de la vigencia. Una vez apartado el curso, se respetará el precio acordado durante todo el año 2027. Precios disponibles mediante cotización personalizada.</p></details>
      </div>
    </section>
  );
};

export default Ofertas;
