# Task Manager

## Backend

The backend is a FastAPI app in [`backend/`](backend/).

### Requirements

- Python 3.15+
- [uv](https://docs.astral.sh/uv/)

### Start the backend

```sh
cd backend
cp .env.example .env
uv sync
uv run fastapi dev app/main.py
```

`cp .env.example .env` creates your local settings file (only needed once). `uv sync` creates `.venv` and installs the dependencies. `fastapi dev` starts the server at http://127.0.0.1:8000 and reloads it when code changes.

### Configuration

Settings are read from environment variables, or from `backend/.env` for variables that aren't set. A real environment variable wins over `.env`.

| Variable | Required | Example | Meaning |
|---|---|---|---|
| `CORS_ORIGINS` | yes | `["http://localhost:5173"]` | Origins allowed to call the API from a browser. A JSON list. |

`CORS_ORIGINS` must list each origin explicitly: `"*"` is rejected at startup. A trailing slash (`http://localhost:5173/`) is removed automatically.

To run it without auto-reload (production mode, listening on all interfaces):

```sh
uv run fastapi run app/main.py
```

### Check it's running

```sh
curl http://127.0.0.1:8000/health
```

Expected response:

```json
{"status": "ok"}
```

Interactive API docs are at http://127.0.0.1:8000/docs.

## Frontend

The frontend is a React + TypeScript app built with Vite, in [`frontend/`](frontend/).

### Requirements

- **Node.js 24 or newer, on an LTS release.** Node 26 is recommended, and [`frontend/.nvmrc`](frontend/.nvmrc) pins it.
- [pnpm](https://pnpm.io/)

Vite does not start on older Node versions. `package.json` declares the supported range in `engines`, and `pnpm install` stops with an `Unsupported engine` error if your Node is too old.

Check your version:

```sh
node --version
```

If it's older than 24, install the current LTS from [nodejs.org](https://nodejs.org/), or switch with a version manager. From `frontend/`:

```sh
# fnm (Windows, macOS, Linux): reads .nvmrc
fnm use --install-if-missing

# nvm (macOS, Linux): reads .nvmrc
nvm install
nvm use

# nvm-windows: does not read .nvmrc, so give the version
nvm install 26
nvm use 26
```

### Start the frontend

```sh
cd frontend
pnpm install
pnpm dev
```

The dev server runs at http://localhost:5173.

## Troubleshooting

### The frontend gets a network error ("Failed to fetch")

**A CORS failure looks like a network error in the browser.** When the backend doesn't allow the page's origin, the browser blocks the response and `fetch` rejects with `TypeError: Failed to fetch` (Chrome, Edge) or `NetworkError when attempting to fetch resource` (Firefox). Your code never sees a status code, so it looks exactly like the server being down.

To tell them apart:

1. **Is the backend running?** `curl http://127.0.0.1:8000/health` should return `{"status": "ok"}`. If it doesn't, it's a real network error: start the backend.
2. **Open the browser DevTools console.** A CORS problem is reported there, for example: `blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present`.
3. **Check the Network tab for an `OPTIONS` request.** The browser sends this preflight before `PATCH`, `DELETE` and any request with an `Authorization` header. A `400` response with `Disallowed CORS origin` means the origin isn't in `CORS_ORIGINS`.

To fix it, make `CORS_ORIGINS` in `backend/.env` match the address in the browser's address bar **exactly**:

- The scheme, host and port must all match: `http://localhost:5173` and `http://127.0.0.1:5173` are different origins.
- Use the JSON list format: `CORS_ORIGINS=["http://localhost:5173"]`.
- Restart the backend after changing `.env`. Auto-reload only watches code files, and settings are read once at startup.
