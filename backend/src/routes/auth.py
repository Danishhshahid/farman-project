"""Authentication routes."""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel.ext.asyncio.session import AsyncSession
from ..database import get_session
from ..models.user import User, UserCreate, UserLogin, UserResponse
from ..services.auth_service import AuthService
from ..auth.jwt_utils import create_access_token
from ..auth.exceptions import AuthenticationError
from ..config import config

router = APIRouter()

@router.post(
    "/signup",
    response_model=dict,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new user",
    description="Register a new user with email and password"
)
async def signup(
    user_data: UserCreate,
    session: AsyncSession = Depends(get_session)
) -> dict:
    """Register a new user."""
    try:
        user = await AuthService.create_user(session, user_data)
        
        # Create access token
        access_token = create_access_token(
            data={"user_id": str(user.id)},
            secret=config.JWT_SECRET_KEY,
            algorithm=config.JWT_ALGORITHM,
            expires_delta=config.ACCESS_TOKEN_EXPIRE_MINUTES
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": str(user.id),
                "name": user.name,
                "email": user.email
            }
        }
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Registration failed: {str(e)}"
        )


@router.post(
    "/login",
    response_model=dict,
    status_code=status.HTTP_200_OK,
    summary="Login user",
    description="Authenticate user and return JWT token"
)
async def login(
    login_data: UserLogin,
    session: AsyncSession = Depends(get_session)
) -> dict:
    """Login user."""
    try:
        user = await AuthService.authenticate_user(session, login_data.email, login_data.password)
        
        # Create access token
        access_token = create_access_token(
            data={"user_id": str(user.id)},
            secret=config.JWT_SECRET_KEY,
            algorithm=config.JWT_ALGORITHM,
            expires_delta=config.ACCESS_TOKEN_EXPIRE_MINUTES
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": str(user.id),
                "name": user.name,
                "email": user.email
            }
        }
    except AuthenticationError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
            headers={"WWW-Authenticate": "Bearer"},
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Login failed: {str(e)}"
        )
