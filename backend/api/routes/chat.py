from fastapi import APIRouter, Depends
from sqlmodel import Session, delete
from typing import List
from pydantic import BaseModel

from db.chat.models import Chat, Message, MessageRoles
from db.chat.db import get_db_session
from api.services.chat import ChatService

router = APIRouter(prefix="/api/chats", tags=["chats"])


class CreateChatRequest(BaseModel):
    title: str | None = None


class CreateMessageRequest(BaseModel):
    content: str

@router.post("/", response_model=Chat)
async def create_chat( request: CreateChatRequest, db: Session = Depends(get_db_session)):
    """Create a new chat"""
    return await ChatService.create_chat(db, request.title)

@router.delete("/{chat_id}")
async def delete_chat(chat_id: int, db: Session = Depends(get_db_session)):
    """Create a new chat"""
    await ChatService.delete_chat(db, chat_id)
    return {"detail": "success"}


@router.get("/", response_model=List[Chat])
async def get_all_chats(db: Session = Depends(get_db_session)):
    """Get all chats"""
    return await ChatService.get_all_chats(db)


@router.get("/{chat_id}/messages", response_model=List[Message])
async def get_chat_messages(chat_id: int, db: Session = Depends(get_db_session)):
    """Get all messages for a specific chat"""
    return await ChatService.get_chat_messages(db, chat_id)


@router.post("/{chat_id}/messages", response_model=Message)
async def create_message(
    chat_id: int,
    request: CreateMessageRequest,
    db: Session = Depends(get_db_session)
):
    """Create a new message in a chat"""
    return await ChatService.create_message(db, chat_id, request.content)
