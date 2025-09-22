// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Querer es condenarse sin saber", time: 8 },
  { text: "Arriesgarlo todo", time: 14 },
  { text: "Algo que no puedes pretender...", time: 15 },
  { text: "Es entregarlo todo sin temer", time: 22 },
  { text: "Puede ser tan peligroso", time: 26 },
  { text: "Algo que te puede enloquecer", time: 30 },
  { text: "Querer es no poderse contener...", time: 34 },
  { text: "Cerrar los ojos y correr...", time: 38 },
  { text: "Hasta que no quede nada", time: 42 },
  { text: "Querer parece fácil ya lo sé", time: 48 },
  { text: "Es como tú lo quieras ver...", time: 52 },
  { text: "Lo que sientes de verdad...", time: 56 },  
  { text: "Querer es tambalearse y caer", time: 63 },
  { text: "No sentirme solo", time: 69 },
  { text: "Saber que en alguien tienes que creer", time: 71 },
  { text: "Y todo esto es cuestión de fé...", time: 77 },
  { text: "Es como un deseo", time: 81 },
  { text: "A veces imposible de tener", time: 83 },
  { text: "Querer es no poderse contener...", time: 90 },
  { text: "Cerrar los ojos y correr..", time: 95 }, 
  { text: "Hasta que no quede nada", time: 97 },
  { text: "El juego más difícil de aprender", time: 120 },
  { text: "Donde no existen reglas", time: 125 },
  { text: "Ir perdiendo la cabeza eso es", time: 128 },
  { text: "Querer es no poderse contener...", time: 134 },
  { text: "Cerrar los ojos y correr", time: 136 },
  { text: "Hasta que no quede nada...", time: 140 },
  { text: "Querer parece fácil ya lo sé...", time: 144 },
  { text: "Es como tú lo quieras ver...", time: 147 },
  { text: "Lo que sientes de verdad...", time: 155 },
  { text: "Y sólo tú sabrás...", time: 158 },
  { text: "Querer es no poderse contener", time: 160 },
  { text: "Cerrar los ojos y correr", time: 167 },
  { text: "Hasta que no quede nada", time: 170 },
  { text: "Querer parece fácil ya lo sé...", time: 172 },
  { text: "Es como tú lo quieras ver...", time: 176 },
  { text: "Lo que sientes de verdad...", time: 180 },
  { text: "El juego más difícil de aprender", time: 192 },
  { text: "Donde no existen reglas", time: 197 },
  { text: "Ir perdiendo la cabeza eso es querer...", time: 200 },
  ];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);