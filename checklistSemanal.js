document.addEventListener('DOMContentLoaded', () => {
  const dayNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

  // Tareas base con sus IDs reales de ARASAAC (igual que en tu Checklist Diario)
  const defaultDayTasks = [
     { id: 31880, palabra: "Cepillar dientes" }
  ];

  let allWeeksData = JSON.parse(localStorage.getItem('dmec_dated_weeks_v1')) || {};
  let currentMonday = getMonday(new Date());

  const gridEl = document.getElementById('dmec-week-grid');
  const pickerEl = document.getElementById('dmec-week-picker');

  function getMonday(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  }

  function formatDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function saveData() {
    localStorage.setItem('dmec_dated_weeks_v1', JSON.stringify(allWeeksData));
  }

  function getTasksForDate(dateKey) {
    if (!allWeeksData[dateKey]) {
      allWeeksData[dateKey] = JSON.parse(JSON.stringify(defaultDayTasks));
    }
    return allWeeksData[dateKey];
  }

  // Busca el pictograma en ARASAAC (primero la frase completa, luego la palabra clave principal)
    async function buscarPictogramaArasaac(texto) {
    const fraseLimpia = texto.toLowerCase().replace(/[¿?¡!.,]/g, '').trim();
    const palabrasIgnoradas = ['el', 'la', 'los', 'las', 'un', 'una', 'de', 'del', 'a', 'al', 'y', 'en', 'mi', 'mis', 'para', 'con', 'me', 'te', 'se', 'nos'];

    const candidatos = [fraseLimpia];
    const palabrasClave = fraseLimpia
      .split(/\s+/)
      .filter(p => p.length > 2 && !palabrasIgnoradas.includes(p))
      .map(p => p.replace(/(me|te|se|nos)$/, ''));

    candidatos.push(...palabrasClave);

    const dominioArasaac = "https://api.arasaac.org";
    const rutaBusqueda = "/v1/pictograms/es/search/";

    for (const termino of candidatos) {
      try {
        // Ahora 'termino' sí existe aquí adentro
        const url = dominioArasaac + rutaBusqueda + encodeURIComponent(termino);
        const resp = await fetch(url);
        if (resp.ok) {
          const datos = await resp.json();
          if (datos && datos[0] && datos[0]._id) {
            return datos[0]._id;
          }
        }
      } catch (e) {
        // Si no hay internet, continúa sin romper la app
      }
    }
    return null;
  }


  function renderWeek() {
    pickerEl.value = formatDateKey(currentMonday);
    gridEl.innerHTML = '';

    for (let i = 0; i < 7; i++) {
      const dayDate = new Date(currentMonday);
      dayDate.setDate(currentMonday.getDate() + i);

      const dateKey = formatDateKey(dayDate);
      const tasks = getTasksForDate(dateKey);
      const isToday = formatDateKey(new Date()) === dateKey;

      const col = document.createElement('article');
      col.className = `dmec-day-card ${isToday ? 'is-today' : ''}`;

      const cardHeader = document.createElement('div');
      cardHeader.className = 'dmec-card-header';
      cardHeader.innerHTML = `
        <span class="dmec-day-name">${dayNames[i]}</span>
        <span class="dmec-day-date">${dayDate.getDate()} ${monthNames[dayDate.getMonth()]}</span>
      `;
      col.appendChild(cardHeader);

      const ul = document.createElement('ul');
      ul.className = 'dmec-card-tasks';

      tasks.forEach((task, idx) => {
        const li = document.createElement('li');
        li.className = `dmec-task ${task.done ? 'done' : ''}`;

        // Contenedor clickeable con check + pictograma + texto
        const contentWrapper = document.createElement('div');
        contentWrapper.className = 'dmec-task-content';
        contentWrapper.onclick = () => {
          tasks[idx].done = !tasks[idx].done;
          saveData();
          renderWeek();
        };

        const checkSpan = document.createElement('span');
        checkSpan.className = 'dmec-task-check';
        checkSpan.textContent = task.done ? '✅' : '';
        contentWrapper.appendChild(checkSpan);

        // Si la tarea tiene pictograma de ARASAAC, lo muestra
        if (task.pictoId) {
          const img = document.createElement('img');
          img.src = `https://static.arasaac.org/pictograms/${task.pictoId}/${task.pictoId}_500.png`;
          img.alt = task.text;
          img.className = 'dmec-task-picto';
          img.referrerPolicy = 'no-referrer';
          contentWrapper.appendChild(img);
        }

        const textSpan = document.createElement('span');
        textSpan.className = 'dmec-task-text';
        textSpan.textContent = task.text;
        contentWrapper.appendChild(textSpan);

        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'dmec-del';
        del.textContent = '×';
        del.title = 'Eliminar';
        del.onclick = () => {
          tasks.splice(idx, 1);
          saveData();
          renderWeek();
        };

        li.appendChild(contentWrapper);
        li.appendChild(del);
        ul.appendChild(li);
      });
      col.appendChild(ul);

      // Formulario por día con búsqueda automática de pictograma
      const form = document.createElement('form');
      form.className = 'dmec-mini-form';
      form.innerHTML = `
        <input type="text" placeholder="+ Tarea..." aria-label="Nueva tarea para ${dayNames[i]}">
        <button type="submit" title="Añadir">+</button>
      `;
      form.onsubmit = async (e) => {
        e.preventDefault();
        const input = form.querySelector('input');
        const btn = form.querySelector('button');
        const text = input.value.trim();
        if (!text) return;

        // Feedback visual mientras busca en ARASAAC
        input.disabled = true;
        btn.disabled = true;
        btn.textContent = '⏳';

        const pictoId = await buscarPictogramaArasaac(text);

        tasks.push({ text, pictoId, done: false });
        saveData();
        renderWeek();
      };
      col.appendChild(form);

      gridEl.appendChild(col);
    }
  }

  document.getElementById('dmec-prev-week').onclick = () => {
    currentMonday.setDate(currentMonday.getDate() - 7);
    renderWeek();
  };

  document.getElementById('dmec-next-week').onclick = () => {
    currentMonday.setDate(currentMonday.getDate() + 7);
    renderWeek();
  };

  pickerEl.onchange = (e) => {
    if (!e.target.value) return;
    const [y, m, d] = e.target.value.split('-').map(Number);
    currentMonday = getMonday(new Date(y, m - 1, d));
    renderWeek();
  };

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

  document.getElementById('dmec-reset-week').onclick = () => {
    for (let i = 0; i < 7; i++) {
      const d = new Date(currentMonday);
      d.setDate(currentMonday.getDate() + i);
      const key = formatDateKey(d);
      if (allWeeksData[key]) {
        allWeeksData[key].forEach(t => t.done = false);
      }
    }
    saveData();
    renderWeek();
  };

  renderWeek();
});

