from fastapi import APIRouter, Depends
from models.finance import FIREInput, FIREOutput
from utils.auth import get_current_user
from database import get_database
from config import gemini_model
import json
import re

router = APIRouter(prefix="/fire-planner", tags=["fire-planner"])

def parse_json(text: str) -> dict:
    text = re.sub(r'^```json\s*', '', text, flags=re.MULTILINE)
    text = re.sub(r'^```\s*', '', text, flags=re.MULTILINE)
    try:
        return json.loads(text.strip())
    except json.JSONDecodeError:
        return {}

@router.post("/generate", response_model=FIREOutput)
async def generate_fire_plan(input_data: FIREInput, current_user: dict = Depends(get_current_user), db = Depends(get_database)):
    system_prompt = """You are an expert Indian Certified Financial Planner (CFP). Create a comprehensive FIRE (Financial Independence Retire Early) plan for an Indian retail investor. Use only Indian financial instruments and regulations.You MUST respond ONLY with valid JSON, no markdown fences, no text outside the JSON. Use this exact structure:
{
"fire_age": <integer age when user achieves financial independence>,
"monthly_sip_needed": <total monthly SIP amount in rupees as number>,
"asset_allocation": {
"equity": <percentage as number 0-100>,
"debt": <percentage as number 0-100>,
"gold": <percentage as number 0-100>,
"emergency": <percentage as number 0-100>
},
"goal_plans": [
{
"goal": "<goal name>",
"target_amount": <rupees as number>,
"years": <integer>,
"monthly_sip": <rupees as number>,
"recommended_instrument": "<e.g. ELSS Mutual Fund, PPF, Index Fund, FD>",
"rationale": "<1 sentence why this instrument suits this goal>"
}
],
"tax_saving_moves": [
"<Specific tax saving action under 80C, 80D, 80CCD, HRA, etc.>"
],
"insurance_gaps": [
"<Specific insurance gap or recommendation>"
],
"ai_summary": "<3-4 sentence personalized summary of the full financial plan>"
}"""
    
    user_prompt = f"""User Age: {current_user['age']}
Monthly Income: {current_user['monthly_income']}
Monthly Expenses: {current_user['monthly_expenses']}
Current Savings: {input_data.current_savings}
Existing Investments: {input_data.existing_investments}
Risk Profile: {input_data.risk_profile}
Goals: {[g.model_dump() for g in input_data.goals]}
"""

    response = gemini_model.generate_content(system_prompt + "\n\n" + user_prompt)
    ai_data = parse_json(response.text)
    
    await db["users"].update_one({"_id": current_user["_id"]}, {"$set": {"fire_plan": ai_data}})
    
    return FIREOutput(**ai_data)
