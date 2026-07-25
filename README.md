# 🤖 AI Customer Complaint Management System

An AI-powered Customer Complaint Management System that automates complaint processing by extracting structured complaint information from customer emails or uploaded documents using Large Language Models (LLMs).

---

# 📌 Project Overview

The system allows users to:

- Analyze complaint text using AI.
- Upload PDF, DOCX, or TXT complaint documents.
- Automatically extract complaint information.
- Auto-fill complaint forms.
- Store complaints in MySQL.
- Search, View and Delete complaints.
- Visualize complaint analytics using an interactive dashboard.

The application reduces manual effort and improves complaint processing efficiency.

---

# 🚀 Features

## AI Complaint Assistant

- Paste customer complaint text.
- Upload PDF, DOCX and TXT files.
- AI-powered complaint information extraction.
- Automatic complaint form population.

---

## Complaint Management

- Create Complaint
- View Complaint
- Search Complaint
- Delete Complaint
- Confirmation before deletion
- Toast Notifications

---

## Dashboard

- Total Complaints
- High Priority Complaints
- Critical Complaints
- Major Complaints
- Complaint Severity Pie Chart
- Complaint Priority Bar Chart

---

# 🛠 Tech Stack

## Frontend

- React.js
- Redux
- Axios
- React Toastify
- Recharts
- CSS

---

## Backend

- FastAPI
- Python

---

## AI

- LangGraph
- Groq LLM

---

## Database

- MySQL

---

# 📂 Project Structure

```
project/
│
├── frontend/
│   ├── components/
│   ├── services/
│   ├── redux/
│   └── ...
│
├── backend/
│   ├── api/
│   ├── database/
│   ├── models/
│   └── ...
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone <repository-url>
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

---

# AI Workflow

Customer Complaint

↓

React Frontend

↓

FastAPI Backend

↓

LangGraph

↓

Groq LLM

↓

Structured Complaint JSON

↓

Redux Store

↓

Complaint Form

↓

MySQL Database

---

# APIs

### AI

POST

```
/chat
```

---

### Upload

POST

```
/upload
```

---

### Complaint

GET

```
/complaints
```

POST

```
/complaints
```

DELETE

```
/complaints/{id}
```

---

# Screenshots

Add screenshots of:

- Dashboard
- AI Assistant
- Complaint Form
- Complaint Table

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### AI Assistant
![AI Assistant](screenshots/ai-assistant.png)

### Complaint Form
![Complaint Form](screenshots/complaint-form.png)

### Complaint Table
![Complaint Table](screenshots/complaint-table.png)

---

# Future Enhancements

- User Authentication
- Complaint Status Tracking
- Export Reports
- Email Notifications
- Advanced Analytics

---

## Environment Variables

Create a `.env` file inside the `backend` folder and add:

```env
GROQ_API_KEY=your_groq_api_key
```

Then install the dependencies and run the backend.

# Author

**Anushka Pujari**
