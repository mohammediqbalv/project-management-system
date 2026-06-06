from app.core.logger import log_activity
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import (
    UserCreate,
    ProfileUpdate,
    ChangePassword
)

from app.core.dependencies import get_db
from app.core.password import (
    hash_password,
    verify_password
)

from app.core.auth import get_current_user

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.post("/")
def create_user(
    user: UserCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Only admin can create users"
        }

    new_user = User(
        name=user.name,
        email=user.email,
        password=hash_password(user.password),
        role=user.role
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    log_activity(
        db,
        current_user["sub"],
        f"Created User: {new_user.name}"
    )

    return {
        "message": "User created successfully",
        "id": new_user.id
    }


@router.get("/")
def get_users(
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    offset = (page - 1) * limit

    users = (
        db.query(User)
        .offset(offset)
        .limit(limit)
        .all()
    )

    return users


@router.get("/me")
def get_my_profile(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not user:
        return {
            "message": "User not found"
        }

    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "role": user.role
    }


@router.put("/profile")
def update_profile(
    data: ProfileUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not user:
        return {
            "message": "User not found"
        }

    user.name = data.name

    db.commit()

    return {
        "message": "Profile updated successfully"
    }


@router.put("/change-password")
def change_password(
    data: ChangePassword,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not user:
        return {
            "message": "User not found"
        }

    if not verify_password(
        data.current_password,
        user.password
    ):
        return {
            "message": "Current password incorrect"
        }

    user.password = hash_password(
        data.new_password
    )

    db.commit()

    return {
        "message": "Password changed successfully"
    }


@router.put("/{user_id}")
def update_user(
    user_id: int,
    user: UserCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    existing_user = db.query(User).filter(
        User.id == user_id
    ).first()

    if not existing_user:
        return {
            "message": "User not found"
        }

    existing_user.name = user.name
    existing_user.email = user.email
    existing_user.role = user.role

    if user.password:
        existing_user.password = hash_password(
            user.password
        )

    db.commit()
    db.refresh(existing_user)

    return {
        "message": "User updated successfully"
    }


@router.delete("/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user["role"] != "admin":
        return {
            "message": "Access denied"
        }

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if not user:
        return {
            "message": "User not found"
        }

    db.delete(user)
    db.commit()

    return {
        "message": "User deleted successfully"
    }