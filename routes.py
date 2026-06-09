from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

import database
import models
import schemas

router = APIRouter()

# Projects endpoints
@router.get("/projects", response_model=list[schemas.ProjectSchema])
def read_projects(db: Session = Depends(database.get_db)):
    projects = db.query(models.Project).all()
    return projects

@router.post("/projects", response_model=schemas.ProjectSchema)
def create_project(project: schemas.ProjectCreate, db: Session = Depends(database.get_db)):
    db_project = models.Project(**project.dict())
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

@router.get("/projects/{project_id}", response_model=schemas.ProjectSchema)
def read_project(project_id: int, db: Session = Depends(database.get_db)):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@router.put("/projects/{project_id}", response_model=schemas.ProjectSchema)
def update_project(project_id: int, project: schemas.ProjectUpdate, db: Session = Depends(database.get_db)):
    db_project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")
    for key, value in project.dict().items():
        setattr(db_project, key, value)
    db.commit()
    db.refresh(db_project)
    return db_project

@router.delete("/projects/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_project(project_id: int, db: Session = Depends(database.get_db)):
    db_project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(db_project)
    db.commit()

# Contact Messages endpoints
@router.get("/contact-messages", response_model=list[schemas.ContactMessageSchema])
def read_contact_messages(db: Session = Depends(database.get_db)):
    messages = db.query(models.ContactMessage).all()
    return messages

@router.post("/contact-messages", response_model=schemas.ContactMessageSchema)
def create_contact_message(message: schemas.ContactMessageCreate, db: Session = Depends(database.get_db)):
    db_message = models.ContactMessage(**message.dict())
    db.add(db_message)
    db.commit()
    db.refresh(db_message)
    return db_message

@router.get("/contact-messages/{message_id}", response_model=schemas.ContactMessageSchema)
def read_contact_message(message_id: int, db: Session = Depends(database.get_db)):
    message = db.query(models.ContactMessage).filter(models.ContactMessage.id == message_id).first()
    if not message:
        raise HTTPException(status_code=404, detail="Contact message not found")
    return message

@router.delete("/contact-messages/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_contact_message(message_id: int, db: Session = Depends(database.get_db)):
    message = db.query(models.ContactMessage).filter(models.ContactMessage.id == message_id).first()
    if not message:
        raise HTTPException(status_code=404, detail="Contact message not found")
    db.delete(message)
    db.commit()