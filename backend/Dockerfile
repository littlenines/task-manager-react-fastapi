FROM python:3.15.3-slim-trixie
COPY --from=ghcr.io/astral-sh/uv:0.14.0 /uv /bin/
WORKDIR /code

COPY pyproject.toml ./
COPY uv.lock ./

RUN uv sync --locked --no-dev

COPY app ./app
EXPOSE 8000

CMD ["uv", "run", "--no-sync", "fastapi", "run", "app/main.py", "--port", "8000"]
