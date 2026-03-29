# MoneyMentor AI 🚀

**Your Personal AI Financial Advisor. Free. Forever.**

Built for the **ET AI Hackathon (Problem Statement 9: AI Money Mentor)**, MoneyMentor AI democratizes elite-level financial planning. It integrates the advanced reasoning of **Google Gemini 1.5 Pro** behind a fully-featured, premium "Neon Observatory" dashboard, acting as a strict, localized Certified Financial Planner (CFP) for Indian retail investors.

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](#)
[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](#)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](#)

---

## 🌟 Core Features

1. **Money Health Score (The Audit):** A frictionless, 6-step interactive quiz auditing the user across critical dimensions (Emergency Funds, Insurance, EMI structuring). The backend runs a proprietary scoring algorithm alongside Gemini-generated qualitative analysis.
2. **FIRE Path Planner (The Strategy):** Users input liquid savings, risk appetite, and custom life milestones. The AI engine instantly calculates FIRE age, required SIPs, and asset allocation mapped specifically to Indian mutual funds and tax limits (80C, 80D).
3. **AI Financial Advisor (The Chat):** A real-time ChatGPT-style interface built into the dashboard. Strictly prompted to behave as an Indian CFP—refusing stock-picking requests, preventing hallucination, and enforcing domestic context.

---

## 🏗️ Architecture & Tech Stack
- **Frontend:** React + Vite, customized with a bespoke "Neon Observatory" glassmorphic UI, responsive grids, and automated JWT request handling via Axios.
- **Backend:** Python + FastAPI utilizing async I/O and Pydantic validation loops to construct strict JSON prompts for Gemini APIs.
- **Database:** MongoDB via `Motor` driver mapping robust NoSQL user profiles and conversational history arrays.
- **AI Engine:** Google `generativeai` SDK leveraging `gemini-1.5-pro` strictly system-instructed with CFP guidelines.
- **Security:** JWT (JSON Web Tokens) with payload expiries and secure `bcrypt` native password hashing infrastructure.

---

## 🛠️ Local Environment Setup

**1. Clone the repository**
```bash
git clone https://github.com/Abishek5383/Money-Mentor-AI.git
cd Money-Mentor-AI
```

**2. Backend Setup (FastAPI)**
```bash
# Create and activate a Virtual Environment
python -m venv venv
.\venv\Scripts\activate   # Windows
# source venv/bin/activate # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Create .env file based on .env.example
cp .env.example .env
# Edit .env and supply your GEMINI_API_KEY and MONGO_URI

# Start the FastApi Server
uvicorn main:app --reload
```
*Backend runs locally on `http://localhost:8000`*

**3. Frontend Setup (React/Vite)**
```bash
cd frontend

# Install Node modules
npm install

# Start the development server
npm run dev
```
*Frontend runs locally on `http://localhost:5173`*

---

## 🚀 Future Scope
- **Account Aggregator (AA) Integration:** Connecting via RBI's AA framework to live-sync bank statements seamlessly.
- **Direct Execution:** "1-Click SIP Setup" by bridging AI recommendations directly inside broker APIs (Zerodha/Upstox).

---
*Created as a submission for the 2026 ET AI Hackathon by Abishek*
