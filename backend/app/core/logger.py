from app.models.activity_log import ActivityLog


def log_activity(
    db,
    user_name,
    action
):
    log = ActivityLog(
        user_name=user_name,
        action=action
    )

    db.add(log)
    db.commit()