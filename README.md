# AR Business Card — WebAR starter

A mobile-first React + Vite + TypeScript WebAR business card. The QR code opens the web app; **MindAR tracks the entire printed business-card artwork**, not the QR code. Three.js holographic content is parented to the image anchor, while the HTML contact panel stays screen-readable and tappable.

## Stack

- React 18, Vite 6, TypeScript
- Tailwind CSS + custom responsive UI, Lucide React, Framer Motion
- MindAR 1.2.5 image tracking + Three.js 0.160
- QR generation with `qrcode`; print export with `html-to-image`
- React Router

No Unity, Docker, paid AR platform or installed mobile app is required.

## 1. Install and run

Use Node.js 20.19+ (Node 22 recommended) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open the Vite URL printed in the terminal. Camera access is available on `localhost` for development. On a phone, deploy to an HTTPS host (for example, a static hosting provider) and open the public HTTPS URL. Browsers block camera access on an ordinary non-secure HTTP origin.

Build and preview:

```bash
npm run typecheck
npm run build
npm run preview
```

## 2. Configure the profile

Edit **`src/data/profile.ts`**. All profile views, hologram labels, AR panel, social links and printable card read from this one object.

- `phone` is used for `tel:` links.
- `email` is used for `mailto:` links.
- `website` is used as an external website link.
- Social fields should be complete URLs, e.g. `https://t.me/your_handle`, `https://instagram.com/your_handle`, `https://wa.me/998901234567`.
- `avatar` accepts an optional public image URL.
- `model3d` accepts an optional public `.glb` or `.gltf` path. Put a lightweight model in `public/models/` and set e.g. `'/models/avatar.glb'`.

Replace every demo value before publishing. The demo social URLs containing `your_username` are intentionally hidden until replaced.

## 3. QR and printed card workflow

1. Open `/qr`.
2. Confirm the QR destination (default: your deployed origin + `/ar`). Download the QR as PNG or SVG.
3. Export the full business-card design as **PNG TARGET** (also supports SVG and browser print).
4. Print that exported card artwork at its intended final size. Keep colors, QR, text, crop, spacing and all visual details unchanged.
5. The QR opens `/ar`. After the visitor grants camera permission, MindAR tracks the *entire card image*.

The exported image itself is the image target source. Do not put a different QR-only image into MindAR. Do not modify the artwork after compiling it. The bundled `public/targets/business-card-target.png` is a static visual starter and contains an `example.com` placeholder QR; the live `/qr` export is the correct production artwork for your own domain.

## 4. Compile the `.mind` image target

A `.mind` file is not a normal image file. It is preprocessed feature data generated from the exact target artwork.

This project includes a browser-side compiler at **`/target-compiler`**:

1. Export the final PNG from `/qr`.
2. Open `/target-compiler` and upload that exact PNG.
3. Wait for feature extraction to finish. The browser downloads `business-card.mind`.
4. Copy the downloaded file to `public/targets/business-card.mind` in this project.
5. In `.env.local`, set:

   ```env
   VITE_TARGET_MODE=custom
   ```

6. Restart the dev server or rebuild/redeploy. Open `/ar?mode=custom` to use your own target.

The compiler works in the browser; compile on a desktop if the phone is low-powered. The compiler page requires the `mind-ar` package to be installed. MindAR's own online compiler is also available at <https://hiukim.github.io/mind-ar-js-doc/tools/compile/>.

**Important:** a real `.mind` file cannot be pre-generated accurately until the final card image is known. This repository intentionally does not include an empty or fake `.mind` placeholder. `public/targets/README.txt` explains the expected path.

## 5. Demo mode

The default `.env.example` uses MindAR's public sample target and sample `.mind` file:

- Target image: <https://cdn.jsdelivr.net/gh/hiukim/mind-ar-js@1.2.5/examples/image-tracking/assets/card-example/card.png>
- Compiled target: <https://cdn.jsdelivr.net/gh/hiukim/mind-ar-js@1.2.5/examples/image-tracking/assets/card-example/card.mind>

In `/ar`, choose **Demo target** and point the rear camera at that exact image on another screen or a printout. This confirms the camera + MindAR pipeline. For your final production experience, compile and use your own printed card (custom mode). Demo mode needs an internet connection to fetch the sample `.mind` target.

## 6. Camera and AR behavior

- AR starts only after the visitor taps **START AR EXPERIENCE**.
- Rear camera is the default; the camera switch control calls MindAR's `switchCamera()`.
- The overlay handles camera permission denial, unavailable camera, missing camera API and insecure HTTP origin.
- MindAR's `anchor.onTargetFound` / `anchor.onTargetLost` events update the guidance and reveal/hide the HTML contact panel.
- 3D content (hologram panel, avatar, labels, orbiting social markers, rings and particles) is attached to the tracked anchor, so it follows the physical card.
- The screen-fixed HTML buttons remain reliably tappable. They are not Three.js meshes.
- The controller stops the render loop, stops MindAR's camera session, disposes Three.js resources and removes residual video/canvas nodes on stop or route exit.
- `/profile` is the non-AR fallback for browsers/devices without camera support.

Recommended for best tracking: bright even light, matte paper, high-contrast artwork, full card in frame and low glare. Avoid changing the design after compiling its `.mind` target.

## 7. Routes

| Route | Purpose |
|---|---|
| `/` | Landing page + how it works |
| `/ar` | Demo/custom camera experience |
| `/ar?mode=custom` | Force the custom image target |
| `/profile` | Regular profile fallback |
| `/qr` | QR generator + printable business card |
| `/target-compiler` | Browser-side `.mind` compiler |

## 8. Production deployment

1. Run `npm run build`.
2. Deploy the generated `dist/` directory to any static host that supports HTTPS and SPA route fallback (rewrite unknown paths to `index.html`).
3. Put your compiled `business-card.mind` in `public/targets/` before building; Vite copies it to `dist/targets/`.
4. Set `VITE_TARGET_MODE=custom` as a build-time environment variable.
5. Use the deployed `https://your-domain/.../ar` as the QR destination.
6. Re-export and recompile if the printed card art changes.

The `VITE_*` values are build-time settings, not runtime secrets.

## Limitations / production notes

- A valid custom `.mind` target depends on the exact final printed design; this is deliberately a compile step rather than a made-up binary file.
- The remote demo sample target is controlled by the upstream MindAR sample host; use a local compiled target in production for maximum reliability.
- Real-device camera permissions, iOS Safari behavior, lighting, print quality and tracking stability must be tested on the actual deployed HTTPS domain and final paper stock.
- `model3d` is optional; the hologram has a built-in initials avatar if no GLB is configured.
