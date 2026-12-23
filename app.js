const elements = {
  trackButton: document.querySelector("#track-button"),
  detectButton: document.querySelector("#detect-button"),
  rideState: document.querySelector("#ride-state"),
  hazardList: document.querySelector("#hazard-list"),
  hazardCount: document.querySelector("#hazard-count"),
  hazardOverlay: document.querySelector("#hazard-overlay"),
  distanceCallout: document.querySelector("#distance-callout"),
};

const state = {
  tracking: false,
  hazards: [],
  nextSeverity: 0,
};

const severities = ["low", "medium", "high"];

function renderHazards() {
  elements.hazardCount.textContent = String(state.hazards.length);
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
  elements.rideState.textContent = isTracking ? "Tracking demo" : "Standby";
}

elements.trackButton.addEventListener("click", () => setTracking(!state.tracking));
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
});

renderHazards();
