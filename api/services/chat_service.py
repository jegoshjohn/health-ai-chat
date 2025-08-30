import json
from typing import List, Generator
from openai import OpenAI
from openai.types.chat.chat_completion_message_param import ChatCompletionMessageParam
from ..config import settings


class ChatService:
    """Service for handling OpenAI chat interactions"""
    
    def __init__(self):
        self.client = OpenAI(api_key=settings.OPENAI_API_KEY)
    
    def stream_text(
        self, 
        messages: List[ChatCompletionMessageParam], 
        protocol: str = 'data'
    ) -> Generator[str, None, None]:
        """Stream text responses from OpenAI"""
        stream = self.client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": settings.HEALTH_ASSISTANT_PROMPT,
                },
                *messages
            ],
            model=settings.OPENAI_MODEL,
            stream=True,
        )

        for chunk in stream:
            for choice in chunk.choices:
                if choice.finish_reason == "stop":
                    continue
                
                response = '0:{text}\n'.format(text=json.dumps(choice.delta.content))
                yield response

            if chunk.choices == []:
                usage = chunk.usage
                response = 'e:{{"finishReason":"stop","usage":{{"promptTokens":{prompt},"completionTokens":{completion}}},"isContinued":false}}\n'.format(
                    prompt=usage.prompt_tokens,
                    completion=usage.completion_tokens
                )
                yield response


# Global chat service instance
chat_service = ChatService()
