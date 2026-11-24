const tareasPorDefecto = [
  {
    id: 1,
    texto: "🦷 Lavarme los dientes",
    hecha: false,
    guia: "Lavamos nuestros dientes para mantenerlos sanos y limpios.",
    pasos: [
      { id: 31880, palabra: "Cepillar dientes" }
    ]
  },
  {
    id: 2,
    texto: "👕 Vestirme",
    hecha: false,
    guia: "Me pongo mi ropa paso a paso para estar cómodo.",
    pasos: [
      { id: 2781, palabra: "Poner ropa" }
    ]
  },
  {
    id: 3,
    texto: "🥣 Tomar desayuno",
    hecha: false,
    guia: "Me siento en la mesa tranquilo para tomar mi desayuno.",
    pasos: [
      { palabra: "comer", id: 2349 }
    ]
  },
  {
    id: 4,
    texto: "🧸 Guardar mis juguetes",
    hecha: false,
    guia: "Cuando termino de jugar, guardo todo en su lugar.",
    pasos: [
      { id: 8680, palabra: "Recoger juguetes" }
    ]
  }
];

let tareas = JSON.parse(localStorage.getItem('crianza_checklist_v2')) || [...tareasPorDefecto];

function guardarYRenderizar() {
  localStorage.setItem('crianza_checklist_v2', JSON.stringify(tareas));

  const ulPorHacer = document.getElementById('lista-por-hacer');
  const ulHechas = document.getElementById('lista-hechas');
  const msgVacioPorHacer = document.getElementById('vacio-por-hacer');
  const msgVacioHechas = document.getElementById('vacio-hechas');

  ulPorHacer.innerHTML = '';
  ulHechas.innerHTML = '';

  let porHacerCount = 0;
  let hechasCount = 0;

  tareas.forEach(tarea => {
    const tienePasos = tarea.pasos && tarea.pasos.length > 0;
    const badgeHistoria = tienePasos ? '<span class="badge-ver-pasos">Ver pasos</span>' : '';
    const marcaCheck = tarea.hecha ? '✓' : '';

    const li = document.createElement('li');
    li.className = 'item-tarea';
    li.innerHTML =
      '<div class="tarea-info">' +
        '<div class="check-circulo" onclick="alternarTarea(' + tarea.id + ')" title="Marcar como hecha">' +
          marcaCheck +
        '</div>' +
        '<span class="texto-tarea" onclick="abrirHistoriaTarea(' + tarea.id + ')">' +
          tarea.texto + ' ' + badgeHistoria +
        '</span>' +
      '</div>' +
      '<button type="button" class="btn-eliminar-tarea" onclick="eliminarTarea(' + tarea.id + ')" title="Eliminar">✕</button>';

    if (tarea.hecha) {
      ulHechas.appendChild(li);
      hechasCount++;
    } else {
      ulPorHacer.appendChild(li);
      porHacerCount++;
    }
  });

  msgVacioPorHacer.style.display = porHacerCount === 0 ? 'block' : 'none';
  msgVacioHechas.style.display = hechasCount === 0 ? 'block' : 'none';

  const total = tareas.length;
  const porcentaje = total === 0 ? 0 : Math.round((hechasCount / total) * 100);
  document.getElementById('progreso-checklist').style.width = porcentaje + '%';

  const textoContador = document.getElementById('texto-contador-tareas');
  if (total === 0) {
    textoContador.textContent = "Agrega tareas para comenzar tu día";
  } else if (hechasCount === total) {
    textoContador.textContent = "🎉 ¡Felicidades! Completaste las " + total + " tareas";
  } else {
    textoContador.textContent = hechasCount + " de " + total + " tareas hechas";
  }
}

