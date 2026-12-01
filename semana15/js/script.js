const recetas = [
  {
    id: 1,
    titulo: "Lomo Saltado Clásico",
    categoria: "Almuerzos",
    tiempo: 25,
    resumen: "Salteado jugoso de carne, cebolla y tomate acompañado de papas doradas y arroz.",
    ingredientes: [
      "500 g de lomo fino o res en tiras",
      "1 cebolla morada en gajos gruesos",
      "2 tomates sin pepas en gajos",
      "2 cucharadas de sillao y 1 de vinagre tinto",
      "Papas fritas y arroz blanco cocido al gusto"
    ],
    pasos: [
      "Sazona la carne con sal y pimienta y séllala a fuego alto en una sartén caliente.",
      "Añade la cebolla y el tomate por un minuto para que conserven su textura.",
      "Agrega el sillao, el vinagre y un chorrito de caldo o agua; mezcla rápidamente.",
      "Sirve de inmediato junto con las papas fritas y el arroz."
    ]
  },
  {
    id: 2,
    titulo: "Panqueques Esponjosos",
    categoria: "Desayunos",
    tiempo: 15,
    resumen: "Suaves y dorados, ideales para acompañar con fruta fresca o miel.",
    ingredientes: [
      "1 taza de harina sin preparar",
      "1 cucharadita de polvo de hornear",
      "1 huevo y 3/4 de taza de leche",
      "1 cucharada de azúcar y 1 de mantequilla derretida"
    ],
    pasos: [
      "Mezcla la harina, el polvo de hornear y el azúcar en un tazón.",
      "Incorpora el huevo, la leche y la mantequilla hasta lograr una masa homogénea.",
      "Vierte porciones en una sartén antiadherente a fuego medio y voltea cuando salgan burbujas."
    ]
  },
  {
    id: 3,
    titulo: "Arroz Chaufa Rápido",
    categoria: "Almuerzos",
    tiempo: 20,
    resumen: "Arroz salteado al wok con huevo, pollo o jamón y cebolla china.",
    ingredientes: [
      "3 tazas de arroz cocido frío",
      "2 huevos batidos",
      "150 g de pollo en cubos o jamón picado",
      "2 cucharadas de sillao, aceite y cebolla china picada"
    ],
    pasos: [
      "Prepara un revuelto suave con los huevos, retíralo y reserva.",
      "Saltea el pollo o jamón, agrega el arroz frío y mezcla bien a fuego medio-alto.",
      "Incorpora el huevo, el sillao y la cebolla china justo antes de servir."
    ]
  },
  {
    id: 4,
    titulo: "Mazamorra o Postre de Manzana",
    categoria: "Postres",
    tiempo: 20,
    resumen: "Postre casero tibio con aroma a canela y textura cremosa.",
    ingredientes: [
      "3 manzanas peladas y picadas en cubos",
      "2 tazas de agua, 1 rama de canela y clavo de olor",
      "3 cucharadas de azúcar (al gusto)",
      "2 cucharadas de maicena disueltas en un poco de agua fría"
    ],
    pasos: [
      "Hierve las manzanas con el agua, la canela, el clavo y el azúcar hasta que suavicen.",
      "Baja el fuego y añade la maicena disuelta removiendo constantemente.",
      "Cocina unos minutos hasta que espese y sírvela tibia o fría."
    ]
  }
];

const gridRecetas = document.getElementById("grid-recetas");
const buscador = document.getElementById("buscador");
const filtros = document.getElementById("filtros");
const contadorRecetas = document.getElementById("contador-recetas");

const detalleCategoria = document.getElementById("detalle-categoria");
const detalleTitulo = document.getElementById("detalle-titulo");
const detalleTiempo = document.getElementById("detalle-tiempo");
const listaIngredientes = document.getElementById("lista-ingredientes");
const listaPasos = document.getElementById("lista-pasos");

