# Taskboard

A task manager with projects and due dates, built with FastAPI, PostgreSQL, React and TypeScript.

| Part | Built with | Folder |
|---|---|---|
| Backend | FastAPI, SQLModel, PostgreSQL 19, JWT login | [`backend/`](backend/) |
| Frontend | React, TypeScript, Vite, Sass | [`frontend/`](frontend/) |
| Local HTTPS | Caddy | [`Caddyfile.dev`](Caddyfile.dev) |

There are two ways to run it:

- **[With Docker](#run-everything-with-docker):** one command starts everything over HTTPS. Best for trying the app.
- **[For development](#run-for-development):** the backend and frontend run on your machine and reload when you change code. Only the database runs in Docker.

Both need the [first-time setup](#first-time-setup).

> **Work in progress**
> - The sign-in page checks your email and password, but the frontend doesn't keep the token yet. The tasks page therefore gets a `401` from the API. Use the [API docs](#use-the-api) to work with tasks for now.
> - Tasks have no owner yet: every signed-in user sees and can change all tasks.

## First-time setup

You need [Docker](https://docs.docker.com/get-started/get-docker/) with Docker Compose.

**1. Create the settings files** from the repo root:

```sh
cp .env.example .env
cp backend/.env.example backend/.env
```

Git ignores both new files. Never commit them.

**2. Generate two secrets**, one for the database password and one for signing login tokens:

```sh
openssl rand -hex 24   # database password
openssl rand -hex 32   # JWT secret
```

**3. Fill them in:**

| File | Variable | Value |
|---|---|---|
| `.env` | `DB_PASSWORD` | the database password |
| `backend/.env` | `JWT_SECRET_KEY` | the JWT secret |
| `backend/.env` | `DATABASE_URL` | `postgresql+psycopg://taskboard:<database password>@localhost:5432/taskboard` |

The database password becomes part of a URL, so characters such as `@`, `:`, `/`, `#` and `%` break the connection. The generated one is safe.

PostgreSQL only reads the password when it first creates the database. To change it later, [reset the database](#reset-the-database).

## Run everything with Docker

```sh
docker compose up --build -d
docker compose ps
```

Wait until `db` and `backend` show `(healthy)`, then open:

- App: https://localhost
- API: https://api.localhost
- API docs: https://api.localhost/docs

Ports 80, 443 and 5432 must be free.

### Trust the local certificate

Caddy signs its own certificate for `localhost`, so your browser shows a warning until you trust it. You only need to do this once:

```sh
docker compose cp proxy:/data/caddy/pki/authorities/local/root.crt /tmp/caddy-root.crt

# Arch, Fedora and other systems with p11-kit
sudo trust anchor /tmp/caddy-root.crt
```

On other systems, or if the browser still warns, import the file as a certificate authority in your system or browser settings. Then restart the browser.

### Everyday commands

| Command | What it does |
|---|---|
| `docker compose up --build -d` | Start, and rebuild after code changes |
| `docker compose up --watch` | Start, and rebuild on every save |
| `docker compose logs -f backend` | Follow the backend logs |
| `docker compose down` | Stop everything and keep the data |
| `docker compose down -v` | Stop everything and **delete all data**, including Caddy's certificate, which you then have to trust again |

## Run for development

If the full Docker setup is running, stop it first with `docker compose down`. Then start only the database:

```sh
docker compose up -d db --wait
```

### Backend

Requirements: [uv](https://docs.astral.sh/uv/). The project needs Python 3.15+, which uv downloads if you don't have it.

```sh
cd backend
uv sync
uv run fastapi dev app/main.py
```

`uv sync` creates `.venv` and installs the dependencies. `fastapi dev` starts the server at http://127.0.0.1:8000 and reloads it when code changes. The database tables are created on the first start.

To check that it's running:

```sh
curl http://127.0.0.1:8000/health
```

Expected response:

```json
{"status":"ok"}
```

To run it without auto-reload (production mode, listening on all interfaces):

```sh
uv run fastapi run app/main.py
```

### Frontend

Requirements:

- **Node.js 24 or newer, on an LTS release.** Node 26 is recommended, and [`frontend/.nvmrc`](frontend/.nvmrc) pins it.
- [pnpm](https://pnpm.io/)

```sh
cd frontend
pnpm install
pnpm dev
```

The dev server runs at http://localhost:5173. Use that address rather than `127.0.0.1`, because it has to match `CORS_ORIGINS`.

Vite does not start on older Node versions. `package.json` declares the supported range in `engines`, and `pnpm install` stops with an `Unsupported engine` error if your Node is too old. Check yours with `node --version`.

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

### Tests and code style

From `frontend/`:

| Command | What it does |
|---|---|
| `pnpm test` | Run the tests and rerun them on changes |
| `pnpm test:run` | Run the tests once |
| `pnpm lint` | Check the code with oxlint |
| `pnpm format` | Format the code with Prettier |
| `pnpm build` | Check the types and build for production |

The backend has pytest installed but no tests yet.

## Configuration

### Docker Compose: `.env`

| Variable | Required | Example | Meaning |
|---|---|---|---|
| `DB_USER` | yes | `taskboard` | Database user |
| `DB_PASSWORD` | yes | | Database password |
| `DB_NAME` | yes | `taskboard` | Database name |

### Backend: `backend/.env`

Settings are read from environment variables, or from `backend/.env` for variables that aren't set. A real environment variable wins over `.env`.

| Variable | Required | Example | Meaning |
|---|---|---|---|
| `CORS_ORIGINS` | yes | `["http://localhost:5173"]` | Origins allowed to call the API from a browser. A JSON list. |
| `JWT_SECRET_KEY` | yes | | Signs the login tokens. Changing it signs everyone out. |
| `DATABASE_URL` | yes | `postgresql+psycopg://taskboard:<password>@localhost:5432/taskboard` | Database connection |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | no | `30` (default) | How long a login token is valid |

`CORS_ORIGINS` must list each origin explicitly: `"*"` is rejected at startup. A trailing slash (`http://localhost:5173/`) is removed automatically.

With the full Docker setup, [`compose.yaml`](compose.yaml) sets `DATABASE_URL` and `CORS_ORIGINS` itself, so the values in `backend/.env` are ignored.

### Frontend: `frontend/.env` (optional)

| Variable | Required | Example | Meaning |
|---|---|---|---|
| `VITE_API_URL` | no | `http://localhost:8000` (default) | Address of the API, as seen from the browser |

Vite puts this value into the JavaScript files at build time, so changing it needs a new build. Never put secrets in `VITE_` variables: anyone can read them in the browser.

## Use the API

| Method | Path | Sign-in needed | What it does |
|---|---|---|---|
| `GET` | `/health` | no | Check that the server is running |
| `POST` | `/auth/register` | no | Create an account |
| `POST` | `/auth/login` | no | Get an access token |
| `GET` | `/tasks` | yes | List tasks, newest first |
| `POST` | `/tasks` | yes | Create a task |
| `PATCH` | `/tasks/{task_id}` | yes | Change a task |
| `DELETE` | `/tasks/{task_id}` | yes | Delete a task |

The interactive docs are at http://127.0.0.1:8000/docs in development, or https://api.localhost/docs with the full Docker setup. To use the task routes there, create an account with `POST /auth/register`, click **Authorize**, and enter your email as the `username`.

## Reset the database

The backend creates missing tables when it starts, but it never changes existing ones, and there are no migrations yet. **After changing a model, reset the database. This deletes all users and tasks:**

```sh
docker compose down
docker volume rm taskboard_pgdata
docker compose up -d db --wait
```

Then restart the backend to create the tables again. This keeps Caddy's certificate, unlike `docker compose down -v`.

To look inside the database:

```sh
docker compose exec db sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

`\dt` lists the tables, `\d task` shows one, and `\q` quits.