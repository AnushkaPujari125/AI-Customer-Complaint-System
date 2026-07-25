from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.chat import router as chat_router
from app.api.complaint import router as complaint_router
from app.api.upload import router as upload_router

from app.database.database import Base, engine
from app.models.complaint import Complaint

app = FastAPI(
    title="AI Customer Complaint Management System",
    description="Backend API for AI-powered pharmaceutical complaint management",
    version="1.0.0"


    
)

Base.metadata.create_all(bind=engine)

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # We'll restrict this later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router)
app.include_router(complaint_router)
app.include_router(upload_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to AI Customer Complaint Management System 🚀"
    }


@app.get("/health")
def health():
    return {
        "status": "Backend Running Successfully ✅"
    }