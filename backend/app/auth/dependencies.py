from typing import Annotated

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from app.core.config import get_settings
from app.core.db import SessionDep

from .models import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_current_user(token: Annotated[str, Depends(oauth2_scheme)], session: SessionDep):
    unauthorized = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired token",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(token, get_settings().jwt_secret_key, algorithms=["HS256"])
    except jwt.InvalidTokenError:
        raise unauthorized

    user_id = int(payload["sub"])
    user = session.get(User, user_id)

    if user is None:
        raise unauthorized

    return user