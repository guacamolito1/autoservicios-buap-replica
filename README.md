# Proyecto final — Réplica del portal Autoservicios BUAP

Réplica académica del portal **Autoservicios BUAP** (autoservicios.buap.mx), construida a partir de la grabación de pantalla que proporcionó el alumno. Sin conexión real: es una demostración estática con HTML, CSS y JavaScript puro.

## Recorrido de navegación replicado

1. **Página principal** (`index.html`): sello BUAP, enlace "Estudiantes y Docentes BUAP" y aviso de mantenimiento de los sábados.
2. **Acceso** (`login.html`): campos de matrícula y NIP, casilla "No soy un robot" (simulada) y botón "Acceder". Cualquier matrícula/NIP entra a la demo.
3. **Menú principal** (`menu.html`): pestañas Información Personal / Servicios al Alumno, último acceso y lista de enlaces.
4. **Servicios al Alumno** (`servicios.html`): banner de Evaluación a Tutoras/es y lista de servicios.
5. **Registro escolar** (`registro.html`): lista de trámites. El enlace "Boleta de Calificaciones Parciales" abre el modal de error "Nivel o estatus no válido", igual que en el portal real.
6. **Calificaciones finales** (`calificaciones.html`): selector de periodo (Verano 2026, Primavera 2026, Otoño 2025) y botón "Enviar" que muestra la tabla de calificaciones con los datos del video. "Selecciona otro periodo" regresa al selector.

Los enlaces que no forman parte del recorrido muestran un aviso de demostración (toast) en lugar de navegar.

## Archivos

- `index.html` — página principal.
- `login.html` — acceso con matrícula/NIP y captcha simulado.
- `menu.html` — menú principal.
- `servicios.html` — Servicios al Alumno.
- `registro.html` — Registro escolar con modal de error.
- `calificaciones.html` — Calificaciones finales con selector de periodo y tabla.
- `styles.css` — estilos compartidos (paleta azul BUAP, aviso amarillo, tablas).
- `script.js` — interacciones: captcha simulado, modal, selector de periodo, QR decorativo, toast de demo.

## Cómo verlo

Abre `index.html` en el navegador y sigue el recorrido: Estudiantes y Docentes BUAP → Acceder → Servicios al alumno → Registro escolar → Calificaciones finales → Enviar.

## Notas

- Los textos, colores y estructura se tomaron de la grabación proporcionada.
- Los datos de la tabla de calificaciones son los que aparecen en el video.
- Es una réplica con fines académicos; no es el portal oficial ni se conecta a ningún sistema real.
