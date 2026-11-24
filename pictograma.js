   // Base de datos de historias predefinidas (IDs reales de pictogramas de ARASAAC)
   const baseHistorias = {
        cara: {
        explicacion: "Esta historia social guia en la limpieza de nuestra cara .",
        pasos: [
		      { palabra: "abrir llave", id: 11737 },
          { palabra: "mojar cara", id: 34775 },
          { palabra: "enjabonar cara", id: 31991 },
          { palabra: "sacar jabon", id: 34775 },
          { palabra: "cerrar llave", id: 11739 },
          { palabra: "Secar cara", id: 28507 }
        ]
      },
        manos: {
        explicacion: "Esta historia social guia en la limpieza de nuestras manos .",
        pasos: [
		      { palabra: "Mojarse las manos", id: 8975 },
          { palabra: "Colocar Jabón", id: 29034 },
          { palabra: "enjabonar las manos", id: 36910 },
          { palabra: "Quitarse el Jabón", id: 8975 },
          { palabra: "Secar las manos", id: 37049 }
        ]
      },
        dientes: {
        explicacion: "Rutina estructurada para guiar el cepillado de los dientes.",
        pasos: [
          { palabra: "Lavar cepillo de dientes", id: 11963 },
		      { palabra: "Colocar Pasta Dental", id: 30614 },
          { palabra: "Cepillarse", id: 31880 },
		      { palabra: "Escupir", id: 7090 },
          { palabra: "Enjuagar", id: 8560 },
		      { palabra: "Escupir", id: 7090 },
		      { palabra: "lavarse la cara", id: 34775 },
		      { palabra: "secarse", id: 28507 }
        ]
      },
        colegio: {
        explicacion: "Guía de anticipación diaria de como comportarnos en la escuela. Ayuda a entender el contexto escolar y lo que se espera durante la jornada escolar.",
        pasos: [
          { palabra: "Despertar", id: 31857 },
		      { palabra: "Bañarse", id: 38582 },
		      { palabra: "Vestirse", id: 2781 },
          { palabra: "Desayunar", id: 4625 },		  
		      { palabra: "Cepillarse los dientes", id: 31880 },
		      { palabra: "Peinarse", id: 2512 },
          { palabra: "Colocarse la Mochila", id: 38265 },
		      { palabra: "caminar", id: 32214 },
          { palabra: "Escuela", id: 3082 }
        ]
      },
        escuela: {
        explicacion: "Guía de anticipación diaria para la transición de casa a la escuela. Ayuda a organizar la mañana de forma predecible y organizada.",
        pasos: [
          { palabra: "saludar", id: 6009 },
		      { palabra: "entrar a tu sala", id: 28687 },
		      { palabra: "colgar mochila", id: 37896 },
          { palabra: "sentarse", id: 31041 },		  
		      { palabra: "hacer tarea", id: 2387 },
		      { palabra: "participar", id: 9034 },
          { palabra: "ir al receso", id: 28689 },
		      { palabra: "merendar", id: 28835 },
          { palabra: "tomar agua", id: 2276 },
          { palabra: "ir al baño", id: 28213 },
          { palabra: "jugar", id: 37074 },
		      { palabra: "volver a tu sala", id: 28687 },
		      { palabra: "sentarse", id: 31041 },		  
		      { palabra: "hacer tarea", id: 2387 },
		      { palabra: "participar", id: 9034 },
          { palabra: "ver hora de salida", id: 37370 },
		      { palabra: "decir adios", id: 6009 },
		      { palabra: "volver a casa", id: 32214 }
        ]
      },
	     trabajo: {
        explicacion: "Guía de anticipación diaria para la transición de casa al trabajo. Ayuda a organizar la mañana de forma predecible y organizada.",
        pasos: [
          { palabra: "Despertar", id: 31857 },
		      { palabra: "Bañarse", id: 38582 },
		      { palabra: "Vestirse", id: 2781 },
          { palabra: "Desayunar", id: 4625 },		  
		      { palabra: "Cepillarse los dientes", id: 31880 },
		      { palabra: "Peinarse", id: 2512 },
          { palabra: "Colocar bolso/mochila", id: 38265 },
		      { palabra: "tomar transporte", id: 37194 },
          { palabra: "Trabajo", id: 16087 }
        ]
      },	  
	      trabajos: {
        explicacion: "Guía de anticipación diaria de como comportarnos en el trabajo. Ayuda a entender el contexto laboral.",
        pasos: [
          { palabra: "saludar", id: 6009 },
		      { palabra: "guardar mochila", id: 37896 },
		      { palabra: "trabajar", id: 16087 },
          { palabra: "a las 13:00 almorzar", id: 28206 },		  
		      { palabra: "descansar 20 min.", id: 24503 },
		      { palabra: "trabajar", id: 16087 },
		      { palabra: "tomar agua", id: 2276 },
		      { palabra: "trabajar", id: 16087 },
          { palabra: "ir al baño", id: 28213 },
		      { palabra: "trabajar", id: 16087 },
          { palabra: "ver hora de salida", id: 37370 },
		      { palabra: "decir adios", id: 6009 },
		      { palabra: "volver a casa", id: 32214 }
        ]
      },
      // NUEVO: Agregamos la base de datos para la rutina de Pipí con IDs reales de ARASAAC
        pipi: {
        explicacion: "Secuencia visual de apoyo para el control de esfínteres.",
        pasos: [
          { palabra: "Ganas de hacer pipí", id: 28614 },
          { palabra: "Ir al inodoro", id: 2430 },
		      { palabra: "Bajarse la ropa", id: 10143 },
		      { palabra: "Hacer pipi", id: 3429 },
          { palabra: "Usar papel", id: 10147 },
		      { palabra: "limpiar zona", id: 36652 },          
		      { palabra: "Tirar papel", id: 37084 },
          { palabra: "Subirse la ropa", id: 10180 },
		      { palabra: "bajar cadena", id: 39547 },
          { palabra: "Lavar manos", id: 29210 }
        ]
      },
	      popo: {
        explicacion: "Secuencia visual de apoyo para el control de esfínteres.",
        pasos: [
          { palabra: "Ganas de hacer popo", id: 28614 },
          { palabra: "Ir al inodoro", id: 2430 },
		      { palabra: "Bajarse la ropa", id: 10143 },
		      { palabra: "Hacer popo", id: 35348 },
          { palabra: "Usar papel", id: 10147 },
		      { palabra: "limpiar zona", id: 10170 },          
		      { palabra: "Tirar papel", id: 37084 },
          { palabra: "subirse la ropa", id: 10180 },
		      { palabra: "bajar cadena", id: 39547 },
          { palabra: "Lavar manos", id: 29210 }
        ]
      },
	      bañarse: {
        explicacion: "Secuencia visual de apoyo para bañarse. Y fomentar la independencia.",
        pasos: [
          { palabra: "buscar la toalla", id: 29052 },
          { palabra: "entrar a baño", id: 6491 },
		      { palabra: "quitarse la ropa", id: 10143 },
		      { palabra: "entrar a la ducha", id: 38582 },
          { palabra: "mojarse", id: 37364 },
		      { palabra: "lavar tu cuerpo", id: 21822 },
		      { palabra: "quitarse el Jabón", id: 37364 },
		      { palabra: "lavarse cabello", id: 8615 },
	        { palabra: "quitarse el shampoo", id: 8976 },
		      { palabra: "agarrar la toalla", id: 29052 },
		      { palabra: "secarse", id: 22104 },
			    { palabra: "colcocarse la toalla", id: 22106 },
			    { palabra: "salir del baño", id: 6606 }
        ]
      },
	      vestirse: {
        explicacion: "Secuencia visual de apoyo para vestirse. Y formentar la indepedencia.",
        pasos: [
          { palabra: "buscar la ropa", id: 7233 },
          { palabra: "desodorante", id: 39672 },
		      { palabra: "ropa interior", id: 30154 },
		      { palabra: "calcetines", id: 2298 },
          { palabra: "pantalon, Short o falda" ,id: 10180 },
		      { palabra: "camisa o vestido", id: 2781 },
		      { palabra: "zapatos", id: 17026 },
		      { palabra: "peinar", id: 2512 }
        ]
      },
        corte: {
        explicacion: "Secuencia visual de apoyo para ir a la peluquería. Y formentar la indepedencia.",
        pasos: [
          { palabra: "caminar", id: 32214 },
          { palabra: "peluqueria", id: 2849 },
		      { palabra: "esperar turno", id: 39062 },
		      { palabra: "sentar en la silla", id: 2801 },
          { palabra: "colocar capa" ,id: 34701 },
		      { palabra: "cortar cabello", id: 27696 },
		      { palabra: "pagar", id: 39710 },
          { palabra: "volver a casa", id: 32214 }
        ]
      },
        cubierto: {
        explicacion: "Secuencia visual de apoyo para saber usar los cubiertos. Y formentar la indepedencia.",
        pasos: [
          { palabra: "cuchara", id: 2362 },
          { palabra: "para sopa y postre", id: 2349 },
          { palabra: "tenedor", id: 2588 },
		      { palabra: "para pinchar", id: 36658 },
		      { palabra: "cuchillo", id: 4931 },
          { palabra: "para cortar alimentos" ,id: 36632 },
		      { palabra: "plato", id: 2532 },
		      { palabra: "para colocar comida", id: 7219 },
          { palabra: "vaso", id: 4768 },
		      { palabra: "para tomar", id: 2276 },
          { palabra: "servilleta", id: 2569 },
		      { palabra: "para limpiar", id: 17271 }
        ]
      },
        comer: {
        explicacion: "Secuencia visual de apoyo para comer. Y formentar la indepedencia.",
        pasos: [
          { palabra: "lavar manos", id: 29210 },
          { palabra: "servir comida", id: 36965 },
          { palabra: "sentarse a la mesa", id: 38944 },
		      { palabra: "usar cubiertos", id: 8545 },
		      { palabra: "comer", id: 2349 },
          { palabra: "limpiar boca" ,id: 17271 },
		      { palabra: "recoger cubiertos", id: 5558 },
          { palabra: "lavar platos y cubiertos", id: 34826 },
		      { palabra: "cepillarse dientes", id: 6971 }
        ]
      },
        bus: {
        explicacion: "Secuencia visual de apoyo tomar el bus. Y formentar la indepedencia.",
        pasos: [
          { palabra: "vestirse", id: 2781 },
          { palabra: "tomar mochila", id: 38265 },
          { palabra: "cerrar la casa", id: 37200 },
		      { palabra: "caminar a la parada", id: 32214 },
		      { palabra: "esperar", id: 37194 },
          { palabra: "hacer fila para subir" ,id: 36845 },
          { palabra: "subir al bus" ,id: 36594 },
		      { palabra: "pagar", id: 29070 },
          { palabra: "esperar de pie o sentado", id: 36960 },
		      { palabra: "pedir parada", id: 28089 },
          { palabra: "bajar", id: 36843 }
        ]
      },
        avion: {
        explicacion: "Secuencia visual de apoyo para abordar un avión. Y formentar la indepedencia.",
        pasos: [
          { palabra: "preparar maleta", id: 38584 },
          { palabra: "guardar pasaporte en mochila", id: 6171 },
          { palabra: "guardar dinero en mochila", id: 4630 },
		      { palabra: "vestirse", id: 2781 },
          { palabra: "cerrar la casa", id: 37200 },
		      { palabra: "ir al aeropuerto 4 horas antes", id: 3053 },
          { palabra: "hacer fila aerolinea" ,id: 36845 },
          { palabra: "check in aerolinea" ,id: 39492 },
          { palabra: "hacer fila migración" ,id: 36845 },
		      { palabra: "pasar migración", id: 38292 },
          { palabra: "ir a puerta de embarque", id: 39601 },
          { palabra: "hacer fila puerta" ,id: 36845 },
		      { palabra: "pasaporte y ticket", id: 6171 },
          { palabra: "ubicar número de asiento", id: 34677 },
          { palabra: "guardar equipaje", id: 34661 },
          { palabra: "colocar cinturón", id: 34655 },
          { palabra: "colocar modo avión en celular o apagar", id: 34685 },
          { palabra: "disfrutar viaje", id: 10188 },
        ]
      },
        compras: {
        explicacion: "Secuencia visual de apoyo para ir de compra. Y formentar la indepedencia.",
        pasos: [
          { palabra: "vestirse", id: 2781 },
          { palabra: "guardar dinero en mochila", id: 4630 },
          { palabra: "tomar mochila", id: 38265 },
          { palabra: "cerrar la casa", id: 37200 },
		      { palabra: "ir a la tienda", id: 4882 },
		      { palabra: "buscar el producto", id: 32156 },
          { palabra: "tomar el producto", id: 39414 },
          { palabra: "hacer fila en caja" ,id: 7102 },
		      { palabra: "pagar", id: 9014 },
          { palabra: "guardar producto" ,id: 23849 },
          { palabra: "volver a casa", id: 32214 }
        ]
      } ,     
        supermercado: {
        explicacion: "Secuencia visual de apoyo para ir al supermercado. Y formentar la indepedencia.",
        pasos: [
          { palabra: "vestirse", id: 2781 },          
          { palabra: "hacer una lista de mercadería", id: 7144 },
          { palabra: "guardar dinero y lista en mochila", id: 4630 },
          { palabra: "tomar mochila", id: 38265 },
          { palabra: "cerrar la casa", id: 37200 },
		      { palabra: "ir al supermercado", id: 3389 },
          { palabra: "buscar un carrito", id: 5948 },
          { palabra: "colocar mercadería en el carrito", id: 28665 },
          { palabra: "hacer fila en caja" ,id: 7102 },
		      { palabra: "pagar", id: 9014 },
          { palabra: "guardar mercadería" ,id: 23849 },
          { palabra: "volver a casa", id: 32214 }
        ]
      } , 
        restaurant: {
        explicacion: "Secuencia visual de apoyo para ir a un restaurant. Y formentar la indepedencia.",
        pasos: [
          { palabra: "vestirse", id: 2781 },
          { palabra: "guardar dinero en mochila", id: 4630 },
          { palabra: "tomar mochila", id: 38265 },
          { palabra: "cerrar la casa", id: 37200 },
		      { palabra: "ir al restaurant", id: 35391 },
		      { palabra: "sentarse en una mesa", id: 31041 },
          { palabra: "ver el menu", id: 32514 },
          { palabra: "pedir la comida" ,id: 3345 },
          { palabra: "esperar que esté lista" ,id: 38944 },
          { palabra: "comer", id: 2349 },
          { palabra: "pedir la cuenta", id: 38971 },
          { palabra: "pagar", id: 9014 },
          { palabra: "volver a casa", id: 32214 }
        ]
      } ,     
        cine: {
        explicacion: "Secuencia visual de apoyo para ir al cine. Y formentar la indepedencia.",
        pasos: [
          { palabra: "buscar en internet el cine", id: 2781 },
          { palabra: "elegir la película", id: 2781 },
          { palabra: "comprar las entradas", id: 2781 },
          { palabra: "vestirse", id: 2781 },
          { palabra: "guardar entradas y dinero en mochila", id: 4630 },
          { palabra: "tomar mochila", id: 38265 },
          { palabra: "cerrar la casa", id: 37200 },
		      { palabra: "ir al cine", id: 4882 },
		      { palabra: "comprar golosinas", id: 32156 },
          { palabra: "ir a la sala", id: 39414 },
          { palabra: "elegir asiento" ,id: 7102 },
		      { palabra: "sentarse", id: 9014 },
          { palabra: "silenciar celular" ,id: 23849 },
          { palabra: "esperar que comience la película" ,id: 23849 },
          { palabra: "hacer silencio" ,id: 23849 },
          { palabra: "ver pelicula" ,id: 23849 },
          { palabra: "volver a casa", id: 32214 }
        ]
      }  
    };

    let pasosActuales = [];
    let indiceActivo = 0;

   // Referencias directas al DOM
    const selector = document.getElementById('selector-historia');
    const txtExplicacion = document.getElementById('explicacion-texto');
    const contenedorFlujo = document.getElementById('contenedor-flujo');
    const controlesHistoria = document.getElementById('controles-historia');
    const btnAnterior = document.getElementById('btn-anterior');
    const btnSiguiente = document.getElementById('btn-siguiente');
    const contadorPasos = document.getElementById('contador-pasos');

    // 1. Función gatillada por tu "onchange" del select
    function cargarHistoriaAutomatica() {
      const seleccion = selector.value;
      if (seleccion && baseHistorias[seleccion]) {
        pasosActuales = baseHistorias[seleccion].pasos;
        txtExplicacion.value = baseHistorias[seleccion].explicacion;
        indiceActivo = 0; 
        mostrarPasoSeleccionado();
      } else {
        reiniciarPantalla();
      }
    }

    // 2. Función encargada de renderizar la tarjeta y alternar las clases CSS de ocultado
        // 2. RECONSTRUYE LAS TARJETAS APLICANDO LAS NUEVAS CLASES CSS DE AUDIO Y SECUENCIA
      // 2. RECONSTRUYE LAS TARJETAS RECREANDO UN SOLO ELEMENTO ACTIVO A LA VEZ
    function mostrarPasoSeleccionado() {
      if (pasosActuales.length === 0) {
        contenedorFlujo.innerHTML = '<p class="placeholder-flujo">Elige una rutina en el menú de arriba para generar la secuencia visual...</p>';
        controlesHistoria.style.display = 'none';
        return;
      }

      // Mostrar la barra de navegación
      controlesHistoria.style.display = 'flex';

      // Generar TODAS las tarjetas de la historia
      let htmlTarjetas = '';
      pasosActuales.forEach((paso, index) => {
      
      // Armamos la ruta uniendo los textos de forma clásica con el signo + para asegurar compatibilidad
       const urlImagen = "https://static.arasaac.org/pictograms/" + paso.id + "/" + paso.id + "_500.png";
       const textoLimpio = paso.palabra || "";
       const numeroPaso = indiceActivo + 1;
        // Solo la tarjeta activa se muestra en pantalla; las demás llevan 'ocultar-en-pantalla'
        const claseOcultar = (index === indiceActivo) ? '' : 'ocultar-en-pantalla';

        htmlTarjetas += `
        <div class="paso-historia ${claseOcultar}" style="position: relative;">
          
          <!-- Círculo del Número de Secuencia -->
          <div class="numero-secuencia">${numeroPaso}</div>

          <!-- Botón del Altavoz -->
          <button class="btn-audio-pictograma" 
                  onclick="reproducirAudio('${textoLimpio}')" 
                  data-html2canvas-ignore="true">
            🔊
          </button>

          <!-- Imagen Clickable de ARASAAC -->
          <img src="${urlImagen}" 
               alt="${textoLimpio}" 
               referrerpolicy="no-referrer" 
               onclick="reproducirAudio('${textoLimpio}')">
               
          <p>${textoLimpio}</p>
        </div>
      `;
});

      // Inyectar la secuencia completa en el contenedor
      contenedorFlujo.innerHTML = htmlTarjetas;

      // Actualizar contador y botones
      const pasoActualNum = indiceActivo + 1;
      contadorPasos.textContent = "Paso " + pasoActualNum + " de " + pasosActuales.length;
      btnAnterior.disabled = (indiceActivo === 0);
      btnSiguiente.disabled = (indiceActivo === pasosActuales.length - 1);
    }


    // FUNCIÓN DE REPRODUCCIÓN DE VOZ DIGITAL NATIVA
    function reproducirAudio(texto) {
      if (!texto) return;
      
      // Cancela lecturas previas inmediatamente
      window.speechSynthesis.cancel();
      
      const mensaje = new SpeechSynthesisUtterance(texto);
      mensaje.lang = 'es-ES'; // Configurado en español de España (o es-419 según el dispositivo)
      mensaje.pitch = 1;      // Tono de voz amigable
      mensaje.rate = 0.75;    // Velocidad un poco pausada para facilitar la asimilación cognitiva
      
      window.speechSynthesis.speak(mensaje);
    }


	    // 3. Función global requerida por tus disparadores "onclick" de los botones Anterior/Siguiente
     function cambiarPaso(direccion) {
      const nuevaPosicion = indiceActivo + direccion;
      if (nuevaPosicion >= 0 && nuevaPosicion < pasosActuales.length) {
        indiceActivo = nuevaPosicion;
        mostrarPasoSeleccionado();
      }
    }

  // 4. Función de reinicio vinculada al botón "Limpiar Todo"
