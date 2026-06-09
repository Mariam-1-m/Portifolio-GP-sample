from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import database
import models
import routes

app = FastAPI()

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    # Create tables
    models.Base.metadata.create_all(bind=database.engine)
    
    # Seed data (if needed)
    # Example:
    # db = database.SessionLocal()
    # new_project = models.Project(title="Sample Project", tech_stack="Python, FastAPI", github_link="https://github.com/sample/project", description="This is a sample project.")
    # db.add(new_project)
    # db.commit()
    # db.refresh(new_project)

# Include routers
app.include_router(routes.router)