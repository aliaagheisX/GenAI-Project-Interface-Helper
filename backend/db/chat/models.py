from enum import Enum
from typing import Optional, List
from datetime import datetime, timezone
from sqlmodel import SQLModel, Field, Relationship


class MessageRoles(str, Enum):
    HUMAN = "human"
    AI = "assistant"
    TOOL = "tool"
    THINKING = "thinking"


class Message(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    role: MessageRoles
    content: str
    title: Optional[str] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    # relationship to Chat
    chat_id: Optional[int] = Field(default=None, foreign_key="chat.id")
    chat: Optional["Chat"] = Relationship(back_populates="messages")


class Chat(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: Optional[str] = None

    messages: List[Message] = Relationship(back_populates="chat")
