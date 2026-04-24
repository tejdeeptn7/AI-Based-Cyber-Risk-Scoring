from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routes import risk_routes
from backend.database import engine
from backend.models import Base

app = FastAPI(
    title="AI Cyber Risk Scoring API",
    version="1.0.0"
)

# ✅ CREATE TABLES AUTOMATICALLY
Base.metadata.create_all(bind=engine)

# ✅ CORS (frontend fix)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ ROUTES
app.include_router(risk_routes.router)

@app.get("/")
def root():
    return {"message": "Backend running"}