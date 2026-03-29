from motor.motor_asyncio import AsyncIOMotorClient
from config import MONGO_URI

class Database:
    client: AsyncIOMotorClient = None

db = Database()

async def connect_db():
    db.client = AsyncIOMotorClient(MONGO_URI)
    print("Connected to MongoDB")

def get_database():
    return db.client.get_default_database(default="moneymenter_db") if db.client else None
