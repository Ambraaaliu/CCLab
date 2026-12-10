let pixelSize = 100;
let pixelArray = [];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("back-container");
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
    background(255,10);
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
      stroke(246,206,206);
      if (this.x % 20 === 0 && this.y % 20 === 0 ) {
        fill(0);
      } else {
        fill(255);
      }
      circle(this.x, this.y, pixelSize);
    }
  
  jitter() {
    this.x += random(-1, 1);
    this.y += random(-1, 1);
  }
}