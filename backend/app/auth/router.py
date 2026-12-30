from itertools import count
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm

from .schemas import UserLogin, UserLoginResponse, UserRegister, UserRegisterResponse
from .security import create_access_token, hash_password, verify_password

router = APIRouter(prefix="/auth", tags=["auth"])

fake_user_list: list[dict] = []
user_id = count(start=1)

@router.post("/register", response_model=UserRegisterResponse, status_code=status.HTTP_201_CREATED)
def user_register(data: UserRegister):
    email = data.email.lower()
    current_password = data.password.get_secret_value()
    confirm_password = data.confirm_password.get_secret_value()

    if current_password != confirm_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password and Confirm password don't match",
        )

    if any(user["email"] == email for user in fake_user_list):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered",
        )
    
    hashed_password = hash_password(data.password.get_secret_value())

    user = {
        "id": next(user_id),
        "name": data.name,
        "email": email,
        "hashed_password": hashed_password,
    }

    fake_user_list.append(user)
    return user

@router.post("/login", response_model=UserLoginResponse, status_code=status.HTTP_200_OK)
def user_login(data: Annotated[OAuth2PasswordRequestForm, Depends()]):
    email = data.username.strip().lower()
    password = data.password.strip()

    user = next((user for user in fake_user_list if user["email"] == email), None)

    if user is None or not verify_password(password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    return {"access_token": create_access_token(user["id"])}