function abrirHistoriaTarea(id) {
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) return;

  if (!tarea.pasos || tarea.pasos.length === 0) {
    alternarTarea(id);
    return;
  }

  document.getElementById('modal-titulo-tarea').textContent = tarea.texto;
  document.getElementById('modal-guia-tarea').textContent = tarea.guia || "Sigue estos pasos:";

 const grid = document.getElementById('modal-pasos-grid');
  grid.innerHTML = tarea.pasos.map((paso, idx) => {
    const servidorImg = "https://static." + "arasaac.org";
    const rutaImg = "/pictograms/" + paso.id + "/" + paso.id + "_500.png";
    const urlImagen = servidorImg + rutaImg;

    return (
      '<div class="paso-modal-card">' +
        '<div class="paso-modal-num">' + (idx + 1) + '</div>' +
        '<img src="' + urlImagen + '" alt="' + paso.palabra + '">' +
        '<p>' + paso.palabra + '</p>' +
      '</div>'
    );
  }).join('');

  const btnCompletar = document.getElementById('btn-completar-desde-modal');
  btnCompletar.onclick = () => {
    if (!tarea.hecha) alternarTarea(id);
    cerrarModalHistoria();
  };

  document.getElementById('modal-historia-tarea').style.display = 'flex';
}

function cerrarModalHistoria() {
  document.getElementById('modal-historia-tarea').style.display = 'none';
}

function lanzarConfeti() {
  const colores = ['#ff6b6b', '#feca57', '#48dbfb', '#1dd1a1', '#ff9ff3', '#8e1c6a'];
  for (let i = 0; i < 65; i++) {
    const confeti = document.createElement('div');
    confeti.className = 'confeti-pieza';
    confeti.style.left = (Math.random() * 100) + 'vw';
    confeti.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
    confeti.style.width = (Math.random() * 8 + 6) + 'px';
    confeti.style.height = (Math.random() * 8 + 6) + 'px';
    confeti.style.animationDuration = (Math.random() * 2 + 2) + 's';
    confeti.style.animationDelay = (Math.random() * 0.4) + 's';
    document.body.appendChild(confeti);
    setTimeout(() => { confeti.remove(); }, 4500);
  }
}

function alternarTarea(id) {
  const estabanTodasHechas = tareas.length > 0 && tareas.every(t => t.hecha);
  tareas = tareas.map(t => t.id === id ? { ...t, hecha: !t.hecha } : t);
  guardarYRenderizar();
  const ahoraEstanTodasHechas = tareas.length > 0 && tareas.every(t => t.hecha);
  if (!estabanTodasHechas && ahoraEstanTodasHechas) {
    lanzarConfeti();
  }
}

async function buscarEnArasaac(termino) {
  const dominioArasaac = "https://api." + "arasaac.org";
  const rutaBusqueda = "/v1/pictograms/es/search/";
  const url = dominioArasaac + rutaBusqueda + encodeURIComponent(termino);
  try {
    const resp = await fetch(url);
    if (resp.ok) {
      const datos = await resp.json();
      const primero = datos.at(0);
      if (primero && primero._id) return primero._id;
    }
  } catch (e) {}
  return null;
}

async function agregarTarea() {
  const input = document.getElementById('input-nueva-tarea');
  const btnAgregar = document.querySelector('.agregar-tarea-box button');
  const texto = input.value.trim();
  if (!texto) return;

  const textoOriginalBtn = btnAgregar.textContent;
  btnAgregar.textContent = "⏳...";
  btnAgregar.disabled = true;

  const pasosGenerados = [];
  const fraseLimpia = texto.toLowerCase().replace(/[¿?¡!.,]/g, '').trim();

  // 1. Primero intenta buscar la frase completa (ej: "cepillar dientes" o "lavar manos")
  const idFraseCompleta = await buscarEnArasaac(fraseLimpia);

  if (idFraseCompleta) {
    const tituloCapitalizado = texto.charAt(0).toUpperCase() + texto.slice(1);
    pasosGenerados.push({
      id: idFraseCompleta,
      palabra: tituloCapitalizado
    });
  } else {
    // 2. Si no existe como frase exacta, busca palabra por palabra
    const palabrasIgnoradas = ['el', 'la', 'los', 'las', 'un', 'una', 'de', 'del', 'a', 'al', 'y', 'en', 'mi', 'mis', 'para', 'con', 'me', 'te', 'se', 'nos'];
    const palabrasClave = fraseLimpia
      .split(/\s+/)
      .filter(p => p.length > 2 && !palabrasIgnoradas.includes(p))
      .slice(0, 4);

    for (let palabra of palabrasClave) {
      const palabraLimpia = palabra.replace(/(me|te|se|nos)$/, '');
      const idPalabra = await buscarEnArasaac(palabraLimpia);
      if (idPalabra) {
        const palabraCapitalizada = palabra.charAt(0).toUpperCase() + palabra.slice(1);
        pasosGenerados.push({
          id: idPalabra,
          palabra: palabraCapitalizada
        });
      }
    }
  }

  tareas.push({
    id: Date.now(),
    texto: texto,
    hecha: false,
    guia: "Pasos para completar: " + texto,
    pasos: pasosGenerados
  });

  input.value = '';
  btnAgregar.textContent = textoOriginalBtn;
  btnAgregar.disabled = false;
  guardarYRenderizar();
}


