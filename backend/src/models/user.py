"""User models for the task management system."""
from datetime import datetime
from uuid import UUID, uuid4
from typing import Optional
from sqlmodel import SQLModel, Field

class User(SQLModel, table=True):
    """User entity for task management system.

    Represents a registered user with authentication credentials.
    """

    __tablename__ = "users"

    # Primary key
    id: UUID = Field(default_factory=uuid4, primary_key=True)

    # User info
    email: str = Field(index=True, unique=True, nullable=False, max_length=255)
    password_hash: str = Field(nullable=False)
    name: str = Field(nullable=False, max_length=100)

    # Timestamps
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)


class UserCreate(SQLModel):
    """Request model for creating a new user."""
    name: str = Field(min_length=1, max_length=100)
    email: str = Field(max_length=255)
    password: str = Field(min_length=8)


class UserLogin(SQLModel):
    """Request model for user login."""
    email: str
    password: str


class UserResponse(SQLModel):
    """Response model for user info."""
    id: UUID
    name: str
    email: str
    created_at: datetime
