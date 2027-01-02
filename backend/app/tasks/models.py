from datetime import date

from sqlmodel import Field, SQLModel


class Task(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    title: str = Field(max_length=200)
    project: str = Field(max_length=50)
    due: date | None = None
    done: bool = False