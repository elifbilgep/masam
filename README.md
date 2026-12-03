# Masam AI

**Design your desk with AI.** Built at the Wraith x fal hackathon in Ankara (February 2026).

Pick real products from the Wraith Esports store, set them up on a 3D desk (or upload a photo of your own desk), choose a vibe, and FLUX.2 on fal turns it into a photorealistic desk photo. The products in the result are the real ones you picked, not lookalikes.

## From a 3D desk to a photo

One 3D layout, three vibes. The products stay the same, only the light and the room change.

![The 3D layout](docs/screenshots/builder-desk.jpg)

| Cozy | RGB | Pink |
|---|---|---|
| ![Cozy](docs/screenshots/result-cozy.jpg) | ![RGB](docs/screenshots/result-rgb.jpg) | ![Pink](docs/screenshots/result-pink.jpg) |

![Landing page](docs/screenshots/landing.jpg)

## Three ways in

![Home: three ways to design a desk](docs/screenshots/home.jpg)

| | What you do | What the AI does |
|---|---|---|
| **Upload & reimagine** | Upload a photo of your desk, pick a purpose (gaming, productivity, streaming) and a vibe | Rebuilds your desk with real Wraith products that fit the purpose and the vibe |
| **Decorate with Wraith** | Pick a purpose and a vibe, choose the products or leave it to the app | Builds a full desk scene from scratch |
| **3D desk builder** | Place real 3D products on a virtual desk, like build mode in The Sims | Keeps your layout and turns the render into a photo |

### The 3D builder

Every product is a real 3D model (33 GLB models: keyboards, mice, mousepads, monitors, headsets, microphones, a PC case). Each product lands in its own spot, like on a real desk: the monitor at the back, the keyboard in front of it, the mouse on its pad, the headset at the side. Drag anything anywhere, pick the desk color.

![3D desk builder with products on the desk](docs/screenshots/builder-desk.jpg)

Then pick a vibe: Cozy, Minimal, RGB, Pink, Forest or Dark. The vibe decides the light, the wall and the small things around the products (a plant, a lamp, LED panels).

![Picking a vibe](docs/screenshots/builder-vibe.jpg)

The photo comes back with the list of products it used, ready to download.

![The result screen](docs/screenshots/builder-result.jpg)

### Upload a photo, or start from nothing

![Upload your desk photo](docs/screenshots/upload.jpg)
![Start from a purpose](docs/screenshots/dream.jpg)

## How it works

```
3D snapshot / desk photo   ─┐
product reference images   ─┼─▶  fal-ai/flux-2-flex/edit  ─▶  photorealistic desk
LOCK / CHANGE / ADD prompt ─┘    (optional fal-ai/birefnet background removal first)
```

- **Snapshot, then edit.** The 3D builder renders the scene to an image, uploads it to fal storage and sends it to FLUX.2 Flex Edit together with each product's reference photo, so the model sees what every product really looks like.
- **LOCK / CHANGE / ADD prompts.** Every prompt has three parts. LOCK: keep each product's design, color, shape and proportions exactly as in its reference. CHANGE: only the lighting and the environment. ADD: decoration in the empty spaces. Keeping the products intact was the hardest part, and this order is what made it work.
- **Product-aware details.** The prompt builder reads the catalog. It works out a keyboard's layout from its name (60%, 75%, TKL, full size) and a mousepad's shape from its size, translates Turkish color names to English for the model, and sets what's on the monitor by purpose (a game, a code editor, OBS).
- **Picking products for you.** When the app chooses, every product in the 565-item catalog gets a score: how well its color fits the vibe plus how well its brand fits the purpose (Lamzu and Pulsar for gaming, NuPhy and Lofree for productivity). It picks among the top three so results don't repeat, and prefers brands it hasn't used yet in the same setup.
- **Tuned for product fidelity.** Low guidance (3.5) keeps product details, 40 steps for quality, 16:9 output.

## Stack

Next.js 16, React 19, React Three Fiber + drei, Zustand, Framer Motion, Tailwind v4, `@fal-ai/client`

## Run it

```bash
npm install
echo "FAL_KEY=your_fal_key" > .env.local
npm run dev
```

Open http://localhost:3000. The 3D models in `public/models` are stored with Git LFS.

## Made by

[Elif Bilge Parlak](https://portfolio.elifcodesstudio.com)
