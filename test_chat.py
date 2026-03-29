import requests
import json
import os

token = ""

# Login generic user to get token
resp = requests.post("http://localhost:8000/auth/login", json={"email": "demo_user_final@example.com", "password": "password123"})
if resp.status_code == 200:
    token = resp.json()["access_token"]
else:
    # Try another account or create one
    requests.post("http://localhost:8000/auth/register", json={
        "name": "Test", "email": "testchat@example.com", "password": "pass", "age": 25, "monthly_income": 10, "monthly_expenses": 5
    })
    resp = requests.post("http://localhost:8000/auth/login", json={"email": "testchat@example.com", "password": "pass"})
    if resp.status_code == 200:
         token = resp.json()["access_token"]
print("Token:", token[:10])

headers = {"Authorization": f"Bearer {token}"}
data = {
    "message": "Hello MoneyMentor, what is a SIP?",
    "conversation_history": []
}

r = requests.post("http://localhost:8000/chat/ask", json=data, headers=headers)
print("STATUS CODE:", r.status_code)
print("RESPONSE:", r.text)
