from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.database import engine
from backend.models import Base
from backend.routes import risk_routes

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Create tables
Base.metadata.create_all(bind=engine)

# Include routes
app.include_router(risk_routes.router)
from backend.main import router as dashboard_router
app.include_router(dashboard_router)


@app.get("/")
def home():
    return {"message": "Cyber Risk Scoring API Running"}
