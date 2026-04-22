from fastapi import APIRouter, Depends, HTTPException, status, Request, Response
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.role import Role
from app.models.permission import Permission
from app.modules.admin.schemas import RoleCreate,PermissionCreate
from app.models.user import User
# from app.models.role_permission import role_permissions

router = APIRouter(prefix="/admin", tags=["Admin"])
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/roles")
def create_role(data: RoleCreate, db: Session = Depends(get_db)):
    role = Role(name=data.name)
    db.add(role)
    db.commit()
    db.refresh(role)
    return role

@router.get("/get-roles")
def get_roles( db: Session = Depends(get_db)):
    return db.query(Role).all()

@router.post("/permissions")
def create_permission(data:PermissionCreate, db: Session = Depends(get_db)):
    permission = Permission(name=data.name)
    db.add(permission)
    db.commit()
    db.refresh(permission)
    return permission

@router.get("/get-permissions")
def get_permissions( db: Session = Depends(get_db)):
    return db.query(Permission).all()

@router.post("/roles/{role_id}/permissions")
def assign_permission(role_id: int, data: dict, db: Session = Depends(get_db)):
    role = db.query(Role).filter(Role.id == role_id).first()

    permissions = db.query(Permission).filter(
        Permission.id.in_(data["permission_ids"])
    ).all()

    role.permissions = permissions
    db.commit()

    return {"message": "Assigned"}

@router.post("/users/{user_id}/role")
def assign_role(user_id: int, role_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()

    user.role_id = role_id
    db.commit()

    return {"message": "Role assigned"}


@router.get("/roles/{id}")
def get_role(id:int,db: Session = Depends(get_db)):
    role=db.query(Role).filter(Role.id==id).first()
    
    return {
        "id":role.id,
        "name":role.name,
        "permissions":[p.id for p in role.permissions]
    }
    
