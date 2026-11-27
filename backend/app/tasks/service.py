from itertools import count

from fastapi import HTTPException, status

from .schemas import TaskCreate, TaskRead, TaskUpdate

fake_task_list: list[TaskRead] = [
    {
        "id": 1,
        "title": "Read the FastAPI tutorial",
        "project": "Learning",
        "due": None,
        "done": True,
    },
    {
        "id": 2,
        "title": "Read the FastAPI",
        "project": "Learning",
        "due": None,
        "done": True,
    },
    {
        "id": 3,
        "title": "Read the FastAPI third",
        "project": "Learning",
        "due": None,
        "done": True,
    },
]

task_ids = count(start=max((task["id"] for task in fake_task_list), default=0) + 1)


def list_tasks():
    return sorted(fake_task_list, key=lambda task: task["id"], reverse=True)


def create_task(data: TaskCreate):
    task = {"id": next(task_ids), "done": False, **data.model_dump()}
    fake_task_list.append(task)
    return task


def update_task(task_id: int, data: TaskUpdate):
    task = next((task for task in fake_task_list if task["id"] == task_id), None)

    if task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Task not found"
        )

    task.update(data.model_dump(exclude_unset=True))

    return task


def delete_task(task_id: int):
    task = next((task for task in fake_task_list if task["id"] == task_id), None)

    if task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail=f"Task {task_id} not found"
        )

    fake_task_list.remove(task)
