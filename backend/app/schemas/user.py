from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str


class ProfileUpdate(BaseModel):
    name: str


class ChangePassword(BaseModel):
    current_password: str
    new_password: str