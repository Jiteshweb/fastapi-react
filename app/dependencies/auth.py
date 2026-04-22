from fastapi import Depends, HTTPException, status
from jose import jwt, JWTError
from fastapi.security import OAuth2PasswordBearer
from app.core.config import (
    SECRET_KEY,
    ALGORITHM,
)
from app.models.user import User
from sqlalchemy.orm import Session
from app.database import get_db

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")


def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("sub")

        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")

        return {"user_id": user_id}

    except JWTError:
        raise HTTPException(status_code=401, detail="Token expired or invalid")
    
    
def require_permission(permission_name: str):
    def checker(user=Depends(get_current_user), db: Session = Depends(get_db)):
        db_user = db.query(User).filter(User.email == user["user_id"]).first()

        if db_user.is_superadmin:
            return db_user

        permissions = [p.name for p in db_user.role.permissions]

        if permission_name not in permissions:
            raise HTTPException(status_code=403, detail="Permission denied")

        return db_user

    return checker