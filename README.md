# ZENDWELLA — Luxury Real Estate Website

## Files
- `index.html` — semantic page structure and SEO metadata
- `style.css` — responsive visual design
- `script.js` — mobile navigation, filters, enquiry form, GSAP motion and Three.js scroll-controlled building assembly

## Run locally
Keep all files together. Open `index.html`, or use VS Code Live Server. A local server is recommended:
`python -m http.server 8000` then open `http://localhost:8000`.

Internet is required for Google Fonts, CDN libraries and remote Unsplash images.

## Configure before publishing
In `script.js`, change:
- `EMAIL` to your real enquiry email.
- `WHATSAPP` to your international phone number in digits only (e.g. `919876543210`).

The form validates inputs and opens the visitor's email app with a pre-filled message. It does not send/store data server-side. For live lead capture, connect a backend or form service. Replace demo social links, sample listings, locations and contact details in `index.html`.

## Visual refinements
- Cinematic muted hero background video with a high-resolution image poster fallback.
- Scroll-triggered section reveals, staggered property/service cards, and smoother image hover transitions.
- Larger navigation, footer, and body typography for improved readability.
- Respects the visitor's reduced-motion accessibility preference.

The hero video is remotely hosted; autoplay depends on browser/network policy. If it cannot load, the poster image remains visible.

## 3D construction
The building is procedurally assembled from Three.js geometry and its progress is directly linked to scroll position. Scroll down to build and up to reverse. This is a stylized real-time architectural concept, not a photoreal CAD/BIM asset. For a truly photorealistic production scene, replace the procedural objects with an optimized GLB/GLTF model exported in construction stages.

## Images
Remote Unsplash images are visual placeholders. Verify availability and licensing terms and replace with owned or properly licensed photography before commercial use. Listings are clearly marked as sample content; no prices, testimonials, awards or business statistics have been fabricated.


## Hero background video update
The homepage hero now uses a luxury modern-property video from Pexels instead of the previous generic clip. It is configured as a muted, autoplaying, looping background video with a property-image poster fallback. The video is remotely hosted, so it requires an internet connection. Before commercial launch, review the current Pexels license and consider hosting an optimized copy in your own site's assets folder for more reliable playback.


## AOS (Animate On Scroll)
AOS 2.3.4 is included from cdnjs. Selected section headings, property imagery, the 3D architecture feature, values and contact content animate as they enter the viewport. Animations run once, use a smooth easing curve, and are disabled when the visitor has enabled reduced motion in their operating system. An internet connection is required to load the AOS CDN assets.
