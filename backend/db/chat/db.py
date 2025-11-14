import os
from sqlmodel import Session, create_engine, SQLModel
from dotenv import load_dotenv
from loguru import logger

load_dotenv()

DB_USER = os.getenv("CHAT_DB_CONNECT_USER")
DB_HOST = os.getenv("CHAT_DB_CONNECT_HOST")
DB_PASSWORD = os.getenv("CHAT_DB_CONNECT_PASSWORD")
DATABASE_URL = f"postgresql+psycopg2://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:6543/postgres?sslmode=require"

engine = create_engine(DATABASE_URL, echo=True)

def get_db_session():
    logger.info("initiate Supabase Session - Chat DB")
    with Session(engine) as session:
        yield session

def init_db():
    logger.info("initiate SQLModel - Chat DB")
    SQLModel.metadata.create_all(engine)
