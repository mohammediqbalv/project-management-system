from pydantic import BaseModel
from datetime import datetime


class ActivityLogResponse(BaseModel):
    id: int
    user_name: str
    action: str
    created_at: datetime

    class Config:
        from_attributes = True