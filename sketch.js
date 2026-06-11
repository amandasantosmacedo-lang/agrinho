let clouds = [];
let plants = [];
let cows = [];
let sunAngle = 0;

function setup() {
  createCanvas(1000, 600);

  // Nuvens
  for (let i = 0; i < 5; i++) {
    clouds.push({
      x: random(width),
      y: random(50, 180),
      speed: random(0.3, 1)
    });
  }

  // Plantações
  for (let x = 80; x < width; x += 40) {
    plants.push({
      x: x,
      h: random(50, 90)
    });
  }

  // Vaquinhas
  for (let i = 0; i < 3; i++) {
    cows.push({
      x: random(width),
      y: random(380, 500),
      speed: random(1, 2)
    });
  }
}

function draw() {
  drawSky();
  drawSun();
  drawMountains();
  drawGround();
  drawClouds();
  drawFarm();
  drawPlantation();
  drawCows();
  drawWind();
  drawTitle();
}

// ==========================
// CÉU
// ==========================

function drawSky() {
  background(100, 200, 255);
}

// ==========================
// SOL GIRANDO
// ==========================

function drawSun() {

  push();

  translate(120, 100);

  fill(255, 220, 70);
  noStroke();

  circle(0, 0, 90);

  // raios girando
  rotate(sunAngle);

  for (let i = 0; i < 12; i++) {
    rotate(PI / 6);
    rect(45, -4, 25, 8, 5);
  }

  pop();

  sunAngle += 0.01;
}

// ==========================
// MONTANHAS
// ==========================

function drawMountains() {

  noStroke();

  fill(90, 170, 90);
  ellipse(250, 420, 500, 250);

  fill(70, 150, 70);
  ellipse(700, 430, 650, 300);
}

// ==========================
// CHÃO
// ==========================

function drawGround() {

  fill(60, 180, 70);
  rect(0, 400, width, 200);
}

// ==========================
// NUVENS
// ==========================

function drawClouds() {

  for (let c of clouds) {

    fill(255);
    noStroke();

    circle(c.x, c.y, 50);
    circle(c.x + 30, c.y, 60);
    circle(c.x + 60, c.y, 50);

    c.x += c.speed;

    if (c.x > width + 80) {
      c.x = -100;
    }
  }
}

// ==========================
// FAZENDA
// ==========================

function drawFarm() {

  // celeiro
  fill(220, 60, 60);
  rect(390, 250, 220, 170);

  // telhado
  fill(120, 30, 30);
  triangle(360, 250, 500, 150, 640, 250);

  // porta
  fill(90, 40, 20);
  rect(470, 320, 60, 100);

  // janelas
  fill(180, 230, 255);
  rect(420, 290, 45, 45);
  rect(535, 290, 45, 45);
}

// ==========================
// PLANTAÇÃO ANIMADA
// ==========================

function drawPlantation() {

  for (let p of plants) {

    let move = sin(frameCount * 0.05 + p.x) * 10;

    // caule
    stroke(40, 130, 40);
    strokeWeight(5);

    line(p.x, 500, p.x + move, 500 - p.h);

    // folhas
    noStroke();

    fill(50, 180, 50);

    ellipse(p.x + move - 10, 500 - p.h + 20, 25, 12);
    ellipse(p.x + move + 10, 500 - p.h + 35, 25, 12);

    // milho/fruto
    fill(255, 220, 70);

    ellipse(p.x + move, 500 - p.h, 20, 45);
  }
}

// ==========================
// VAQUINHAS
// ==========================

function drawCows() {

  for (let cow of cows) {

    push();

    translate(cow.x, cow.y);

    // corpo
    fill(255);
    stroke(0);

    rect(0, 0, 80, 40, 10);

    // manchas
    fill(0);

    ellipse(20, 20, 20);
    ellipse(55, 15, 25);

    // cabeça
    fill(255);

    rect(65, 5, 35, 28, 8);

    // pernas
    strokeWeight(4);

    line(10, 40, 10, 60);
    line(30, 40, 30, 60);
    line(55, 40, 55, 60);
    line(75, 40, 75, 60);

    pop();

    cow.x += cow.speed;

    if (cow.x > width + 120) {
      cow.x = -150;
    }
  }
}

// ==========================
// VENTO
// ==========================

function drawWind() {

  stroke(255, 255, 255, 120);
  strokeWeight(2);

  for (let i = 0; i < 12; i++) {

    let y = 80 + i * 35;
    let x = (frameCount * 4 + i * 80) % width;

    line(x, y, x + 40, y);
    line(x + 20, y - 5, x + 40, y);
    line(x + 20, y + 5, x + 40, y);
  }
}

// ==========================
// TÍTULO
// ==========================

function drawTitle() {

  fill(255);

  stroke(50, 120, 50);
  strokeWeight(5);

  textAlign(CENTER);
  textSize(36);

  text("🌽 FAZENDA FELIZ E SUSTENTÁVEL 🌽", width / 2, 60);
}