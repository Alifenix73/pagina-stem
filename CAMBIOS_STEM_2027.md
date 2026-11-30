# STEM Instituto México — actualización navideña y catálogo 2027

**Versión de revisión local en React.** Esta entrega no modifica el repositorio remoto.

## 1. Cambios realizados

1. **Encabezado:** gorro navideño sobre STEM, foquitos discretos multicolor, acceso a **Ofertas especiales** con iluminación animada y submenú de **Servicios → Liderazgo y Desarrollo**. Menú desplegable accesible por clic/tacto además de hover.
2. **Inicio:** nevada ligera y decorativa sin tapar textos ni bloquear controles.
3. **Ofertas especiales:** nueva sección visible inmediatamente después de la portada y antes de Nosotros, con **20 promociones**: 8 paquetes técnicos y 12 cursos de Liderazgo y Desarrollo. Cortinilla automática de 12 segundos, filtros, avance/retroceso, pausa y contador. Una sola tarjeta principal (sin vista lateral de la siguiente oferta) con mensaje comercial, tres o cuatro fortalezas, contacto, filtros y navegación. Se adapta a pantallas pequeñas. En escritorio de altura estándar, la sección se dimensiona para caber en el área visible bajo el encabezado.
4. **Términos y condiciones:** grupos de 5 a 10 participantes, contratación y apartado hasta el 31 de enero de 2027, anticipo del 50% y conservación de la cotización acordada durante 2027. Sin precios publicados y sin la frase "ideal para".
5. **Datos de contacto por oferta:** `contacto@steminstitutomexico.com`, `229 373 1604` y enlace personalizado de WhatsApp para pedir cotización. El correo del formulario y su comportamiento existente no se modificaron.
6. **Catálogo:** nueva subsección **Liderazgo y Desarrollo** dentro de Cursos y Programas de Capacitación; 12 botones que muestran temario, distribución de horas y evidencia al pulsarlos. Los cursos de Ulises proceden de la propuesta de capacitación Bama con referencias específicas generalizadas; los cinco nuevos provienen del documento de Soft Skills.
7. **Condiciones académicas de Liderazgo y Desarrollo:** modalidad presencial/en línea, material digital, seguimiento previo y constancia de participación de STEM Instituto México. Se retiraron dos afirmaciones generales de DC-3 que resultaban ambiguas para los cursos nuevos; no se añadieron leyendas negativas sobre DC-3.
8. **Contacto:** exclusivamente se cambió Comic Sans MS por **Inter** (con Arial como alternativa) en su CSS. **`Contacto.jsx` no se modificó:** se preservan servicio de envío, campos, dirección de correo del formulario y enlace de WhatsApp.
9. **Pie de página:** se actualizó año a 2027 y texto alternativo del logotipo.

## 2. Cambios de esta segunda revisión (marketing)

- Se eliminó la tarjeta lateral de «siguiente oferta».
- Se reemplazaron los temarios extensos de las promociones por una frase de valor y 3–4 fortalezas comerciales específicas por oferta. Los temarios siguen completos en la sección permanente Liderazgo y Desarrollo.
- Se creó `src/data/mensajesOfertas.js` con textos promocionales para las 20 ofertas, separados de sus temarios originales.
- Se agregó una guirnalda discreta de focos sobre Ofertas, activada por el mismo interruptor de temporada.
- La tarjeta principal aprovecha el ancho, el botón de cotización es protagonista y los términos permanecen en el pie con detalle ampliable.
- Se ajustó la sección al alto disponible del escritorio a partir de 1000 px de ancho y 650 px de alto. Móvil y tableta admiten desplazamiento vertical normal para no reducir la letra.
- Se cambió el rótulo a **Capacitación empresarial 2027** y el pie de página a **© 2027**.
- `Contacto.jsx` continúa intacto: no se modificó el envío de correo ni WhatsApp.

## 3. Decoración de temporada fácil de desactivar

Archivo: `src/config/temporada.js`

```js
export const NAVIDAD_ACTIVA = true;
```

Cuando termine la temporada, cambia a `false` para ocultar **gorro, foquitos y nieve** sin quitar ni modificar Ofertas especiales.

## 4. Archivos añadidos

- `src/config/temporada.js`
- `src/data/mensajesOfertas.js` — textos publicitarios independientes de los temarios
- `src/data/capacitacion.js` — fuente común de 8 paquetes y 12 cursos, con horas y temarios
- `src/components/molecules/assets/gorro-navidad.svg`
- `src/components/molecules/Body/Ofertas.jsx`
- `src/components/molecules/Body/Ofertas.css`
- `src/components/molecules/Body/LiderazgoDesarrollo.jsx`
- `src/components/molecules/Body/LiderazgoDesarrollo.css`
- `CAMBIOS_STEM_2027.md` — este resumen

## 5. Archivos modificados

- `src/App.js` — inserta Ofertas después de Inicio
- `src/components/molecules/Header/Header.jsx`
- `src/components/molecules/Header/Header.css`
- `src/components/molecules/Body/Inicio.jsx`
- `src/components/molecules/Body/Inicio.css`
- `src/components/molecules/Body/Servicios.jsx`
- `src/components/molecules/Body/Nosotros.jsx`
- `src/components/molecules/Body/Contacto.css`
- `src/components/molecules/Body/PieDePagina.jsx`

## 6. Cómo revisar localmente en React

1. Descomprime el ZIP. Entra a la carpeta `pagina-stem-master` desde VS Code.
2. En la terminal de esa carpeta, ejecuta:

```bash
npm ci
npm start
```

3. Abre la dirección local que muestre React (usualmente `http://localhost:3000`). No se ha publicado nada en GitHub.
4. Revisa el menú y sus enlaces, la cortinilla comercial y el nuevo catálogo. Para ver las vistas adaptables, abre DevTools y prueba **390 px (teléfono), 768 px (tableta) y 1440 px (escritorio)**.
5. Antes de publicar, revisa ortografía comercial, condiciones y cursos con Ulises. Haz pruebas reales del formulario y WhatsApp únicamente con los datos que decidan usar.

## 7. Comprobaciones y límites de esta entrega

- Sintaxis JSX/JS y rutas de importación verificadas sin errores con TypeScript.
- Se generó una **vista estática de los componentes** y se inspeccionó en Chromium a 390, 768 y 1440 píxeles; no presentó desbordamiento horizontal.
- No se pudo completar `npm ci` en este entorno por tiempo de espera al instalar dependencias, por lo que **la compilación integral de React y las interacciones en tiempo real quedan pendientes** de revisión local al abrir la copia.
- El envío real de mensajes por FormSubmit y WhatsApp no se ejecutó para evitar correos o mensajes de prueba no solicitados.
- Se preservaron `package.json`, `package-lock.json`, `public/CNAME` y todos los recursos existentes. No se añaden dependencias nuevas.

## 8. Otros puntos acordados

Los 8 paquetes y 12 cursos se publican como opciones en **Ofertas especiales**, pero los 12 cursos también permanecen en **Servicios → Liderazgo y Desarrollo**. Los términos comerciales son comunes a toda la sección de Ofertas; el catálogo académico no depende de la vigencia de la promoción.
