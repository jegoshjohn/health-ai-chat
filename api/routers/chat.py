from fastapi import APIRouter, Query
from fastapi.responses import StreamingResponse
from ..models import Request
from ..services.chat_service import chat_service
from ..utils.prompt import convert_to_openai_messages

router = APIRouter(prefix="/api", tags=["chat"])


@router.post("/chat")
async def handle_chat_data(request: Request, protocol: str = Query('data')):
    """Handle chat requests and stream responses"""
    messages = request.messages
    openai_messages = convert_to_openai_messages(messages)
    response = StreamingResponse(chat_service.stream_text(openai_messages, protocol))
    response.headers['x-vercel-ai-data-stream'] = 'v1'
    return response
