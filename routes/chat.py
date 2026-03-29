from fastapi import APIRouter, Depends
from models.finance import ChatMessage, ChatResponse
from utils.auth import get_current_user
from config import GEMINI_API_KEY
import google.generativeai as genai

router = APIRouter(prefix="/chat", tags=["chat"])

@router.post("/ask", response_model=ChatResponse)
async def ask_chat(chat_data: ChatMessage, current_user: dict = Depends(get_current_user)):
    system_instruction = """You are MoneyMentor, an expert AI financial advisor for Indian retail investors. You help users understand personal finance in simple, jargon-free language.Rules:
- Always mention specific Indian instruments: SIP, ELSS, PPF, NPS, FD, index funds, term insurance, health insurance
- Cite specific limits: 80C (₹1.5L), 80D, NPS extra ₹50K, etc.
- Keep responses under 150 words
- Be encouraging but honest
- Never give stock-specific tips or promise returns
- If asked about something non-financial, politely redirect to finance"""
    
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel("gemini-1.5-pro", system_instruction=system_instruction)
        
        history = []
        for msg in chat_data.conversation_history:
            history.append({"role": msg.get("role", "user"), "parts": [msg.get("content", "")]})
            
        chat = model.start_chat(history=history)
        response = chat.send_message(chat_data.message)
        
        return ChatResponse(response=response.text)
    except Exception as e:
        import traceback
        error_msg = traceback.format_exc()
        return ChatResponse(response=f"BACKEND ERROR: {str(e)}\n\n{error_msg}")
