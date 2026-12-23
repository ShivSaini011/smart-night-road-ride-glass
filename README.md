# NightRide Glass

A browser-based prototype for a smart-glasses road-safety display. NightRide
Glass presents nearby pothole warnings as a lightweight heads-up display and
lets a rider explore camera, location, and hazard-reporting interactions.

## Prototype status

This is a user-interface prototype, not a validated pothole detector or a
certified navigation/safety device. The demo can simulate hazard detections
and optionally show the device camera and approximate browser location.

## Run locally

Serve this directory over localhost (camera and location permissions require a
secure context):

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Try the dashboard

- **Start tracking** enables the demo tracking state.
- **Simulate pothole detection** adds a sample hazard card and lens-style road
  marker. It does not analyze camera frames.
- **Use camera** requests a local camera preview; the browser may require
  `localhost` or HTTPS and explicit permission.
- **Share location** requests a one-time browser location and displays rounded
  coordinates locally. No location or camera data is uploaded.
- **Clear** removes the current in-memory sample reports.

The interface is responsive and can be opened on a phone-sized display to
preview a glasses-style HUD layout.
