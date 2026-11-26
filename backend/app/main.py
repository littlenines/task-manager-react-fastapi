from fastapi import FastAPI, status

from app.tasks.router import router as tasks_router

app = FastAPI(title="Taskboard API")

app.include_router(tasks_router)


@app.get("/health", status_code=status.HTTP_200_OK)
def get_health():
    return {"status": "ok"}