function reiniciarPantalla() {
selector.value = "";
txtExplicacion.value = "";
pasosActuales = [];
indiceActivo = 0;
mostrarPasoSeleccionado();
}

// Función de control de la impresora nativa
  function imprimirRutina() {
  if (pasosActuales.length === 0) {
    alert("Primero selecciona una historia social para imprimir.");
    return;
  }

  const esInstagram = /Instagram/i.test(navigator.userAgent || "");

  if (esInstagram) {
    alert(
      "💛 Instagram no permite imprimir directamente.\n\n" +
      "Para guardar o imprimir tu Historia Social:\n" +
      "1. Toca los 3 puntos (•••) en la esquina superior derecha.\n" +
      "2. Selecciona 'Abrir en el navegador' (Chrome o Safari).\n" +
      "3. Toca 'Guardar/Imprimir' nuevamente."
    );
    return;
  }

  const tituloHistoria = selector.options[selector.selectedIndex].text;
  const explicacion = txtExplicacion.value;

  const urlLogo = new URL('logo_pie.jpg', window.location.href).href;
  const urlCss = new URL('impresion.css', window.location.href).href;
  // 1. Eliminar iframe anterior si existe
  const iframeViejo = document.getElementById('iframe-impresion');
  if (iframeViejo) iframeViejo.remove();

  // 2. Crear un iframe invisible en la misma página (evita bloqueos de pop-ups)
  const iframe = document.createElement('iframe');
  iframe.id = 'iframe-impresion';
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  // 3. Construir todas las tarjetas de la secuencia
  const tarjetasHTML = pasosActuales.map((paso, index) => `
    <div class="tarjeta">
      <div class="numero">${index + 1}</div>  
      <img src="https://static.arasaac.org/pictograms/${paso.id}/${paso.id}_500.png" alt="${paso.palabra}">
      <p>${paso.palabra}</p>
    </div>
  `).join('');

  // 4. Escribir el documento limpio dentro del iframe
  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>${tituloHistoria}</title>
      <link rel="stylesheet" href="${urlCss}">     
    </head>
    <body>
      <table class="tabla-impresion">
        <thead>
          <tr>
            <td>
              <div class="cabecera-impresion">
                <div class="celda-logo">
                  <img src="${urlLogo}" alt="Logo" class="logo-impresion" onerror="this.parentElement.style.display='none'">
                </div>
                <div class="celda-texto">
                  <h2>${tituloHistoria}</h2>
                  <p class="explicacion">${explicacion}</p>
                </div>
              </div>
            </td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div class="contenedor-tarjetas">${tarjetasHTML}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </body>
    </html>
  `);

  
  doc.close();

  // 5. Esperar a que carguen todas las imágenes antes de lanzar la impresión
  const imagenes = doc.querySelectorAll('img');
  let cargadas = 0;

  function lanzarImpresion() {
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
  }

  if (imagenes.length === 0) {
    lanzarImpresion();
  } else {
    imagenes.forEach(img => {
      if (img.complete) {
        cargadas++;
        if (cargadas === imagenes.length) lanzarImpresion();
      } else {
        img.onload = img.onerror = () => {
          cargadas++;
          if (cargadas === imagenes.length) lanzarImpresion();
        };
      }
    });
  }
}

// Guardamos todas las opciones originales al cargar la página
let opcionesOriginales = [];

document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('selector-historia');
  if (select) {
    opcionesOriginales = Array.from(select.querySelectorAll('option'));
  }
});

function filtrarRutinas(categoria, botonActivo) {
  // 1. Actualizar apariencia visual de los botones de filtro
  document.querySelectorAll('.btn-filtro').forEach(btn => btn.classList.remove('activo'));
  botonActivo.classList.add('activo');

  // 2. Reconstruir el <select> solo con las opciones de la categoría elegida
  const select = document.getElementById('selector-historia');
  if (!select || opcionesOriginales.length === 0) return;

  select.innerHTML = '';

  opcionesOriginales.forEach(opcion => {
    const catOpcion = opcion.getAttribute('data-categoria');
    if (catOpcion === 'todas' || categoria === 'todas' || catOpcion === categoria) {
      select.appendChild(opcion.cloneNode(true));
    }
  });

  // 3. Dejar seleccionado el texto inicial "-- Selecciona una opción --"
  select.selectedIndex = 0;
  select.dispatchEvent(new Event('change'));
}