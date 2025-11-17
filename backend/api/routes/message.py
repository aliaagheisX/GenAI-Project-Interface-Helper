import json
from pydantic import BaseModel
from sqlmodel import Session
from collections import defaultdict
from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse

from db.chat.db import get_db_session
from db.chat.models import MessageRoles
from api.services.chat import ChatService
from core.agents.simple_agent import SimpleAgent
from loguru import logger

router = APIRouter(prefix="/api/chats", tags=["messages"])

def get_simple_agent():
    return SimpleAgent()

class CreateMessageRequest(BaseModel):
    content: str

@router.post("/{chat_id}/messages/stream", response_model=None)
async def stream_message(
    chat_id: int,
    request: CreateMessageRequest,
    db: Session = Depends(get_db_session),
    agent: SimpleAgent = Depends(get_simple_agent),
):
    content = request.content
    # Save user message
    await ChatService.create_message(
        db=db,
        chat_id=chat_id,
        content=content,
        role=MessageRoles.HUMAN,
    )

    # Get chat history
    chat = await ChatService.get_chat_by_id(db, chat_id)
    # NOTE: skip tools now till we setup it
    history = [{"role": msg.role.value, "content": msg.content} for msg in chat.messages if msg.role in [MessageRoles.HUMAN, MessageRoles.AI]]
    final_messages = defaultdict(str)
    

    async def event_generator():
        try:
            # STREAM LLM TOKENS
            async for chunk in agent.stream(history):
                final_messages[chunk["role"]] += chunk["content"]

                yield f"data: {json.dumps(chunk)}\n\n"

            # AFTER STREAM FINISHES — save messages
            for role, value in final_messages.items():
                await ChatService.create_message(
                    db=db,
                    chat_id=chat_id,
                    content=value,
                    role=MessageRoles(role),
                )
        except Exception as err:
            logger.error(err)

        yield "data: [DONE]\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")
