from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str
    age: int
    monthly_income: float
    monthly_expenses: float

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    age: int
    monthly_income: float
    monthly_expenses: float
    health_score: Optional[dict] = None
    fire_plan: Optional[dict] = None
    created_at: datetime
