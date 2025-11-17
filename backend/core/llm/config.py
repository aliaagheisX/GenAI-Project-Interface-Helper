import os
from enum import Enum
from typing import Optional
from pydantic import BaseModel, Field
from dotenv import load_dotenv


class LLMProvider(str, Enum):
    """Supported LLM providers"""
    GROQ = "groq"
    OPENAI = "openai"


class LLMConfig(BaseModel):
    """Configuration for LLM providers"""
    
    provider: LLMProvider = Field( default=LLMProvider.GROQ, description="The LLM provider to use")
    
    base_url: Optional[str] = Field(
        default=None,
        description="API Base URL (optional, only needed for custom endpoints)"
    )

    api_key: Optional[str] = Field(
        default=None,
        description="API key"
    )
    
    model_name: str = Field( default="llama-3.1-70b-versatile", description="model name")
    
    # Common configuration
    temperature: float = Field(
        default=0.7,
        ge=0.0,
        le=2.0,
        description="Temperature for generation"
    )
    
    max_tokens: Optional[int] = Field(
        default=None,
        description="Maximum tokens to generate"
    )
    
    reasoning_effort: Optional[str] = Field(
        default=None,
        description="Effort using for reasoning in reasoning models [low - medium - high]"
    )
    