from itertools import count

fake_task_list = [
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


def create_task(data):
    task = {"id": next(task_ids), "done": False, **data.model_dump()}
    fake_task_list.append(task)
    return task
