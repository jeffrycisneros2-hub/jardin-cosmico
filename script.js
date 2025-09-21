const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const stars = [];
const flowers = [];
const text = "Hola sandia, se que no es lo adecuado pero solamente te queria decir feliz 21 de septiembre, se que soy la persona menos indicada que quieres saber de su existencia, pero solo venia de paso para saber como estabas, se que no es lo que esperabas pero quise hacerte este pequeño detallito para que recuerdes que cualquier cosa estoy para  ti, asi que nada, que tengas un bonito dia y que la pases bien te quiero </3";
let typed = "";
let textIndex = 0;
let textTimer = 0;
let flowerTimer = 0;
let flowerIndex = 0;

const cols = 8;
const rows = 5;
const spacing = 50;
const offsetX = canvas.width / 2 - (cols * spacing) / 2;
const offsetY = canvas.height / 2 - (rows * spacing) / 2;

// Crear estrellas
for (let i = 0; i < 100; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5,
    r: Math.random() * 2 + 1,
  });
}

// Crear flores invisibles
const allFlowers = [];
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    allFlowers.push({
      x: offsetX + col * spacing,
      y: offsetY + row * spacing,
      alpha: 0,
    });
  }
}

// Dibujar pétalos
function drawFlower(flower) {
  ctx.save();
  ctx.translate(flower.x, flower.y);
  ctx.globalAlpha = flower.alpha;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.ellipse(0, 0, 20, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = "yellow";
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fillStyle = "orange";
  ctx.fill();
  ctx.restore();
}

// Animación principal
function animate(timestamp) {
  ctx.fillStyle = "#2A005F";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Estrellas
  for (let star of stars) {
    star.x += star.dx;
    star.y += star.dy;
    if (star.x < 0 || star.x > canvas.width) star.dx *= -1;
    if (star.y < 0 || star.y > canvas.height) star.dy *= -1;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
  }

  // Texto tipo máquina de escribir
  textTimer += 16;
  if (textIndex < text.length && textTimer > 200) {
    typed += text[textIndex];
    textIndex++;
    textTimer = 0;
    document.getElementById("text").textContent = typed;
  }

  // Aparición lenta de flores
  flowerTimer += 16;
  if (flowerIndex < allFlowers.length && flowerTimer > 1300) {
    flowers.push(allFlowers[flowerIndex]);
    flowerIndex++;
    flowerTimer = 0;
  }

  // Dibujar flores
  for (let flower of flowers) {
    if (flower.alpha < 1) flower.alpha += 0.02;
    drawFlower(flower);
  }

  requestAnimationFrame(animate);
}

animate();
// Activar música con botón
document.getElementById("playMusic").addEventListener("click", () => {
  const music = document.getElementById("music");
  music.play();
  const button = document.getElementById("playMusic");
  button.style.opacity = "0";
  setTimeout(() => {
    button.style.display = "none";
  }, 500);
});