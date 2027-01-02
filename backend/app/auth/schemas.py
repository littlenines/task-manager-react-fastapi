from pydantic import BaseModel, ConfigDict, EmailStr, Field, SecretStr

INPUT_CONFIG = ConfigDict(str_strip_whitespace=True, extra="ignore")


class UserRegister(BaseModel):
    model_config = INPUT_CONFIG

    name: str = Field(min_length=1)
    email: EmailStr
    password: SecretStr = Field(min_length=8, max_length=128)
    confirm_password: SecretStr = Field(min_length=8, max_length=128)

class UserRegisterResponse(BaseModel):
    id: int
    name: str
    email: EmailStr

class UserLogin(BaseModel):
    model_config = INPUT_CONFIG

    email: EmailStr
    password: SecretStr = Field(min_length=8, max_length=128)

class UserLoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"