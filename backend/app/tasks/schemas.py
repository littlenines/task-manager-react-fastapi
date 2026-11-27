from datetime import date

from pydantic import MISSING, BaseModel, ConfigDict, Field

# extra="ignore": unknown fields in the request body are dropped, not rejected
# with 422, so clients sending extra data (e.g. a stale "id") still work.
INPUT_CONFIG = ConfigDict(str_strip_whitespace=True, extra="ignore")


class TaskCreate(BaseModel):
    model_config = INPUT_CONFIG

    title: str = Field(min_length=1, max_length=200)
    project: str = Field(default="Learning", min_length=1, max_length=50)
    due: date | None = None


class TaskUpdate(BaseModel):
    model_config = INPUT_CONFIG

    title: str | MISSING = Field(default=MISSING, min_length=1, max_length=200)
    project: str | MISSING = Field(default=MISSING, min_length=1, max_length=50)
    due: date | None | MISSING = MISSING
    done: bool | MISSING = MISSING


class TaskRead(BaseModel):
    id: int
    title: str = Field(min_length=1, max_length=200)
    project: str = Field(min_length=1, max_length=50)
    due: date | None
    done: bool
