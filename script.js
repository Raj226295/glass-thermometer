const CONFIG = {
    minTemp: 20,
    maxTemp: 110,
    defaultTemp: 70,
    thresholds: { snow: 40 }
  };
  
  const els = {
    track: document.getElementById("track"),
    mercury: document.getElementById("mercury"),
    knob: document.getElementById("knob"),
    scaleContainer: document.getElementById("scaleContainer"),
    tempValue: document.getElementById("tempValue"),
    statusText: document.getElementById("statusText"),
    root: document.documentElement
  };
  
  let trackHeight = 0;
  let knobBounds = { minY: 0, maxY: 0 };
  
  function buildScale() {
    els.scaleContainer.innerHTML = "";
    const range = CONFIG.maxTemp - CONFIG.minTemp;
    for (let t = CONFIG.minTemp; t <= CONFIG.maxTemp; t += 10) {
      const mark = document.createElement("div");
      mark.className = "scale-mark";
      mark.style.top = `${(1 - (t - CONFIG.minTemp) / range) * trackHeight}px`;
      mark.innerHTML = `${t}<div class="tick"></div>`;
      els.scaleContainer.appendChild(mark);
    }
  }
  
  function updateSystemFromY(y) {
    y = Math.max(knobBounds.minY, Math.min(knobBounds.maxY, y));
    const pct = 1 - y / trackHeight;
    const temp = Math.round(CONFIG.minTemp + pct * (CONFIG.maxTemp - CONFIG.minTemp));
  
    els.tempValue.textContent = temp + "°";
    els.mercury.style.height = pct * 100 + "%";
  
    if (temp < 32) els.statusText.textContent = "Freezing";
    else if (temp < 55) els.statusText.textContent = "Cold";
    else if (temp < 75) els.statusText.textContent = "Comfortable";
    else els.statusText.textContent = "Hot";
  }
  
  function init() {
    trackHeight = els.track.getBoundingClientRect().height;
    knobBounds = { minY: 0, maxY: trackHeight };
    buildScale();
  
    const startY =
      trackHeight *
      (1 - (CONFIG.defaultTemp - CONFIG.minTemp) /
      (CONFIG.maxTemp - CONFIG.minTemp));
  
    gsap.set(els.knob, { y: startY });
    updateSystemFromY(startY);
  
    Draggable.create(els.knob, {
      type: "y",
      bounds: knobBounds,
      inertia: true,
      onDrag() { updateSystemFromY(this.y); },
      onThrowUpdate() { updateSystemFromY(this.y); }
    });
  }
  
  window.addEventListener("load", init);
  