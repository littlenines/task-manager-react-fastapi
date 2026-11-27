from fastapi import APIRouter, status

from .schemas import TaskCreate, TaskRead
from .service import create_task, list_tasks

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("", response_model=list[TaskRead], status_code=status.HTTP_200_OK)
def task_read():
    return list_tasks()

@router.post("", response_model=TaskRead, status_code=status.HTTP_201_CREATED)
def task_create(data: TaskCreate):
    return create_task(data)