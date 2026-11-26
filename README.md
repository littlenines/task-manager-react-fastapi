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
