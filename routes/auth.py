from fastapi import APIRouter, Depends, HTTPException, status
from datetime import datetime
from models.user import UserRegister, UserLogin, UserResponse
from utils.auth import hash_password, verify_password, create_access_token, get_current_user
from database import get_database

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", response_model=dict)
async def register(user: UserRegister, db = Depends(get_database)):
    existing = await db["users"].find_one({"email": user.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_dict = user.model_dump()
    user_dict["password"] = hash_password(user_dict["password"])
    user_dict["created_at"] = datetime.utcnow()
    user_dict["health_score"] = None
    user_dict["fire_plan"] = None

    result = await db["users"].insert_one(user_dict)
    user_dict["_id"] = result.inserted_id
    user_dict["id"] = str(result.inserted_id)
    
    token = create_access_token(data={"sub": user_dict["email"]})
    return {"access_token": token, "token_type": "bearer", "user": UserResponse(**user_dict)}

@router.post("/login", response_model=dict)
async def login(user: UserLogin, db = Depends(get_database)):
    db_user = await db["users"].find_one({"email": user.email})
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    db_user["id"] = str(db_user["_id"])
    token = create_access_token(data={"sub": db_user["email"]})
    
    return {"access_token": token, "token_type": "bearer", "user": UserResponse(**db_user)}

@router.get("/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return UserResponse(**current_user)
