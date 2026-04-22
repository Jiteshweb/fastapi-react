from fastapi import APIRouter, Depends, HTTPException, status, Request, Response
from sqlalchemy.orm import Session
from jose import jwt, JWTError

from app.database import SessionLocal
from app.modules.auth import schemas, service
from app.core.security import create_access_token, create_refresh_token,verify_password
from app.core.config import SECRET_KEY, ALGORITHM
from fastapi import Depends
from app.dependencies.auth import oauth2_scheme
blacklisted_tokens = set()
router = APIRouter(prefix="/auth", tags=["Auth"])
from app.database import get_db



@router.post("/register")
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    new_user = service.create_user(db, user)

    if not new_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User registration failed"
        )

    return {
        "status": True,
        "message": "User registered successfully"
    }


@router.post("/login")
def login(user: schemas.UserLogin, db: Session = Depends(get_db), response: Response = None):
    db_user = service.get_user(db, user.email)

    if not db_user or not verify_password(user.password,db_user.password):
        raise HTTPException(status_code=400, detail="Invalid credentials")

    access = create_access_token({"sub": db_user.email})
    refresh = create_refresh_token({"sub": db_user.email})
    response.set_cookie(
        key="refresh_token",
        value=refresh,
        httponly=True,
        secure=False,  # production me True
        samesite="lax"
    )
    return {
        "access": access,
        "refresh": refresh,
        "user": db_user,
    }

@router.post("/refresh")
def refresh_token(request: Request):
    refresh_token = request.cookies.get("refresh_token")

    if not refresh_token:
        raise HTTPException(status_code=401, detail="No refresh token")

    try:
        payload = jwt.decode(refresh_token, SECRET_KEY, algorithms=[ALGORITHM])
        email = payload.get("sub")

        new_access = create_access_token({"sub": email})

        return {"access": new_access}

    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid refresh token")
    
    
@router.post("/logout")
def logout(response: Response, token: str = Depends(oauth2_scheme)):
    blacklisted_tokens.add(token)

    response.delete_cookie("refresh_token")

    return {"message": "Logged out"}