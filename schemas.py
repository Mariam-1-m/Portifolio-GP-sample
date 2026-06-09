from typing import Optional

from pydantic import BaseModel

class ProjectBase(BaseModel):
    title: str
    tech_stack: str
    github_link: str
    description: str

    model_config = {
        "from_attributes": True,
    }

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(ProjectBase):
    pass

class ProjectSchema(ProjectBase):
    id: int

class ContactMessageBase(BaseModel):
    name: str
    email: str
    message: str

    model_config = {
        "from_attributes": True,
    }

class ContactMessageCreate(ContactMessageBase):
    pass

class ContactMessageSchema(ContactMessageBase):
    id: int