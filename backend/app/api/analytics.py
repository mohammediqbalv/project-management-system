from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.dependencies import get_db
from app.core.auth import get_current_user

from app.models.user import User
from app.models.project import Project
from app.models.task import Task

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get("/dashboard")
def dashboard_analytics(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    total_users = db.query(User).count()

    total_projects = db.query(Project).count()

    total_tasks = db.query(Task).count()

    completed_tasks = db.query(Task).filter(
        Task.status == "completed"
    ).count()

    pending_tasks = db.query(Task).filter(
        Task.status != "completed"
    ).count()

    completion_rate = 0

    if total_tasks > 0:
        completion_rate = round(
            (completed_tasks / total_tasks) * 100,
            2
        )

    return {
        "total_users": total_users,
        "total_projects": total_projects,
        "total_tasks": total_tasks,
        "completed_tasks": completed_tasks,
        "pending_tasks": pending_tasks,
        "completion_rate": completion_rate
    }


@router.get("/top-developers")
def top_developers(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    developers = db.query(User).all()

    result = []

    for dev in developers:

        total_tasks = db.query(Task).filter(
            Task.assigned_to == dev.id
        ).count()

        completed_tasks = db.query(Task).filter(
            Task.assigned_to == dev.id,
            Task.status == "completed"
        ).count()

        if total_tasks == 0:
            continue

        completion_rate = round(
            (completed_tasks / total_tasks) * 100,
            2
        )

        result.append({
            "name": dev.name,
            "email": dev.email,
            "total_tasks": total_tasks,
            "completed_tasks": completed_tasks,
            "completion_rate": completion_rate
        })

    result.sort(
        key=lambda x: x["completed_tasks"],
        reverse=True
    )

    return result[:10]