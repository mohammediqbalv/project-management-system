from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.models.project_member import ProjectMember
from app.schemas.project_member import ProjectMemberCreate
from app.core.dependencies import get_db
from app.core.auth import get_current_user
from app.api.activity_logs import log_activity
from app.models.user import User
from app.models.project import Project

router = APIRouter(
    prefix="/project-members",
    tags=["Project Members"]
)


@router.post("/")
def assign_user_to_project(
    data: ProjectMemberCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Only admin can assign users"
        }

    member = ProjectMember(
        project_id=data.project_id,
        user_id=data.user_id
    )

    db.add(member)
    db.commit()
    db.refresh(member)

    user = db.query(User).filter(
        User.id == data.user_id
    ).first()

    project = db.query(Project).filter(
        Project.id == data.project_id
    ).first()

    log_activity(
        db,
        current_user["sub"],
        f"Assigned {user.name} to project {project.name}"
    )

    return {
        "message": "User assigned successfully",
        "id": member.id
    }


@router.get("/")
def get_assignments(
    db: Session = Depends(get_db)
):
    return db.query(ProjectMember).all()

@router.delete("/{assignment_id}")
def delete_assignment(
    assignment_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    assignment = db.query(
        ProjectMember
    ).filter(
        ProjectMember.id == assignment_id
    ).first()

    if not assignment:
        return {
            "message": "Assignment not found"
        }

    user = db.query(User).filter(
        User.id == assignment.user_id
    ).first()

    project = db.query(Project).filter(
        Project.id == assignment.project_id
    ).first()

    db.delete(assignment)
    db.commit()

    log_activity(
        db,
        current_user["sub"],
        f"Removed {user.name} from project {project.name}"
    )

    return {
        "message": "Assignment deleted successfully"
    }