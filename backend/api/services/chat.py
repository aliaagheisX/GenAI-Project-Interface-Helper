from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select
from sqlalchemy.orm import selectinload
from typing import List
from fastapi import HTTPException

from db.chat.models import Chat, Message, MessageRoles


class ChatService:
    """Async service layer for chat-related operations"""

    @staticmethod
    async def get_all_chats(db: AsyncSession) -> List[Chat]:
        statement = select(Chat)
        result = await db.execute(statement)
        chats = result.scalars().all()
        return chats

    @staticmethod
    async def get_chat_by_id(db: AsyncSession, chat_id: int) -> Chat:
        result = await db.execute(
            select(Chat)
            .where(Chat.id == chat_id)
            .options(selectinload(Chat.messages))   # 👈 EAGER LOAD FIX
        )
        chat = result.scalar_one_or_none()
        if not chat:
            raise HTTPException(status_code=404, detail="Chat not found")
        return chat

    @staticmethod
    async def get_chat_messages(db: AsyncSession, chat_id: int) -> List[Message]:
        await ChatService.get_chat_by_id(db, chat_id)
        statement = select(Message).where(Message.chat_id == chat_id)
        result = await db.execute(statement)
        messages = result.scalars().all()
        return messages

    @staticmethod
    async def create_chat(db: AsyncSession, title: str | None = None) -> Chat:
        chat = Chat(title=title)
        db.add(chat)
        await db.commit()
        await db.refresh(chat)
        return chat

    @staticmethod
    async def delete_chat(db: AsyncSession, chat_id: int) -> None:
        chat = await ChatService.get_chat_by_id(db, chat_id)
        await db.delete(chat)
        await db.commit()

    @staticmethod
    async def create_message(
        db: AsyncSession,
        chat_id: int,
        content: str,
        role: MessageRoles = MessageRoles.HUMAN
    ) -> Message:
        await ChatService.get_chat_by_id(db, chat_id)
        message = Message(chat_id=chat_id, content=content, role=role)
        db.add(message)
        await db.commit()
        await db.refresh(message)
        return message
