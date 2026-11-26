# Task Manager

## Backend

The backend is a FastAPI app in [`backend/`](backend/).

### Requirements

- Python 3.15+
- [uv](https://docs.astral.sh/uv/)

### Start the backend

```sh
cd backend
uv sync
uv run fastapi dev app/main.py
```

`uv sync` creates `.venv` and installs the dependencies. `fastapi dev` starts the server at http://127.0.0.1:8000 and reloads it when code changes.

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
