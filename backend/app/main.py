from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.base import Base
from app.database.database import engine

from app.models import *

from app.api.users import router as user_router
from app.api.projects import router as project_router
from app.api.tasks import router as task_router
from app.api.auth import router as auth_router
from app.api.project_members import router as project_member_router
from app.api.activity_logs import router as activity_log_router
from app.api.analytics import router as analytics_router


# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Project Management API"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "http://127.0.0.1:3002",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth_router)
app.include_router(user_router)
app.include_router(project_router)
app.include_router(task_router)
app.include_router(project_member_router)
app.include_router(activity_log_router)
app.include_router(analytics_router) 
@app.get("/")
def root():
    return {
        "message": "API Running"
    }