import bcrypt
from datetime import datetime, timedelta
from typing import Optional
from uuid import UUID
from sqlmodel import select
from sqlmodel.ext.asyncio.session import AsyncSession
from ..config import config
from ..models.user import User, UserCreate
from ..auth.jwt_utils import create_access_token
from ..auth.exceptions import AuthenticationError

class AuthService:
    """Service for handling authentication logic."""

    @staticmethod
    def verify_password(plain_password: str, hashed_password: str) -> bool:
        """Verify a password against a hash."""
        return bcrypt.checkpw(
            plain_password.encode('utf-8'),
            hashed_password.encode('utf-8')
        )

    @staticmethod
    def get_password_hash(password: str) -> str:
        """Hash a password."""
        return bcrypt.hashpw(
            password.encode('utf-8'),
            bcrypt.gensalt()
        ).decode('utf-8')

    @staticmethod
    async def get_user_by_email(session: AsyncSession, email: str) -> Optional[User]:
        """Get a user by email."""
        statement = select(User).where(User.email == email)
        result = await session.exec(statement)
        return result.first()

    @staticmethod
    async def authenticate_user(session: AsyncSession, email: str, password: str) -> User:
        """Authenticate a user."""
        user = await AuthService.get_user_by_email(session, email)
        if not user:
            raise AuthenticationError("Invalid email or password")
        
        if not AuthService.verify_password(password, user.password_hash):
            raise AuthenticationError("Invalid email or password")
            
        return user

    @staticmethod
    async def create_user(session: AsyncSession, user_data: UserCreate) -> User:
        """Create a new user."""
        # Check if user already exists
        existing_user = await AuthService.get_user_by_email(session, user_data.email)
        if existing_user:
            raise ValueError("User with this email already exists")

        # Create new user
        hashed_password = AuthService.get_password_hash(user_data.password)
        db_user = User(
            name=user_data.name,
            email=user_data.email,
            password_hash=hashed_password
        )
        
        session.add(db_user)
        await session.commit()
        await session.refresh(db_user)
        
        return db_user
