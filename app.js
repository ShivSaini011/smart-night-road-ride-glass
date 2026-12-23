const elements = {
  trackButton: document.querySelector("#track-button"),
  cameraButton: document.querySelector("#camera-button"),
  detectButton: document.querySelector("#detect-button"),
  cameraFeed: document.querySelector("#camera-feed"),
  roadScene: document.querySelector("#road-scene"),
  sceneStatus: document.querySelector("#scene-status"),
  locationButton: document.querySelector("#location-button"),
  locationValue: document.querySelector("#location-value"),
  rideState: document.querySelector("#ride-state"),
  hazardList: document.querySelector("#hazard-list"),
  hazardCount: document.querySelector("#hazard-count"),
  clearButton: document.querySelector("#clear-button"),
  hazardOverlay: document.querySelector("#hazard-overlay"),
  distanceCallout: document.querySelector("#distance-callout"),
};

const state = {
  tracking: false,
  cameraStream: null,
  hazards: [],
  nextSeverity: 0,
};

const severities = ["low", "medium", "high"];

function renderHazards() {
  elements.hazardCount.textContent = String(state.hazards.length);
  elements.clearButton.disabled = state.hazards.length === 0;
  const nearest = state.hazards[0];
  elements.hazardOverlay.innerHTML = nearest
    ? `<div class="detected-marker severity-${nearest.severity}"><span></span><strong>${nearest.label}</strong></div>`
    : "";
  elements.distanceCallout.hidden = !nearest;
  elements.distanceCallout.textContent = nearest ? `${nearest.distance} AHEAD` : "";
  if (state.hazards.length === 0) {
    elements.hazardList.innerHTML = '<p class="empty-state">No road reports yet.</p>';
    return;
  }

  elements.hazardList.innerHTML = state.hazards.map((hazard) => `
    <article class="hazard-card">
      <span class="severity-dot severity-${hazard.severity}" aria-hidden="true"></span>
      <div>
        <strong>${hazard.label}</strong>
        <small>${hazard.distance} ahead · ${hazard.time}</small>
      </div>
    </article>
  `).join("");
}

function setTracking(isTracking) {
  state.tracking = isTracking;
  elements.trackButton.textContent = isTracking ? "Stop tracking" : "Start tracking";
  elements.rideState.textContent = isTracking ? "Tracking demo · detections simulated" : "Standby";
  elements.rideState.classList.toggle("is-tracking", isTracking);
  updateSceneStatus();
}

function updateSceneStatus() {
  elements.sceneStatus.textContent = state.tracking
    ? "TRACKING DEMO"
    : state.cameraStream ? "LIVE CAMERA" : "DEMO SCENE";
}

elements.trackButton.addEventListener("click", () => setTracking(!state.tracking));
elements.clearButton.addEventListener("click", () => {
  state.hazards = [];
  renderHazards();
});
elements.cameraButton.addEventListener("click", async () => {
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach((track) => track.stop());
    state.cameraStream = null;
    elements.cameraFeed.srcObject = null;
    elements.roadScene.classList.remove("camera-active");
    elements.cameraButton.textContent = "Use camera";
    updateSceneStatus();
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    elements.sceneStatus.textContent = "CAMERA UNAVAILABLE";
    return;
  }
  try {
    state.cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    elements.cameraFeed.srcObject = state.cameraStream;
    elements.roadScene.classList.add("camera-active");
    elements.cameraButton.textContent = "Stop camera";
    updateSceneStatus();
  } catch (error) {
    elements.sceneStatus.textContent = error.name === "NotAllowedError" ? "CAMERA PERMISSION DENIED" : "CAMERA FAILED";
  }
});
elements.locationButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    elements.locationValue.textContent = "Unavailable";
    return;
  }
  elements.locationButton.disabled = true;
  elements.locationValue.textContent = "Requesting…";
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      elements.locationValue.textContent = `${coords.latitude.toFixed(3)}, ${coords.longitude.toFixed(3)}`;
      elements.locationButton.textContent = "Refresh";
      elements.locationButton.disabled = false;
    },
    (error) => {
      elements.locationValue.textContent = error.code === error.PERMISSION_DENIED ? "Permission denied" : "Unavailable";
      elements.locationButton.disabled = false;
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 30000 },
  );
});
elements.detectButton.addEventListener("click", () => {
  if (!state.tracking) setTracking(true);
  const severity = severities[state.nextSeverity % severities.length];
  state.nextSeverity += 1;
  state.hazards.unshift({
    id: crypto.randomUUID(),
    label: severity === "low" ? "Uneven surface" : "Pothole",
    severity,
    distance: `${20 + Math.round(Math.random() * 45)} m`,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  });
  state.hazards = state.hazards.slice(0, 6);
  renderHazards();

  window.addEventListener("pagehide", () => {
    state.cameraStream?.getTracks().forEach((track) => track.stop());
  });
});

renderHazards();
