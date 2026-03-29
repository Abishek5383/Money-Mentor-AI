from pydantic import BaseModel
from typing import List, Dict, Optional

class HealthScoreInput(BaseModel):
    emergency_fund_months: float
    has_term_insurance: bool
    has_health_insurance: bool
    investment_types: List[str]
    emi_percent_of_income: float
    files_itr: bool
    has_retirement_corpus: bool

class DimensionScore(BaseModel):
    score: float
    max_score: float = 100.0
    label: str
    description: str

class HealthScoreOutput(BaseModel):
    total_score: float
    grade: str
    dimension_scores: Dict[str, DimensionScore]
    ai_analysis: str
    recommendations: List[str]

class GoalInput(BaseModel):
    name: str
    target_amount: float
    years_to_achieve: int

class FIREInput(BaseModel):
    current_savings: float
    existing_investments: float
    risk_profile: str
    goals: List[GoalInput]

class GoalPlan(BaseModel):
    goal: str
    target_amount: float
    years: int
    monthly_sip: float
    recommended_instrument: str
    rationale: str

class FIREOutput(BaseModel):
    fire_age: int
    monthly_sip_needed: float
    asset_allocation: Dict[str, float]
    goal_plans: List[GoalPlan]
    tax_saving_moves: List[str]
    insurance_gaps: List[str]
    ai_summary: str

class ChatMessage(BaseModel):
    message: str
    conversation_history: Optional[List[Dict[str, str]]] = []

class ChatResponse(BaseModel):
    response: str
