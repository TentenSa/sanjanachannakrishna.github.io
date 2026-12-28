# Sanjana Channakrishna

[![Checks](https://github.com/TentenSa/sanjanachannakrishna.github.io/actions/workflows/checks.yml/badge.svg)](https://github.com/TentenSa/sanjanachannakrishna.github.io/actions/workflows/checks.yml)

![Portfolio home page: the secure boot sequence on an AURIX TC3xx diagram, paused at the anti-rollback check](screenshot.png)

Portfolio page: embedded memory architecture and automotive cybersecurity on Infineon AURIX TC3xx.

Live: https://tentensa.github.io/sanjanachannakrishna.github.io/

## On the page
- Secure boot sequence on a TC3xx-class microcontroller
- Replay of a 691-section linker migration
- Multicore start-up: parallel vs core-0 serialised RAM initialisation
- A/B software update, including power loss and an older-image rollback attempt
- TARA walk-through on an ISO/SAE 21434 style risk matrix
- Public projects: ECUForge, MapProof, Transmission Visuals

## Built with
One index.html: plain HTML, CSS and JavaScript, no framework, no build step, no third-party requests.
Each section is hashed with SHA-256 in the browser when the page loads.

- Content Security Policy: the inline script runs only by its SHA-256 hash; fonts and images load from this site only.
- Readable without JavaScript: the diagrams, matrix and regulations are plain HTML, and the demos add motion on top.
- Accessible: no axe-core violations in light or dark mode, 44 px touch targets, reduced-motion respected.
- Prints to a clean A4 document with every demo in its finished state.

All examples are generic and drawn for illustration. No employer, customer or supplier material is included.

© 2026 Sanjana Channakrishna. All rights reserved.
The IBM Plex fonts in fonts/ are © IBM Corp. under the SIL Open Font License 1.1 (fonts/OFL.txt).
