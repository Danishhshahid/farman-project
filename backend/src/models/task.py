"""Task models for the task management system."""
from datetime import datetime
from uuid import UUID, uuid4
from typing import Optional
from sqlmodel import SQLModel, Field


class Task(SQLModel, table=True):
    """Task entity for task management system.

    Represents a single task item owned by a user with title, description,
    completion status, and timestamps.
    """

    __tablename__ = "tasks"

    # Primary key
    id: UUID = Field(default_factory=uuid4, primary_key=True)

    # Ownership
    user_id: str = Field(index=True, nullable=False)

    # Content
    title: str = Field(min_length=1, max_length=200, nullable=False)
    description: Optional[str] = Field(default=None, max_length=1000)

    # Status
    is_completed: bool = Field(default=False, nullable=False)

    # Timestamps
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)

    class Config:
        json_schema_extra = {
            "example": {
                "id": "123e4567-e89b-12d3-a456-426614174000",
                "user_id": "user_123",
                "title": "Complete project documentation",
                "description": "Write comprehensive docs for the API",
                "is_completed": False,
                "created_at": "2026-01-16T10:30:00Z",
                "updated_at": "2026-01-16T10:30:00Z"
            }
        }


class TaskCreate(SQLModel):
    """Request model for creating a new task.

    Attributes:
        title: Task title (required, 1-200 characters)
        description: Task description (optional, max 1000 characters)
    """
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)

    class Config:
        json_schema_extra = {
            "example": {
                "title": "Complete project documentation",
                "description": "Write comprehensive docs for the API"
            }
        }


class TaskUpdate(SQLModel):
    """Request model for updating an existing task.

    All fields are optional to allow partial updates.

    Attributes:
        title: Updated task title (optional, 1-200 characters)
        description: Updated task description (optional, max 1000 characters)
    """
    title: Optional[str] = Field(default=None, min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)

    class Config:
        json_schema_extra = {
            "example": {
                "title": "Updated title",
                "description": "Updated description"
            }
        }


class TaskResponse(SQLModel):
    """Response model for task operations.

    Returns complete task information including all fields.
    """
    id: UUID
    user_id: str
    title: str
    description: Optional[str]
    is_completed: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        json_schema_extra = {
            "example": {
                "id": "123e4567-e89b-12d3-a456-426614174000",
                "user_id": "user_123",
                "title": "Complete project documentation",
                "description": "Write comprehensive docs for the API",
                "is_completed": False,
                "created_at": "2026-01-16T10:30:00Z",
                "updated_at": "2026-01-16T10:30:00Z"
            }
        }
