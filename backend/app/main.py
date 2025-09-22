# /backend/app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .api import endpoints
from .db.database import engine
from .models import sqlalchemy_models

# This command creates all the database tables defined in sqlalchemy_models
sqlalchemy_models.Base.metadata.create_all(bind=engine)

# Initialize the FastAPI app
app = FastAPI(
    title="Data-Scout API",
    description="The backend engine for the AI-Powered Research Compass.",
    version="1.0.0"
)

# Configure CORS (Cross-Origin Resource Sharing)
# This is crucial to allow our Next.js frontend to communicate with this backend.
origins = [
    "http://localhost:3000",  # The default port for Next.js development
    # Add your production frontend URL here when you deploy
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the API router from endpoints.py
# All routes defined in that file will now be part of the main app.
app.include_router(endpoints.router, prefix="/api/v1")

@app.get("/", tags=["Root"])
def read_root():
    """A simple root endpoint to confirm the API is running."""
    return {"message": "Welcome to the Data-Scout API!"}