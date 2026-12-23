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
