const startBtn = document.getElementById("startBtn");
const ramo = document.getElementById("ramo");
const sobre = document.getElementById("sobre");
const mensaje = document.getElementById("mensaje");
const musica = document.getElementById("musica");

// Flores y carros
const imagenes = [
  "imagenes/F.Rosa.png",
  "imagenes/C.Rojo.png",
  "imagenes/F.Azul.png",
  "imagenes/C.Verde.png",
  "imagenes/F.Blanca.png",
  "imagenes/C.Amarillo.png",
  "imagenes/F.Roja.png",
];

startBtn.addEventListener("click", () => {
  startBtn.style.display = "none";
  musica.play();

  let i = 0;
  const intervalo = setInterval(() => {
    if (i >= imagenes.length) {
      clearInterval(intervalo);
      sobre.style.display = "block";
      return;
    }

    const img = document.createElement("img");
    img.src = imagenes[i];
    img.classList.add(i % 2 === 0 ? "flor" : "carro");
    ramo.appendChild(img);

    setTimeout(() => img.classList.add("visible"), 100);

    i++;
  }, 800);
});

// Mostrar el mensaje al tocar el sobre
sobre.addEventListener("click", () => {
  mensaje.style.display = "block";
  // Opcional: detener animación del sobre cuando ya se abre
  sobre.style.animation = "none";
});