const pantallaTiempo = document.getElementById("pantalla-tiempo");
const estadoTiempo = document.getElementById("estado-tiempo");
const btnDetener = document.getElementById("btn-detener");

let categoriaActual = "Todas";
let recetaSeleccionadaId = recetas[0].id;
let intervaloTimer = null;
let segundosRestantes = 0;

function renderizarRecetas() {
  const texto = buscador.value.trim().toLowerCase();
  const filtradas = recetas.filter((receta) => {
    const coincideCategoria =
      categoriaActual === "Todas" || receta.categoria === categoriaActual;
    const coincideTexto =
      receta.titulo.toLowerCase().includes(texto) ||
      receta.resumen.toLowerCase().includes(texto) ||
      receta.ingredientes.some((ing) => ing.toLowerCase().includes(texto));
    return coincideCategoria && coincideTexto;
  });

  contadorRecetas.textContent = `${filtradas.length} receta(s)`;
  gridRecetas.innerHTML = "";

  if (filtradas.length === 0) {
    gridRecetas.innerHTML = `<div class="vacio">No se encontraron recetas con ese filtro.</div>`;
    return;
  }

  filtradas.forEach((receta) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = `tarjeta-receta ${
      receta.id === recetaSeleccionadaId ? "seleccionada" : ""
    }`;
    boton.innerHTML = `
      <span class="badge">${receta.categoria}</span>
      <h3>${receta.titulo}</h3>
      <p>${receta.resumen}</p>
      <span class="duracion">⏱️ ${receta.tiempo} min</span>
    `;
    boton.addEventListener("click", () => {
      recetaSeleccionadaId = receta.id;
      renderizarRecetas();
      mostrarDetalle(receta);
    });
    gridRecetas.appendChild(boton);
  });
}

function mostrarDetalle(receta) {
  detalleCategoria.textContent = receta.categoria;
  detalleTitulo.textContent = receta.titulo;
  detalleTiempo.textContent = `⏱️ Tiempo estimado: ${receta.tiempo} min`;

  listaIngredientes.innerHTML = receta.ingredientes
    .map((item) => `<li>${item}</li>`)
    .join("");

  listaPasos.innerHTML = receta.pasos
    .map((paso) => `<li>${paso}</li>`)
    .join("");
}

function actualizarPantallaTimer() {
  const minutos = String(Math.floor(segundosRestantes / 60)).padStart(2, "0");
  const segundos = String(segundosRestantes % 60).padStart(2, "0");
  pantallaTiempo.textContent = `${minutos}:${segundos}`;
}

function iniciarTemporizador(minutos) {
  clearInterval(intervaloTimer);
  segundosRestantes = minutos * 60;
  actualizarPantallaTimer();
  estadoTiempo.textContent = `Temporizador activo (${minutos} min)...`;

  intervaloTimer = setInterval(() => {
    segundosRestantes -= 1;
    actualizarPantallaTimer();

    if (segundosRestantes <= 0) {
      clearInterval(intervaloTimer);
      segundosRestantes = 0;
      actualizarPantallaTimer();
      estadoTiempo.textContent = "¡Tiempo completado! Revisa tu preparación.";
    }
  }, 1000);
}

buscador.addEventListener("input", renderizarRecetas);

filtros.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".btn-filtro");
  if (!boton) return;

  categoriaActual = boton.dataset.categoria;
  document
    .querySelectorAll(".btn-filtro")
    .forEach((b) => b.classList.remove("activo"));
  boton.classList.add("activo");
  renderizarRecetas();
});

document.querySelectorAll(".btn-tiempo").forEach((boton) => {
  boton.addEventListener("click", () => {
    iniciarTemporizador(Number(boton.dataset.minutos));
  });
});

btnDetener.addEventListener("click", () => {
  clearInterval(intervaloTimer);
  segundosRestantes = 0;
  actualizarPantallaTimer();
  estadoTiempo.textContent = "Temporizador detenido";
});

renderizarRecetas();
mostrarDetalle(recetas[0]);
actualizarPantallaTimer();