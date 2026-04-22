from fastapi import FastAPI
from app.database import Base, engine
from fastapi.middleware.cors import CORSMiddleware
from app.models import user, role, permission, role_permission
import app.modules.website.models

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
print(Base.metadata.tables.keys())
Base.metadata.create_all(bind=engine)
from app.modules.auth.routes import router as auth_router
from app.modules.admin.routes import router as admin_router

app.include_router(auth_router)
app.include_router(admin_router)
