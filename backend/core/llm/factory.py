from typing import Optional
from loguru import logger

from .config import LLMConfig, LLMProvider

from langchain_groq import ChatGroq
from langchain_openai import ChatOpenAI
from langchain_core.language_models.chat_models import BaseChatModel

class LLMFactory:
    """Factory for creating LLM provider instances"""
    
    _providers = {
        LLMProvider.GROQ: ChatGroq,
        LLMProvider.OPENAI: ChatOpenAI,
    }
    
    @classmethod
    def create(cls, config: LLMConfig) -> BaseChatModel:
        """Create an LLM provider instance based on configuration"""
        
        # Build common kwargs
        common_kwargs = {
            "model": config.model_name,
            "api_key": config.api_key,
            "temperature": config.temperature,
        }
        
        # Only include base_url if it's provided and not empty
        if config.base_url and config.base_url.strip():
            common_kwargs["base_url"] = config.base_url
        
        # Only include max_tokens if it's provided
        if config.max_tokens is not None:
            common_kwargs["max_tokens"] = config.max_tokens
        
        if config.provider == LLMProvider.GROQ:
            # Groq-specific kwargs
            groq_kwargs = common_kwargs.copy()
            
            # Only include reasoning_effort if provided
            if config.reasoning_effort:
                groq_kwargs["reasoning_format"] = "parsed"
                groq_kwargs["reasoning_effort"] = config.reasoning_effort
            
            return ChatGroq(**groq_kwargs)

        if config.provider == LLMProvider.OPENAI:
            return ChatOpenAI(**common_kwargs)
        
        # Fallback error if provider not found
        raise ValueError(f"Unsupported LLM provider: {config.provider}")


if __name__ == "__main__":
    import os
    from dotenv import load_dotenv
    from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
    
    load_dotenv()

    client = LLMFactory.create(LLMConfig(
        api_key=os.getenv("GROQ_API_KEY"),
        model_name="openai/gpt-oss-20b"
    ))
    
    system_prompt = "You are an Expert QA Engineer"
    prompt = "hello, you are a QA engineer. Help me explain how to use playwight mcp servre"

    # ----------------- Try Different Ways of sending Message -----------------    
    # messages = [
    #     ("system", system_prompt),
    #     ("human", prompt)
    # ]
    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "human", "content": prompt},
    ]
    
    # messages = [
    #     SystemMessage(system_prompt),
    #     HumanMessage(prompt),
    # ]

    print(client.invoke(messages))