const elements = {
  trackButton: document.querySelector("#track-button"),
  detectButton: document.querySelector("#detect-button"),
  rideState: document.querySelector("#ride-state"),
  hazardList: document.querySelector("#hazard-list"),
  hazardCount: document.querySelector("#hazard-count"),
};

const state = {
  tracking: false,
  hazards: [],
};

function renderHazards() {
  elements.hazardCount.textContent = String(state.hazards.length);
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
  state.hazards.unshift({
    id: crypto.randomUUID(),
    label: "Pothole",
    severity: "medium",
    distance: "35 m",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  });
  renderHazards();
});

renderHazards();
