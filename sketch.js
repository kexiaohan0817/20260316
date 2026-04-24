let planes = [];
let jellies = [];

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  // 初始化一些隨機飛行的點/飛機
  for (let i = 0; i < 20; i++) {
    planes.push(new PaperPlane());
  }
  // 初始化水母
  for (let i = 0; i < 8; i++) {
    jellies.push(new Jellyfish());
  }
}

function draw() {
  background(235, 242, 250); // 類似 Paper Planes 的淺藍色調
  
  // 允許滑鼠控制旋轉
  orbitControl(1, 1, 0.1);

  // 繪製科幻點狀雲地球 (Point Cloud Earth)
  push();
  rotateY(frameCount * 0.003); // 緩慢自轉
  let r = 280;
  let detail = 0.15; // 點的密度，越小越密集
  for (let phi = 0; phi < PI; phi += detail) {
    for (let theta = 0; theta < TWO_PI; theta += detail) {
      // 增加一點隨機閃爍與顏色層次感
      let flicker = sin(frameCount * 0.05 + phi * 10) * 50;
      stroke(100, 180, 255, 150 + flicker);
      strokeWeight(2);
      let x = r * sin(phi) * cos(theta);
      let y = r * cos(phi);
      let z = r * sin(phi) * sin(theta);
      point(x, y, z);
    }
  }
  pop();

  // 繪製並更新飛行的物體
  for (let p of planes) {
    p.update();
    p.display();
  }

  for (let j of jellies) {
    j.update();
    j.display();
  }
}

class PaperPlane {
  constructor() {
    this.angleY = random(TWO_PI);
    this.angleZ = random(TWO_PI);
    this.dist = 285; // 稍微高於球面
    this.speed = random(0.002, 0.008);
  }

  update() {
    this.angleY += this.speed;
  }

  display() {
    push();
    rotateY(this.angleY);
    rotateZ(this.angleZ);
    translate(this.dist, 0, 0);
    rotateX(HALF_PI);
    fill(255);
    noStroke();
    // 繪製三角形紙飛機
    beginShape();
    vertex(0, -10, 0);
    vertex(-5, 10, 0);
    vertex(5, 10, 0);
    endShape(CLOSE);
    pop();
  }
}

class Jellyfish {
  constructor() {
    this.pos = p5.Vector.random3D().mult(random(300, 500));
    this.vel = this.pos.copy().normalize().mult(random(0.2, 0.5));
    this.size = random(20, 40);
    this.offset = random(100);
  }

  update() {
    this.pos.add(this.vel);
    // 若飛得太遠就繞回來
    if (this.pos.mag() > 800) {
      this.pos.setMag(300);
    }
  }

  display() {
    push();
    translate(this.pos.x, this.pos.y, this.pos.z);
    
    // 水母律動動畫
    let pulse = sin(frameCount * 0.05 + this.offset);
    let currentSize = this.size + pulse * 5;

    // 繪製水母頭部
    fill(180, 220, 255, 150);
    noStroke();
    sphere(currentSize, 12, 12);

    // 繪製觸手
    stroke(180, 220, 255, 100);
    strokeWeight(1);
    for (let i = 0; i < 6; i++) {
      let angle = TWO_PI / 6 * i;
      let tx = cos(angle) * currentSize * 0.8;
      let tz = sin(angle) * currentSize * 0.8;
      line(tx, 0, tz, tx * (1 + pulse * 0.2), 30 + pulse * 10, tz * (1 + pulse * 0.2));
    }
    pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}