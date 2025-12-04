let snore, fft, distortion = 0;
let cam, camActive = false;

let hudVisible = false;
let lastUpdate = 0;

function preload() {
  snore = loadSound("6313048235646299377.m4a");
}

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight * 0.7);
  cnv.parent("p5-container");

  fft = new p5.FFT(0.8, 1024);

  // Toggle HUD on canvas click
  cnv.mousePressed(() => {
    hudVisible = !hudVisible;
    document.getElementById("hud-left").classList.toggle("hidden", !hudVisible);
  });
}

function draw() {
  background(3,10,25);

  if (snore.isPlaying()) drawWave();

  if (hudVisible) updateHUD();
}

function drawWave() {
  let wave = fft.waveform();
  stroke(0,200,255);
  strokeWeight(3);
  noFill();

  beginShape();
  for (let i=0; i<wave.length; i++) {
    let x = map(i, 0, wave.length, 0, width);
    let y = map(wave[i], -1, 1, height*0.75, height*0.25);
    y += sin(i*0.05 + frameCount*0.02) * distortion;
    curveVertex(x,y);
  }
  endShape();
}

function updateHUD() {
  if (millis() - lastUpdate > 1300) {
    lastUpdate = millis();

    document.getElementById("hr").innerText = floor(random(70,130));
    document.getElementById("br").innerText = floor(random(10,22));
    document.getElementById("bp").innerText = 
      floor(random(110,160)) + "/" + floor(random(70,100));
    document.getElementById("sw").innerText = nf(random(0.2,0.9),1,2);
  }
}

// A = TOGGLE WEBCAM
function keyPressed() {
  if (key === 'A' || key === 'a') {
    if (!camActive) {
      cam = createCapture(VIDEO);
      cam.hide();
      camActive = true;
    } else {
      cam.stop();
      camActive = false;
    }
  }
}

function mousePressed() { toggleSnore(); }
function toggleSnore() {
  if (!snore.isPlaying()) snore.loop();
  else snore.pause();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight * 0.7);
}
