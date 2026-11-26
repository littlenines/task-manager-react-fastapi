from fastapi import FastAPI, status

app = FastAPI(title="Taskboard API")

@app.get('/health', status_code=status.HTTP_200_OK)
def get_health():
    return {"status": "ok"}