let pixelSize = 200;
let pixelArray = [];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("blocks-container");
  buildGrid();
}

function windowResized() {
  if (!matchMedia("(max-width: 767px), (max-height: 500px) and (pointer: coarse)").matches) return;
  resizeCanvas(windowWidth, windowHeight, true);
  buildGrid();
}

function buildGrid() {
  pixelArray = [];
  let columns = width / pixelSize;
  let rows = height / pixelSize;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < columns; j++) {
      let pixel = new Pixel(j * pixelSize, i * pixelSize);
      pixelArray.push(pixel);
    }
  }
}

function draw() {
  background(0);
  for (let i = 0; i < pixelArray.length; i++) {
    pixelArray[i].display();
    pixelArray[i].jitter();
  }
}

class Pixel {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  
  display() {
    stroke(255);
    if (this.x % 20 === 0 && this.y % 20 === 0) {
      fill(255);
    } else {
      fill(0);
    }
    rect(this.x, this.y, pixelSize, pixelSize);
  }
  
  jitter() {
    this.x += random(-1, 1);
    this.y += random(-1, 1);
  }
}


