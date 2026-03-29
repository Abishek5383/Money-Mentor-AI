from fastapi import APIRouter, Depends
from models.finance import HealthScoreInput, HealthScoreOutput, DimensionScore
from utils.auth import get_current_user
from database import get_database
from config import gemini_model
import json
import re

router = APIRouter(prefix="/health-score", tags=["health-score"])

def parse_json(text: str) -> dict:
    text = re.sub(r'^```json\s*', '', text, flags=re.MULTILINE)
    text = re.sub(r'^```\s*', '', text, flags=re.MULTILINE)
    try:
        return json.loads(text.strip())
    except json.JSONDecodeError:
        return {"analysis": "Could not generate analysis.", "recommendations": []}

@router.post("/calculate", response_model=HealthScoreOutput)
async def calculate_health_score(input_data: HealthScoreInput, current_user: dict = Depends(get_current_user), db = Depends(get_database)):
    em_months = input_data.emergency_fund_months
    em_score = 0.0
    if em_months >= 6: em_score = 100.0
    elif em_months >= 3: em_score = 80.0
    elif em_months >= 2: em_score = 60.0
    elif em_months >= 1: em_score = 40.0
    elif em_months >= 0.1: em_score = 20.0

    ins_score = 0.0
    if input_data.has_term_insurance: ins_score += 50.0
    if input_data.has_health_insurance: ins_score += 50.0

    inv_types = [t for t in input_data.investment_types if t.lower() != "none"]
    inv_count = len(set(inv_types))
    inv_score = 0.0
    if inv_count >= 5: inv_score = 100.0
    elif inv_count == 4: inv_score = 80.0
    elif inv_count == 3: inv_score = 60.0
    elif inv_count == 2: inv_score = 40.0
    elif inv_count == 1: inv_score = 20.0

    emi_pct = input_data.emi_percent_of_income
    debt_score = 0.0
    if emi_pct == 0: debt_score = 100.0
    elif emi_pct < 20: debt_score = 80.0
    elif emi_pct < 30: debt_score = 60.0
    elif emi_pct < 40: debt_score = 40.0
    elif emi_pct < 50: debt_score = 20.0

    tax_score = 100.0 if input_data.files_itr else 0.0
    ret_score = 100.0 if input_data.has_retirement_corpus else 20.0

    total_score = (em_score + ins_score + inv_score + debt_score + tax_score + ret_score) / 6.0

    if total_score >= 80: grade = "A"
    elif total_score >= 65: grade = "B"
    elif total_score >= 50: grade = "C"
    elif total_score >= 35: grade = "D"
    else: grade = "F"

    dimension_scores = {
        "emergency_preparedness": DimensionScore(score=em_score, label="Emergency Preparedness", description="Months of expenses saved"),
        "insurance_coverage": DimensionScore(score=ins_score, label="Insurance Coverage", description="Health and Term insurance presence"),
        "investment_diversification": DimensionScore(score=inv_score, label="Investment Diversification", description="Variety in asset classes"),
        "debt_health": DimensionScore(score=debt_score, label="Debt Health", description="EMI as percent of income"),
        "tax_efficiency": DimensionScore(score=tax_score, label="Tax Efficiency", description="ITR filing status"),
        "retirement_readiness": DimensionScore(score=ret_score, label="Retirement Readiness", description="Retirement corpus progress")
    }

    system_prompt = """You are a certified Indian financial advisor (SEBI-registered). A user has just completed their Money Health Score assessment. Analyze their results and provide personalized guidance.You MUST respond ONLY with valid JSON and nothing else — no markdown, no explanation outside the JSON. Format:
{
"analysis": "2-3 sentences of personalized insight mentioning their strongest and weakest financial dimension",
"recommendations": [
"Specific action 1 with Indian instruments (SIP, ELSS, PPF, NPS, term insurance, etc.)",
"Specific action 2",
"Specific action 3",
"Specific action 4",
"Specific action 5"
]
}"""

    user_prompt = f"""Age: {current_user['age']}
Income: {current_user['monthly_income']}
Expenses: {current_user['monthly_expenses']}
Scores:
Emergency: {em_score}
Insurance: {ins_score}
Investments: {inv_score}
Debt: {debt_score}
Tax: {tax_score}
Retirement: {ret_score}
"""

    response = gemini_model.generate_content(system_prompt + "\n\n" + user_prompt)
    ai_data = parse_json(response.text)
    
    result_dict = {
        "total_score": total_score,
        "grade": grade,
        "dimension_scores": {k: v.model_dump() for k, v in dimension_scores.items()},
        "ai_analysis": ai_data.get("analysis", "Analysis unavailable."),
        "recommendations": ai_data.get("recommendations", [])
    }

    await db["users"].update_one({"_id": current_user["_id"]}, {"$set": {"health_score": result_dict}})
    
    return HealthScoreOutput(**result_dict)
