# WebOS

A browser-based desktop OS built with React and Vite. Features a floating dock, draggable windows, and a built-in browser powered by the Ultraviolet proxy.

---

## Quick Start

```bash
npm install     # installs deps + auto-copies Ultraviolet files to public/uv/
npm run dev     # starts Vite dev server at http://localhost:3000
```

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo
3. Vercel auto-detects Vite — just click **Deploy**

> The `vercel.json` in this repo handles routing, UV service worker headers, and COEP/COOP headers automatically.

---

## How Ultraviolet Works

Ultraviolet is a web proxy that runs as a **Service Worker** inside the browser. It intercepts fetch requests and routes them through a bare server (a lightweight WebSocket-based HTTP relay).

```
User types URL
  → Browser app encodes URL (XOR)
  → Navigates to /uv/service/<encoded-url>
  → UV Service Worker intercepts request
  → Forwards to Bare Server at /bare/
  → Bare Server fetches actual content
  → Response proxied back to iframe
```

### For Vercel (static hosting)

Vercel is a **static** host — it can't run the Node bare server. The UV service worker will be registered and the browser UI will work, but proxied requests to blocked sites require a separate bare server.

**Option A — Hosted bare server (easiest):**
Point `bare:` in `public/uv/uv.config.js` to a public bare server:
```js
bare: 'https://your-bare-server.onrender.com/',
```

Free bare servers you can deploy: [bare-server-node](https://github.com/tomphttp/bare-server-node)

**Option B — Self-hosted on a VPS/Railway/Render:**
Use the included `server.js` which runs Express + the bare server together:
```bash
npm start    # runs server.js which serves both the app and /bare/
```

---

## Project Structure

```
web-os/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json          ← Vercel routing + security headers
├── server.js            ← Express + bare server (for self-hosting)
├── scripts/
│   └── copy-uv.js       ← postinstall: copies UV files to public/uv/
├── public/
│   └── uv/
│       ├── uv.config.js ← UV proxy configuration
│       ├── register-sw.js
│       ├── uv.bundle.js ← copied from node_modules (auto)
│       ├── uv.handler.js
│       └── uv.sw.js
└── src/
    ├── main.jsx
    └── WebOS.jsx        ← all app logic
```

---

## Apps

| App | Description |
|-----|-------------|
| Browser | UV-powered proxy browser with tabs |
| Code | VS Code-style editor |
| Terminal | Functional shell (help, ls, echo, neofetch...) |
| Files | File explorer |
| App Store | Install/uninstall placeholder apps |
| Settings | System preferences with UV network config |
| Notes | Minimal text editor |
| Calculator | Fully functional |

---

## Roadmap

- [ ] Real bare server deployment guide
- [ ] Persistent file system (localStorage)
- [ ] Window snapping
- [ ] Notification center
- [ ] More apps
