import os
from pathlib import Path
from typing import Generator
from dotenv import load_dotenv
from core.llm.config import LLMConfig
from core.llm.factory import LLMFactory
from core.constants import PROMPTS_DIR
import asyncio
load_dotenv()


DEFAULT_LLM_CONFIG = LLMConfig(
    api_key=os.getenv("GROQ_API_KEY"), 
    model_name="moonshotai/kimi-k2-instruct-0905", 
    reasoning_effort=None
)

class SimpleAgent:
    def __init__(self, 
                 llm_config: LLMConfig = DEFAULT_LLM_CONFIG, 
                 system_prompt_path: Path = PROMPTS_DIR / "simple_system_prompt.txt"):
        """Initalizing Agent with LLM configuration and System Prompt

        Args:
            llm_config (LLMConfig): configuration for llm client
            system_prompt_path (Path): path to system prompt
        """
        self.llm = LLMFactory.create(llm_config)
        
        self.system_prompt = {"role": "system", "content": ""}
        if system_prompt_path.exists():
            self.system_prompt['content'] = system_prompt_path.read_text(encoding="utf-8")
        else:
            raise FileNotFoundError(f"System Prompt for {__class__.__name__} Not Found @ {system_prompt_path}")
        

    def _extract_thinking_from_llm_response(self, chunk: dict):
        """ Simple utility to extract thinking from different reasoning clients """
        if "thinking" in chunk.additional_kwargs:
            return chunk.additional_kwargs["thinking"]
        elif "reasoning" in chunk.additional_kwargs:
            return chunk.additional_kwargs["reasoning"]
        elif "reasoning_content" in chunk.additional_kwargs:
            return chunk.additional_kwargs["reasoning_content"]
        return None
    
    async def stream(self, chat_history_messages: list[dict]) -> Generator[dict, None, None]:
        """
        Streams responses from the agent and aggregates the final result.

        Args:
            chat_history_messages (list): List of chat history messages.

        Returns:
            Generator yielding assistant or thinking messages
        """
        messages = [self.system_prompt] + chat_history_messages

        async for chunk in self.llm.astream(messages):
            if chunk.content:
                yield {
                    "role": "assistant",
                    "content": chunk.content
                }

            thinking = self._extract_thinking_from_llm_response(chunk)
            if thinking:
                yield {
                    "role": "thinking",
                    "content": thinking
                }

    def __str__(self):
        return f"SimpleAgent (llm={self.llm})"
    
if __name__ == "__main__":
    agent = SimpleAgent()
    print(agent)
    
    chat_history = [
        {
            "role": "human",
            "content": "what's playwight"
        },
        {
            "role": "assistant",
            "content": "Playwright is an open-source automation framework for end-to-end testing of web applications. It allows you to write scripts to automate browser actions across multiple browsers like Chromium, Firefox, and WebKit. Playwright is commonly used for testing user interfaces and interactions in web development."
        },
        {
            "role": "human",
            "content": "what's MCP"
        }
    ]
    
    async def run_stream():
        async for chunk in agent.stream(chat_history):
            print(chunk)
    
    asyncio.run(run_stream())