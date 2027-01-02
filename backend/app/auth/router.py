from typing import Annotated

from fastapi import APIRouter, Depends, status
from fastapi.security import OAuth2PasswordRequestForm

from app.core.db import SessionDep

from .schemas import UserLoginResponse, UserRegister, UserRegisterResponse
from .service import create_user, get_user

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UserRegisterResponse, status_code=status.HTTP_201_CREATED)
def user_register(data: UserRegister, session: SessionDep):
    return create_user(session, data)


@router.post("/login", response_model=UserLoginResponse, status_code=status.HTTP_200_OK)
def user_login(data: Annotated[OAuth2PasswordRequestForm, Depends()], session: SessionDep):
    return get_user(session, data)