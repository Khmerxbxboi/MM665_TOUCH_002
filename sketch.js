let snore, fft;
let hudVisible = false;
let lastUpdate = 0;

// Modes
let cam, camActive = false;
let airbandMode = false;

function preload() {
  snore = loadSound("6313048235646299377.m4a");
}

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight * 0.7);
  cnv.parent("p5-container");

  fft = new p5.FFT(0.8, 1024);

  // Toggle HUD on click
  cnv.mousePressed(() => {
    hudVisible = !hudVisible;
    document.getElementById("hud-left").classList.toggle("hidden", !hudVisible);
  });
}

function draw() {
  background(3, 10, 25);

  // ⭐ Webcam behind wave
  if (camActive && cam) {
    push();
    tint(255, 60);   // soft fade
    image(cam, 0, 0, width, height);
    pop();
  }

  // ⭐ Wave visualization
  if (snore.isPlaying()) drawWave();

  // ⭐ HUD
  if (hudVisible) updateHUD();

  // ⭐ AIRBAND MODE TEXT
  if (airbandMode) {
    push();
    fill(0, 255, 180, 60);
    noStroke();
    textSize(28);
    textAlign(CENTER);
    text("AIRBAND MODE ACTIVE", width / 2, height * 0.14);
    pop();
  }
}

function drawWave() {
  let wave = fft.waveform();

  noFill();
  if (airbandMode) {
    stroke(0, 255, 180);  // teal/green clean wave
    strokeWeight(4);
  } else {
    stroke(0, 200, 255);  // normal cyan
    strokeWeight(3);
  }

  beginShape();
  for (let i = 0; i < wave.length; i++) {
    let x = map(i, 0, wave.length, 0, width);
    let y = map(wave[i], -1, 1, height * 0.75, height * 0.25);

    // Smooth AirBand wave
    if (airbandMode) {
      y += sin(i * 0.02 + frameCount * 0.015) * 6;
    }

    curveVertex(x, y);
  }
  endShape();
}

function updateHUD() {
  if (millis() - lastUpdate > 1300) {
    lastUpdate = millis();

    if (airbandMode) {
      // ⭐ Healthy AirBand biometrics
      document.getElementById("hr").innerText = floor(random(60, 78));
      document.getElementById("br").innerText = floor(random(10, 14));
      document.getElementById("bp").innerText =
        floor(random(115,128)) + "/" + floor(random(70,85));
      document.getElementById("sw").innerText = nf(random(0.75, 0.92), 1, 2);
    } else {
      // ⭐ Normal biometrics
      document.getElementById("hr").innerText = floor(random(70,130));
      document.getElementById("br").innerText = floor(random(10,22));
      document.getElementById("bp").innerText =
        floor(random(110,160)) + "/" + floor(random(70,100));
      document.getElementById("sw").innerText = nf(random(0.2,0.9),1,2);
    }
  }
}

function mousePressed() { toggleSnore(); }

function toggleSnore() {
  if (!snore.isPlaying()) snore.loop();
  else snore.pause();
}

function keyPressed() {

  // ⭐ A = Webcam behind wave
  if (key === 'A' || key === 'a') {
    if (!camActive) {
      navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
        cam = createCapture(VIDEO);
        cam.elt.srcObject = stream;
        cam.hide();
        camActive = true;
      }).catch(err => {
        alert("Webcam blocked or in use by another app.");
      });
    } else {
      if (cam && cam.elt.srcObject) {
        cam.elt.srcObject.getTracks().forEach(t => t.stop());
      }
      camActive = false;
    }
  }

  // ⭐ Y = AirBand Product Mode
  if (key === 'Y' || key === 'y') {
    airbandMode = !airbandMode;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight * 0.7);
}
