from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.models.activity_log import ActivityLog
from app.core.dependencies import get_db
from app.core.auth import get_current_user

router = APIRouter(
    prefix="/activity-logs",
    tags=["Activity Logs"]
)


def log_activity(db: Session, user_email: str, action: str):
    """Log activity to the database"""
    activity = ActivityLog(
        user_email=user_email,
        action=action
    )
    db.add(activity)
    db.commit()


@router.get("/")
def get_logs(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    logs = (
        db.query(ActivityLog)
        .order_by(ActivityLog.id.desc())
        .all()
    )

    return logs