/* Réplica académica Autoservicios BUAP — interacciones de demostración */

// ---------- Toast para secciones fuera de la réplica ----------
function mostrarToast(mensaje) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = mensaje;
  toast.classList.add('visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

document.addEventListener('click', (e) => {
  const demo = e.target.closest('.demo-link');
  if (demo) {
    e.preventDefault();
    mostrarToast('Réplica académica: esta sección no forma parte de la demostración.');
  }
});

// ---------- QR decorativo (patrón generado) ----------
function dibujarQR(contenedor) {
  if (!contenedor) return;
  const N = 21;
  let seed = 42;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const esFinder = (x, y) =>
    (x < 7 && y < 7) || (x >= N - 7 && y < 7) || (x < 7 && y >= N - 7);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const celda = document.createElement('i');
      let on = rnd() > 0.55;
      if (esFinder(x, y)) {
        const fx = x < 7 ? x : x - (N - 7);
        const fy = y < 7 ? y : y - (N - 7);
        on = fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4);
      }
      if (on) celda.classList.add('on');
      contenedor.appendChild(celda);
    }
  }
}
document.querySelectorAll('.qr').forEach(dibujarQR);

// ---------- Login: captcha simulado ----------
const captcha = document.querySelector('.captcha');
if (captcha) {
  const activarCaptcha = () => {
    if (captcha.classList.contains('ok') || captcha.classList.contains('verificando')) return;
    captcha.classList.remove('error');
    captcha.classList.add('verificando');
    setTimeout(() => {
      captcha.classList.remove('verificando');
      captcha.classList.add('ok');
      captcha.setAttribute('aria-checked', 'true');
    }, 800);
  };

  captcha.addEventListener('click', activarCaptcha);
  captcha.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      activarCaptcha();
    }
  });
}

const btnAcceder = document.querySelector('.btn-acceder');
if (btnAcceder) {
  btnAcceder.addEventListener('click', () => {
    const matricula = document.querySelector('#matricula');
    const nip = document.querySelector('#nip');
    let ok = true;
    if (!matricula.value.trim()) { matricula.focus(); ok = false; }
    else if (!nip.value.trim()) { nip.focus(); ok = false; }
    else if (!captcha.classList.contains('ok')) {
      captcha.classList.add('error');
      mostrarToast('Confirma que no eres un robot.');
      ok = false;
    }
    if (!ok) return;
    // Demostración: cualquier matrícula/NIP válido entra (sin conexión real).
    sessionStorage.setItem('matriculaDemo', matricula.value.trim());
    window.location.href = 'menu.html';
  });
}

// ---------- Modal de error (Boleta de Calificaciones Parciales) ----------
const modal = document.querySelector('.modal-fondo');
if (modal) {
  const abrirModal = (e) => { e.preventDefault(); modal.classList.add('abierto'); };
  const cerrarModal = () => modal.classList.remove('abierto');
  document.querySelectorAll('.abrir-modal').forEach(a => a.addEventListener('click', abrirModal));
  const btnAceptar = modal.querySelector('.btn-aceptar');
  if (btnAceptar) btnAceptar.addEventListener('click', cerrarModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) cerrarModal(); });
}

// ---------- Selector de periodo (Calificaciones finales) ----------
const dropdown = document.querySelector('.dropdown');
if (dropdown) {
  const btn = dropdown.querySelector('.dropdown-btn');
  const opciones = dropdown.querySelectorAll('.dropdown-opcion');
  let periodoActual = btn.textContent.trim();

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('abierto');
  });
  document.addEventListener('click', () => dropdown.classList.remove('abierto'));

  opciones.forEach(op => {
    op.addEventListener('click', () => {
      opciones.forEach(o => o.classList.remove('sel'));
      op.classList.add('sel');
      periodoActual = op.dataset.periodo;
      btn.textContent = periodoActual;
      dropdown.classList.remove('abierto');
    });
  });

  const btnEnviar = document.querySelector('.btn-enviar');
  const selector = document.querySelector('.selector-periodo');
  const bloquesResultados = document.querySelectorAll('.resultados');
  const sinDatos = document.querySelector('.sin-datos');

  btnEnviar.addEventListener('click', () => {
    selector.style.display = 'none';
    let encontrado = false;

    bloquesResultados.forEach((bloque) => {
      if (bloque.dataset.periodo === periodoActual) {
        bloque.style.display = 'block';
        encontrado = true;
      } else {
        bloque.style.display = 'none';
      }
    });

    if (encontrado) {
      sinDatos.style.display = 'none';
    } else {
      sinDatos.style.display = 'block';
      sinDatos.querySelector('.periodo-nombre').textContent = periodoActual;
    }
    window.scrollTo({ top: 0 });
  });

  document.querySelectorAll('.otro-periodo').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      selector.style.display = 'flex';
      bloquesResultados.forEach(b => b.style.display = 'none');
      sinDatos.style.display = 'none';
    });
  });
}

// ---------- Matrícula y fecha/hora real en Calificaciones ----------
const matriculaHeader = document.querySelector('#matricula-header');
if (matriculaHeader) {
  const guardada = sessionStorage.getItem('matriculaDemo');
  if (guardada) matriculaHeader.textContent = guardada;
}

const fechaConsulta = document.querySelector('#fecha-consulta');
if (fechaConsulta) {
  const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const actualizarFecha = () => {
    const ahora = new Date();
    const mes = meses[ahora.getMonth()];
    const dia = String(ahora.getDate()).padStart(2, '0');
    const anio = ahora.getFullYear();
    let horas = ahora.getHours();
    const ampm = horas >= 12 ? 'PM' : 'AM';
    horas = horas % 12 || 12;
    const horasStr = String(horas).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    fechaConsulta.textContent = `${mes} ${dia}, ${anio} ${horasStr}:${minutos} ${ampm}`;
  };
  actualizarFecha();
  setInterval(actualizarFecha, 15000);
}