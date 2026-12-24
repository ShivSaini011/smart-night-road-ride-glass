# Contributing

Thanks for exploring NightRide Glass. This repository is a small, dependency-free
browser prototype focused on a safe, readable heads-up display concept.

## Local development

Run `python3 -m http.server 8000` from the repository root and visit
<http://localhost:8000>. Camera and location APIs need a secure context and
explicit user permission.

## Guidelines

- Keep the prototype usable on narrow screens and with keyboard navigation.
- Do not imply that simulated hazard reports are detected from camera footage.
- Keep camera and location data on-device unless a future feature clearly
  documents and obtains permission for any data transfer.
- Verify changes in a current browser; the project has no build step.

Please include a concise description and manual verification notes with changes.
