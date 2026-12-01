// Base de datos de recetas
const recetas = [
    {
        id: 1,
        titulo: "Panqueques de Avena y Plátano",
        categoria: "desayuno",
        tiempo: "15 mins | Fácil",
        // Puedes reemplazar estas URLs por imágenes de tu carpeta img/, ej: "img/panqueques.jpg"
        imagen: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
        ingredientes: [
            "1 plátano maduro",
            "1 taza de avena en hojuelas",
            "2 huevos",
            "1/2 taza de leche",
            "1 cdta de polvo de hornear y canela"
        ],
        pasos: [
            "Licúa todos los ingredientes hasta obtener una mezcla homogénea.",
            "Calienta una sartén antiadherente a fuego medio con unas gotas de aceite.",
            "Vierte un poco de mezcla y cocina 2 minutos hasta que salgan burbujas.",
            "Voltea con cuidado y cocina 1 minuto más. Sirve con miel o fruta."
        ]
    },
    {
        id: 2,
        titulo: "Lomo Saltado Clásico",
        categoria: "almuerzo",
        tiempo: "30 mins | Intermedio",
        imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
        ingredientes: [
            "400g de lomo fino en tiras",
            "1 cebolla roja en gajos gruesos",
            "2 tomates en gajos",
            "3 cdas de sillao (salsa de soya) y 1 de vinagre",
            "Papas fritas y arroz blanco para acompañar"
        ],
        pasos: [
            "Salpimienta la carne y séllala en una sartén muy caliente con aceite por 2 minutos.",
            "Agrega la cebolla y saltea por 1 minuto manteniendo el fuego alto.",
            "Incorpora el tomate, el sillao y el vinagre. Saltea 30 segundos más.",
            "Sirve inmediatamente acompañado de papas fritas y arroz graneado."
        ]
    },
    {
        id: 3,
        titulo: "Carlota de Limón Fría",
        categoria: "postre",
        tiempo: "20 mins + refrigeración | Fácil",
        imagen: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=80",
        ingredientes: [
            "1 lata de leche condensada",
            "1 lata de leche evaporada",
            "Jugo de 5 limones",
            "2 paquetes de galletas de vainilla"
        ],
        pasos: [
            "Licúa ambas leches y agrega poco a poco el jugo de limón hasta que espese.",
            "En un molde, coloca una capa de galletas y cúbrela con la crema de limón.",
            "Repite las capas hasta terminar con crema arriba.",
            "Refrigera por al menos 3 horas antes de servir."
        ]
    }
];

const contenedorRecetas = document.getElementById("lista-recetas");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

// Renderizar tarjetas
function mostrarRecetas(lista) {
    contenedorRecetas.innerHTML = "";
    lista.forEach(receta => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta");
        tarjeta.innerHTML = `
            <img src="${receta.imagen}" alt="${receta.titulo}" class="tarjeta-img">
            <div class="tarjeta-info">
                <span class="etiqueta">${receta.categoria}</span>
                <h3>${receta.titulo}</h3>
                <p>⏱️ ${receta.tiempo}</p>
            </div>
            <button class="btn-ver" onclick="abrirGuia(${receta.id})">Ver Guía Paso a Paso</button>
        `;
        contenedorRecetas.appendChild(tarjeta);
    });
}

// Filtrar por categoría
botonesFiltro.forEach(boton => {
    boton.addEventListener("click", () => {
        document.querySelector(".btn-filtro.activo").classList.remove("activo");
        boton.classList.add("activo");
        
        const cat = boton.dataset.categoria;
        if (cat === "todas") {
            mostrarRecetas(recetas);
        } else {
            const filtradas = recetas.filter(r => r.categoria === cat);
            mostrarRecetas(filtradas);
        }
    });
});

// Buscar por texto
buscador.addEventListener("input", (e) => {
    const texto = e.target.value.toLowerCase();
    const filtradas = recetas.filter(r => r.titulo.toLowerCase().includes(texto));
    mostrarRecetas(filtradas);
});

// Modal y Guía paso a paso
const modal = document.getElementById("modal-receta");
const cerrarModal = document.getElementById("cerrar-modal");

function abrirGuia(id) {
    const receta = recetas.find(r => r.id === id);
    document.getElementById("modal-titulo").textContent = receta.titulo;
    document.getElementById("modal-tiempo").textContent = `Categoría: ${receta.categoria.toUpperCase()} | ${receta.tiempo}`;
    
    const listaIng = document.getElementById("modal-ingredientes");
    listaIng.innerHTML = receta.ingredientes.map(ing => `<li>${ing}</li>`).join("");

    const listaPasos = document.getElementById("modal-pasos");
    listaPasos.innerHTML = receta.pasos.map(paso => `<li>${paso}</li>`).join("");

    modal.classList.remove("oculto");
}

cerrarModal.addEventListener("click", () => {
    modal.classList.add("oculto");
    detenerTimer();
});

// Lógica del temporizador
let intervaloTimer;
function iniciarTimer(minutos) {
    detenerTimer();
    let segundosTotales = minutos * 60;
    actualizarDisplay(segundosTotales);

    intervaloTimer = setInterval(() => {
        segundosTotales--;
        actualizarDisplay(segundosTotales);
        if (segundosTotales <= 0) {
            detenerTimer();
            alert("¡Tiempo terminado! Revisa tu preparación.");
        }
    }, 1000);
}

function detenerTimer() {
    clearInterval(intervaloTimer);
}

function actualizarDisplay(segundos) {
    const min = Math.floor(segundos / 60).toString().padStart(2, "0");
    const seg = (segundos % 60).toString().padStart(2, "0");
    document.getElementById("display-timer").textContent = `${min}:${seg}`;
}

// Carga inicial
mostrarRecetas(recetas);