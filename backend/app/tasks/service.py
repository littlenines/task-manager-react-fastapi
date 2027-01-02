from fastapi import HTTPException, status
from sqlmodel import Session, select

from .models import Task
from .schemas import TaskCreate, TaskUpdate


def get_task_or_404(session: Session, task_id: int):
    task = session.get(Task, task_id)

    if task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Task not found"
        )

    return task


def list_tasks(session: Session):
    return session.exec(select(Task).order_by(Task.id.desc())).all()


def create_task(session: Session, data: TaskCreate):
    task = Task(**data.model_dump())
    session.add(task)
    session.commit()
    session.refresh(task)
    return task


def update_task(session: Session, task_id: int, data: TaskUpdate):
    task = get_task_or_404(session, task_id)
    task.sqlmodel_update(data.model_dump(exclude_unset=True))
    session.add(task)
    session.commit()
    session.refresh(task)
    return task


def delete_task(session: Session, task_id: int):
    task = get_task_or_404(session, task_id)
    session.delete(task)
    session.commit()
