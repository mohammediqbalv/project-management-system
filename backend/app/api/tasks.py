from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Optional

from app.models.task import Task
from app.schemas.task import TaskCreate, TaskStatusUpdate
from app.core.dependencies import get_db
from app.core.auth import get_current_user
from app.api.activity_logs import log_activity

router = APIRouter(
    prefix="/tasks",
    tags=["Tasks"]
)


@router.post("/")
def create_task(
    task: TaskCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    new_task = Task(
        title=task.title,
        description=task.description,
        project_id=task.project_id,
        assigned_to=task.assigned_to,
        due_date=task.due_date
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    log_activity(
        db,
        current_user["sub"],
        f"Created Task: {new_task.title}"
    )

    return {
        "message": "Task created",
        "id": new_task.id
    }


@router.get("/")
def get_tasks(
    status: Optional[str] = None,
    project_id: Optional[int] = None,
    assigned_to: Optional[int] = None,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    query = db.query(Task)

    if status:
        query = query.filter(Task.status == status)

    if project_id:
        query = query.filter(Task.project_id == project_id)

    if assigned_to:
        query = query.filter(Task.assigned_to == assigned_to)

    return query.all()


@router.put("/{task_id}/status")
def update_task_status(
    task_id: int,
    data: TaskStatusUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    if not task:
        return {
            "message": "Task not found"
        }

    old_status = task.status

    task.status = data.status

    db.commit()

    log_activity(
        db,
        current_user["sub"],
        f"Updated Task Status: {task.title} ({old_status} -> {data.status})"
    )

    return {
        "message": "Task status updated"
    }


@router.put("/{task_id}")
def update_task(
    task_id: int,
    task: TaskCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    existing_task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    if not existing_task:
        return {
            "message": "Task not found"
        }

    old_title = existing_task.title

    existing_task.title = task.title
    existing_task.description = task.description
    existing_task.project_id = task.project_id
    existing_task.assigned_to = task.assigned_to
    existing_task.due_date = task.due_date

    db.commit()
    db.refresh(existing_task)

    log_activity(
        db,
        current_user["sub"],
        f"Updated Task: {old_title} -> {existing_task.title}"
    )

    return {
        "message": "Task updated successfully"
    }


@router.delete("/{task_id}")
def delete_task(
    task_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    if not task:
        return {
            "message": "Task not found"
        }

    task_title = task.title

    db.delete(task)
    db.commit()

    log_activity(
        db,
        current_user["sub"],
        f"Deleted Task: {task_title}"
    )

    return {
        "message": "Task deleted successfully"
    }
@router.get("/my-tasks")
def get_my_tasks(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    from app.models.user import User

    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not user:
        return []

    tasks = db.query(Task).filter(
        Task.assigned_to == user.id
    ).all()

    return tasks