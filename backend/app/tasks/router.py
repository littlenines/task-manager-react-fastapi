from fastapi import APIRouter, status

from .schemas import TaskRead
from .service import list_tasks

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("", response_model=list[TaskRead], status_code=status.HTTP_200_OK)
def task_read():
    return list_tasks()
