from fastapi import APIRouter, Depends, status

from app.auth.dependencies import get_current_user

from .schemas import TaskCreate, TaskRead, TaskUpdate
from .service import create_task, delete_task, list_tasks, update_task

router = APIRouter(prefix="/tasks", tags=["tasks"], dependencies=[Depends(get_current_user)])


@router.get("", response_model=list[TaskRead], status_code=status.HTTP_200_OK)
def task_read():
    return list_tasks()


@router.post("", response_model=TaskRead, status_code=status.HTTP_201_CREATED)
def task_create(data: TaskCreate):
    return create_task(data)


@router.patch("/{task_id}", response_model=TaskRead, status_code=status.HTTP_200_OK)
def task_update(task_id: int, data: TaskUpdate):
    return update_task(task_id, data)


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def task_delete(task_id: int):
    return delete_task(task_id)