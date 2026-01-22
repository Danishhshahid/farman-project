"""JWT token verification utilities."""

import jwt
from datetime import datetime, timedelta
from typing import Dict, Any
from .exceptions import InvalidTokenError, ExpiredTokenError

def create_access_token(data: dict, secret: str, algorithm: str = "HS256", expires_delta: int = 30) -> str:
    """
    Create a new access token.

    Args:
        data: Data to encode in token
        secret: Secret key for signing
        algorithm: JWT algorithm
        expires_delta: Expiration time in minutes

    Returns:
        str: Encoded JWT token
    """
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=expires_delta)
    to_encode.update({"exp": expire, "iat": datetime.utcnow()})
    encoded_jwt = jwt.encode(to_encode, secret, algorithm=algorithm)
    return encoded_jwt


def verify_jwt_token(token: str, secret: str, algorithm: str = "HS256") -> Dict[str, Any]:
    """
    Verify JWT token and extract claims.

    Args:
        token: JWT token string
        secret: Shared secret key for verification
        algorithm: JWT algorithm (default: HS256)

    Returns:
        dict: Token payload with claims (user_id, exp, iat)

    Raises:
        InvalidTokenError: Token is invalid or tampered
        ExpiredTokenError: Token has expired
    """
    try:
        # Decode and verify token signature
        payload = jwt.decode(token, secret, algorithms=[algorithm])

        # Validate required claims are present
        required_claims = ["user_id", "exp", "iat"]
        missing_claims = [claim for claim in required_claims if claim not in payload]
        if missing_claims:
            raise InvalidTokenError(f"Missing required claims: {', '.join(missing_claims)}")

        return payload

    except jwt.ExpiredSignatureError:
        raise ExpiredTokenError("Authentication token has expired")
    except jwt.InvalidSignatureError:
        raise InvalidTokenError("Invalid token signature")
    except jwt.DecodeError:
        raise InvalidTokenError("Invalid token format")
    except jwt.InvalidTokenError as e:
        raise InvalidTokenError(f"Invalid authentication token: {str(e)}")