function eliminarTarea(id) {
  tareas = tareas.filter(t => t.id !== id);
  guardarYRenderizar();
}


function reiniciarTareas() {
  tareas = tareas.map(t => ({ ...t, hecha: false }));
  guardarYRenderizar();
}

function restaurarEjemplos() {
  tareas = [...tareasPorDefecto];
  guardarYRenderizar();
}

// --- FUNCIONES PARA GUARDAR Y CARGAR RUTINAS PERSONALIZADAS ---
let rutinasGuardadas = JSON.parse(localStorage.getItem('crianza_rutinas_guardadas')) || {};

function actualizarSelectorRutinas() {
  const select = document.getElementById('selector-rutinas-guardadas');
  if (!select) return;

  select.innerHTML = '<option value="">📂 Cargar una rutina guardada...</option>';
  const nombres = Object.keys(rutinasGuardadas);

  nombres.forEach(nombre => {
    const option = document.createElement('option');
    option.value = nombre;
    option.textContent = "⭐ " + nombre + " (" + rutinasGuardadas[nombre].length + " tareas)";
    select.appendChild(option);
  });
}

function guardarRutinaActual() {
  if (tareas.length === 0) {
    alert("Agrega al menos una tarea antes de guardar la rutina.");
    return;
  }

  const nombre = prompt("Escribe un nombre para esta rutina (ej: Rutina de la mañana):");
  if (!nombre || !nombre.trim()) return;

  const nombreLimpio = nombre.trim();
  // Guarda una copia de las tareas actuales reiniciadas (por hacer)
  rutinasGuardadas[nombreLimpio] = tareas.map(t => ({ ...t, hecha: false }));
  localStorage.setItem('crianza_rutinas_guardadas', JSON.stringify(rutinasGuardadas));

  actualizarSelectorRutinas();
  document.getElementById('selector-rutinas-guardadas').value = nombreLimpio;
  alert("✅ ¡Rutina '" + nombreLimpio + "' guardada con éxito!");
}

function cargarRutinaGuardada() {
  const select = document.getElementById('selector-rutinas-guardadas');
  const nombre = select.value;
  if (!nombre || !rutinasGuardadas[nombre]) return;

  // Carga las tareas de esa rutina con sus pictogramas intactos
  tareas = rutinasGuardadas[nombre].map(t => ({ ...t, id: Date.now() + Math.random() }));
  guardarYRenderizar();
}

function eliminarRutinaGuardada() {
  const select = document.getElementById('selector-rutinas-guardadas');
  const nombre = select.value;
  if (!nombre) {
    alert("Primero selecciona una rutina de la lista para borrarla.");
    return;
  }

   const confirmarBorrado = confirm("¿Estás seguro de que quieres eliminar la rutina '" + nombre + "'? Esta acción no se puede deshacer.");
  if (!confirmarBorrado) {
    return; // Si el usuario presiona "Cancelar", detiene la función y no borra nada
  }
  
  delete rutinasGuardadas[nombre];
  localStorage.setItem('crianza_rutinas_guardadas', JSON.stringify(rutinasGuardadas));
  actualizarSelectorRutinas();
  restaurarEjemplos();
  alert("🗑️ Rutina '" + nombre + "' eliminada.");
}

// Asegúrate de iniciar también el selector al abrir la página
document.addEventListener('DOMContentLoaded', () => {
  guardarYRenderizar();
  actualizarSelectorRutinas();
});

//document.addEventListener('DOMContentLoaded', guardarYRenderizar);
