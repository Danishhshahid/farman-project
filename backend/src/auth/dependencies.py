"""FastAPI authentication dependencies."""

from fastapi import Header, HTTPException, status
from typing import Optional
from .jwt_utils import verify_jwt_token
from .exceptions import MissingTokenError, InvalidTokenError, ExpiredTokenError, AuthenticationError


async def get_current_user(
    authorization: Optional[str] = Header(None)
) -> str:
    """
    FastAPI dependency to extract and verify authentication token.

    Extracts Bearer token from Authorization header, verifies JWT signature
    and expiration, and returns the authenticated user ID.

    Args:
        authorization: Authorization header value (format: "Bearer <token>")

    Returns:
        str: Authenticated user ID extracted from token

    Raises:
        HTTPException: 401 if token is missing, invalid, or expired
    """
    # Check if Authorization header is present
    if not authorization:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Validate Bearer scheme
    if not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication scheme. Use 'Bearer <token>'",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Extract token
    token = authorization.replace("Bearer ", "", 1).strip()

    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Verify token and extract user_id
    try:
        # Import config here to avoid circular imports
        from ..config import config

        payload = verify_jwt_token(token, config.JWT_SECRET_KEY, config.JWT_ALGORITHM)
        user_id = payload["user_id"]

        return user_id

    except ExpiredTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token has expired",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except InvalidTokenError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
            headers={"WWW-Authenticate": "Bearer"},
        )
    except AuthenticationError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
            headers={"WWW-Authenticate": "Bearer"},
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication failed",
            headers={"WWW-Authenticate": "Bearer"},
        )
