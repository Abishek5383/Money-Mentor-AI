from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import connect_db
from routes import auth, health_score, fire_planner, chat

app = FastAPI(title="MoneyMentor AI", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True
)

app.include_router(auth.router)
app.include_router(health_score.router)
app.include_router(fire_planner.router)
app.include_router(chat.router)

@app.on_event("startup")
async def startup_event():
    await connect_db()

@app.get("/")
async def root():
    return {"status": "MoneyMentor AI is running", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
