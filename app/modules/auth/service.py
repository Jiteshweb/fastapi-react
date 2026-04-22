from app.models.user import User
from app.core.security import hash_password


def create_user(db, data):
    hashed_password = hash_password(data.password)
    roleId = 2
    user = User(
        full_name=data.full_name,
        email=data.email,
        password=hashed_password,
        role_id=roleId,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def get_user(db, email):
    return db.query(User).filter(User.email == email).first()
