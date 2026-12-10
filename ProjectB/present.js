let img1, img2;
let x1 = 0;
let y1 = 0;
let x2 = 0;
let y2 = 0;
// let easing = 0.05;
let repeatitions = 10;
const compactScene = matchMedia("(max-width: 767px), (max-height: 500px) and (pointer: coarse)");

let scrollSpeedX1;
let scrollSpeedY1;
let scrollSpeed1 = 7;

let scrollSpeedX2;
let scrollSpeedY2;
let scrollSpeed2 = 4;

// let img1Height, img2Height;
// let windowHeight;

function preload() {
  img1 = loadImage("FrontPre.png");
  img2 = loadImage("BackPre2.png");
  // img2 = loadImage('presentFrontImg2.png');
}

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("wholeScreen");
  // img1Height = img1.height;
  // img2Height = img2.height;
  // windowHeight = window.innerHeight;
}

function windowResized() {
  if (compactScene.matches) resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  background(255);

  const touch = compactScene.matches ? touches[0] : null;
  const pointerX = touch?.x ?? mouseX;
  const pointerY = touch?.y ?? mouseY;
  const scale = compactScene.matches ? max(width, height) / 2000 : 1;
  const tileWidth1 = img1.width * scale;
  const tileHeight1 = img1.height * scale;
  const tileWidth2 = img2.width * scale;
  const tileHeight2 = img2.height * scale;

  scrollSpeedX2 = map(pointerX, 0, width, scrollSpeed2, -scrollSpeed2);
  scrollSpeedY2 = map(pointerY, 0, height, scrollSpeed2, -scrollSpeed2);
  x2 -= scrollSpeedX2;
  y2 -= scrollSpeedY2;
  if (x2 < -tileWidth2*(repeatitions-1)) {
    x2 = -tileWidth2*(repeatitions-1);
    scrollSpeedX2=0;
  }else if( x2 >0){
    x2 = 0;
    scrollSpeedX2=0;
  }
  
  if (y2 < -tileHeight2*(repeatitions-1)) {
    y2 = -tileHeight2*(repeatitions-1);
    scrollSpeedY2=0;
  }else if( y2 > 0){
    y2 = 0;
    scrollSpeedY2=0;
  }
  push();
  translate(x2, y2);
  for (let i = 0; i < repeatitions; i++) {
    for (let j = 0; j < repeatitions; j++) {
      image(img2, i * tileWidth2, j * tileHeight2, tileWidth2, tileHeight2);
    }
  }
  pop();
  scrollSpeedX1 = map(pointerX, 0, width, scrollSpeed1, -scrollSpeed1);
  scrollSpeedY1 = map(pointerY, 0, height, scrollSpeed1, -scrollSpeed1);
  x1 -= scrollSpeedX1;
  y1 -= scrollSpeedY1;
  if (x1 < -tileWidth1*(repeatitions-1)) {
    x1 = -tileWidth1*(repeatitions-1);
    scrollSpeedX1=0;
  }else if( x1 >0){
    x1 = 0;
    scrollSpeedX1=0;
  }
  
  if (y1 < -tileHeight1*(repeatitions-1)) {
    y1 = -tileHeight1*(repeatitions-1);
    scrollSpeedY1=0;
  }else if( y1 > 0){
    y1 = 0;
    scrollSpeedY1=0;
  }
  push();
  translate(x1, y1);
  for (let i = 0; i < repeatitions; i++) {
    for (let j = 0; j < repeatitions; j++) {
      image(img1, i * tileWidth1, j * tileHeight1, tileWidth1, tileHeight1);
    }
  }
  pop();


}

  