const niveles = [
  {
    titulo: "Nivel 1: Fundamentos",
    preguntas: [
      { texto: "¿Cuál es la función principal de un recurso didáctico?",
        opciones: ["Transmitir información", "Facilitar el aprendizaje", "Sustituir al docente", "Decorar la clase"],
        correcta: 1 },
      { texto: "Los recursos didácticos buscan principalmente...",
        opciones: ["Motivar y apoyar el aprendizaje", "Reemplazar al profesor", "Ser adornos", "Confundir al estudiante"],
        correcta: 0 }
    ]
  },
  {
    titulo: "Nivel 2: Evolución Tecnológica",
    preguntas: [
      { texto: "¿Qué recurso apareció primero en la historia?",
        opciones: ["Computadora", "Pizarra", "Internet", "Retroproyector"],
        correcta: 1 },
      { texto: "¿Cuál revolucionó la educación con acceso global?",
        opciones: ["Retroproyector", "Internet", "Pizarra", "Realidad Aumentada"],
        correcta: 1 }
    ]
  },
  {
    titulo: "Nivel 3: Tradicional vs Tecnológico",
    preguntas: [
      { texto: "Un recurso tradicional es...",
        opciones: ["Libro", "Internet", "Realidad Aumentada", "Computadora"],
        correcta: 0 },
      { texto: "Un recurso tecnológico es...",
        opciones: ["Pizarra", "Cartel", "Computadora", "Cuaderno"],
        correcta: 2 }
    ]
  },
  {
    titulo: "Nivel 4: Aplicaciones prácticas",
    preguntas: [
      { texto: "Si no hay internet en clase, ¿qué recurso usarías?",
        opciones: ["Libro", "Computadora", "Realidad Aumentada", "Video en línea"],
        correcta: 0 },
      { texto: "Para mostrar imágenes grandes, ¿qué recurso usarías?",
        opciones: ["Retroproyector", "Libro", "Cuaderno", "Pizarra"],
        correcta: 0 }
    ]
  },
  {
    titulo: "Nivel 5: Ventajas y desventajas",
    preguntas: [
      { texto: "Ventaja de los recursos tecnológicos:",
        opciones: ["Acceso global", "Son pesados", "No requieren electricidad", "Son limitados"],
        correcta: 0 },
      { texto: "Desventaja de los recursos tecnológicos:",
        opciones: ["Acceso global", "Dependencia de electricidad", "Motivan al estudiante", "Son interactivos"],
        correcta: 1 }
    ]
  },
  {
    titulo: "Nivel 6: Escenarios reales",
    preguntas: [
      { texto: "En una comunidad rural sin internet, ¿qué recurso es más útil?",
        opciones: ["Libro", "Internet", "Computadora", "Realidad Aumentada"],
        correcta: 0 },
      { texto: "En una clase virtual, ¿qué recurso es más importante?",
        opciones: ["Pizarra", "Internet", "Cartel", "Libro"],
        correcta: 1 }
    ]
  }
];

let nivelActual = 0;
let preguntaActual = 0;

function mostrarPregunta() {
  if (nivelActual < niveles.length) {
    const nivel = niveles[nivelActual];
    document.getElementById("nivel").innerText = nivel.titulo;
    const p = nivel.preguntas[preguntaActual];
    document.getElementById("pregunta").innerText = p.texto;
    const opcionesDiv = document.getElementById("opciones");
    opcionesDiv.innerHTML = "";
    p.opciones.forEach((opcion, i) => {
      const btn = document.createElement("button");
      btn.innerText = opcion;
      btn.onclick = () => respuesta(i);
      opcionesDiv.appendChild(btn);
    });
  } else {
    document.getElementById("juego").style.display = "none";
    document.getElementById("sopa").style.display = "block";
    dibujarSopa();
  }
}

function respuesta(i) {
  const p = niveles[nivelActual].preguntas[preguntaActual];
  if (i === p.correcta) {
    document.getElementById("resultado").innerText = "✅ Correcto";
  } else {
    document.getElementById("resultado").innerText = "❌ Incorrecto";
  }
}

function siguientePregunta() {
  const nivel = niveles[nivelActual];
  if (preguntaActual < nivel.preguntas.length - 1) {
    preguntaActual++;
  } else {
    nivelActual++;
    preguntaActual = 0;
  }
  mostrarPregunta();
}

// --- Sopa de letras en desorden ---
const palabrasSopa = ["FUNDAMENTOS", "DIDACTICO", "TECNOLOGIA", "INTERNET"];
const filas = 15;
const columnas = 15;
let grid = Array.from({length: filas}, () => Array(columnas).fill(""));

function colocarPalabra(palabra) {
  let fila = Math.floor(Math.random() * filas);
  let col = Math.floor(Math.random() * (columnas - palabra.length));
  for (let i = 0; i < palabra.length; i++) {
    grid[fila][col + i] = palabra[i];
  }
}

palabrasSopa.forEach(p => colocarPalabra(p));

const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
for (let r = 0; r < filas; r++) {
  for (let c = 0; c < columnas; c++) {
    if (grid[r][c] === "") {
      grid[r][c] = letras[Math.floor(Math.random() * letras.length)];
    }
  }
}

function dibujarSopa() {
  const canvas = document.getElementById("sopaCanvas");
  const ctx = canvas.getContext("2d");
  ctx.font = "16px Arial";
  for (let r = 0; r < filas; r++) {
    for (let c = 0; c < columnas; c++) {
      ctx.fillText(grid[r][c], c * 20 + 10, r * 20 + 20);
    }
  }
}

mostrarPregunta();
