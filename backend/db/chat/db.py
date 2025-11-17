import os
from sqlmodel import Session, create_engine, SQLModel
from dotenv import load_dotenv
from loguru import logger
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker

load_dotenv()

DB_USER = os.getenv("CHAT_DB_CONNECT_USER")
DB_HOST = os.getenv("CHAT_DB_CONNECT_HOST")
DB_PASSWORD = os.getenv("CHAT_DB_CONNECT_PASSWORD")
DATABASE_URL = f"postgresql+psycopg://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:6543/postgres?sslmode=require"

engine = create_engine(DATABASE_URL, echo=True)
async_engine = create_async_engine(DATABASE_URL, echo=True)
async_session = sessionmaker(
    async_engine, 
    expire_on_commit=False, 
    class_=AsyncSession
)

async def get_db_session() -> AsyncSession:
    logger.info("initiate Supabase Async Session - Chat DB")
    async with async_session() as session:
        yield session
# def get_db_session():
#     logger.info("initiate Supabase Session - Chat DB")
#     with Session(engine) as session:
#         yield session

def init_db():
    logger.info("initiate SQLModel - Chat DB")
    SQLModel.metadata.create_all(engine)
