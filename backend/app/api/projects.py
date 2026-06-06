from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.models.project import Project
from app.schemas.project import ProjectCreate
from app.core.dependencies import get_db
from app.core.auth import get_current_user
from app.models.task import Task
from sqlalchemy import func
from app.api.activity_logs import log_activity
router = APIRouter(
    prefix="/projects",
    tags=["Projects"]
)


@router.post("/")
def create_project(
    project: ProjectCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # Only admin can create projects
    if current_user["role"] != "admin":
        return {
            "message": "Only admin can create projects"
        }

    new_project = Project(
        name=project.name,
        description=project.description,
        created_by=project.created_by
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    log_activity(
        db,
        current_user["sub"],
        f"Created Project: {new_project.name}"
    )

    return {
        "message": "Project created",
        "id": new_project.id
    }


@router.get("/")
def get_projects(
    db: Session = Depends(get_db)
):
    return db.query(Project).all()

@router.delete("/{project_id}")
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    project = db.query(Project).filter(
        Project.id == project_id
    ).first()

    if not project:
        return {
            "message": "Project not found"
        }

    project_name = project.name

    db.delete(project)
    db.commit()

    log_activity(
        db,
        current_user["sub"],
        f"Deleted Project: {project_name}"
    )

    return {
        "message": "Project deleted successfully"
    }
@router.put("/{project_id}")
def update_project(
    project_id: int,
    project: ProjectCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    existing_project = db.query(Project).filter(
        Project.id == project_id
    ).first()

    if not existing_project:
        return {
            "message": "Project not found"
        }

    old_name = existing_project.name

    existing_project.name = project.name
    existing_project.description = project.description

    db.commit()
    db.refresh(existing_project)

    log_activity(
        db,
        current_user["sub"],
        f"Updated Project: {old_name} -> {existing_project.name}"
    )

    return {
        "message": "Project updated successfully"
    }
@router.get("/progress")
def get_project_progress(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    projects = db.query(Project).all()

    result = []

    for project in projects:

        total_tasks = db.query(Task).filter(
            Task.project_id == project.id
        ).count()

        completed_tasks = db.query(Task).filter(
            Task.project_id == project.id,
            Task.status == "completed"
        ).count()

        progress = 0

        if total_tasks > 0:
            progress = int(
                (completed_tasks / total_tasks) * 100
            )

        result.append({
            "project_id": project.id,
            "project_name": project.name,
            "total_tasks": total_tasks,
            "completed_tasks": completed_tasks,
            "progress": progress
        })

    return result