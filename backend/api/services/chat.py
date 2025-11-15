from sqlmodel import Session, select
from typing import List
from fastapi import HTTPException

from db.chat.models import Chat, Message, MessageRoles


class ChatService:
    """Service layer for chat-related operations"""
    
    @staticmethod
    def get_all_chats(db: Session) -> List[Chat]:
        """Get all chats from the database"""
        statement = select(Chat)
        chats = db.exec(statement).all()
        return chats
    
    @staticmethod
    def get_chat_by_id(db: Session, chat_id: int) -> Chat:
        """Get a chat by its ID"""
        chat = db.get(Chat, chat_id)
        if not chat:
            raise HTTPException(status_code=404, detail="Chat not found")
        return chat
    
    @staticmethod
    def get_chat_messages(db: Session, chat_id: int) -> List[Message]:
        """Get all messages for a specific chat"""
        # First verify the chat exists
        ChatService.get_chat_by_id(db, chat_id)
        
        # Get all messages for this chat
        statement = select(Message).where(Message.chat_id == chat_id)
        messages = db.exec(statement).all()
        return messages
    
    @staticmethod
    def create_chat(db: Session, title: str | None = None) -> Chat:
        """Create a new chat"""
        chat = Chat(title=title)
        db.add(chat)
        db.commit()
        db.refresh(chat)
        return chat
    
    @staticmethod
    def delete_chat(db: Session, chat_id: int) -> Chat:
        """Delete a chat"""
        chat = ChatService.get_chat_by_id(db, chat_id)
        db.delete(chat)
        db.commit()

    @staticmethod
    def create_message(db: Session, chat_id: int, content: str, role: MessageRoles = MessageRoles.HUMAN) -> Message:
        """Create a new message in a chat"""
        # First verify the chat exists
        ChatService.get_chat_by_id(db, chat_id)
        
        # Create the message
        message = Message(
            chat_id=chat_id,
            content=content,
            role=role
        )
        db.add(message)
        db.commit()
        db.refresh(message)
        return message
    
