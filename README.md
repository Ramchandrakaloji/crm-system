# AI-Powered CRM System with WooCommerce Integration

A Customer Relationship Management system integrated with WooCommerce, powered by Agentic AI.

## Demo Video
[[Click here to watch the demo video]](https://drive.google.com/file/d/1XSawnvIIYJ_cahyYPDUSYwX3y7V_RxsJ/view?usp=sharing, https://drive.google.com/file/d/1nzlgatCVjABc8F6eFxTC39SenKerfPIh/view?usp=sharing)

## Features
- Customer data management with status tracking
- Real-time order tracking
- AI-powered communication workflows
- Agentic AI that autonomously analyses customers and takes actions

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React |
| Backend | Python Flask |
| AI | Groq API (LLaMA 3.3) |
| Data | WooCommerce-compatible mock data |

## Project Structure
```
crm-system/
├── backend/        # Flask API
└── frontend/       # React app
```

## Setup Instructions

### Backend
```bash
cd backend
pip install -r requirements.txt
```
Add your Groq API key in `groq_ai.py`:
```python
client = Groq(api_key="API Key")
```
```bash
python app.py
```

### Frontend
```bash
cd frontend
npm install
npm start
```

Open `http://localhost:3000`

## API Endpoints
| Endpoint | Method | Description |
|---|---|---|
| /api/dashboard | GET | Dashboard stats |
| /api/customers | GET | All customers |
| /api/orders | GET | All orders |
| /api/ai/respond | POST | AI query response |
| /api/workflow/trigger | POST | Trigger workflow |
| /api/agent/run | POST | Run agent on customer |
| /api/agent/run-all | POST | Run agent on all customers |

## Agentic AI
The AI agent autonomously:
1. Analyses each customer's order history
2. Decides the best action (discount, VIP upgrade, follow-up, thank you)
3. Generates a personalised message
4. Logs the decision with priority level
