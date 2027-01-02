from fastapi import HTTPException, status
from sqlalchemy.exc import IntegrityError
from sqlmodel import Session, select

from .models import User
from .schemas import UserLogin, UserRegister
from .security import create_access_token, hash_password, verify_password


def get_user_by_email(session: Session, email: str):
    return session.exec(select(User).where(User.email == email)).first()


def create_user(session: Session, data: UserRegister):
    email = data.email.lower()
    current_password = data.password.get_secret_value()
    confirm_password = data.confirm_password.get_secret_value()

    if current_password != confirm_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password and Confirm password don't match",
        )

    hashed_password = hash_password(data.password.get_secret_value())

    user = User(
        name=data.name,
        email=email,
        hashed_password=hashed_password,
    )

    session.add(user)

    try:
        session.commit()
    except IntegrityError:
        session.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered",
        )

    session.refresh(user)
    return user


def get_user(session: Session, data: UserLogin):
    email = data.username.strip().lower()
    password = data.password.strip()

    user = get_user_by_email(session, email)

    if user is None or not verify_password(password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    return {"access_token": create_access_token(user.id)}
