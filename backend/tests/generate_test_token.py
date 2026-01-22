"""Test token generation script for JWT authentication testing."""

import jwt
from datetime import datetime, timedelta, timezone
import sys


def generate_test_token(user_id: str, secret_key: str, algorithm: str = "HS256", hours: int = 1) -> str:
    """
    Generate a test JWT token for manual testing.

    Args:
        user_id: User identifier to include in token
        secret_key: JWT secret key (must match backend configuration)
        algorithm: JWT algorithm (default: HS256)
        hours: Token validity in hours (default: 1)

    Returns:
        str: JWT token string
    """
    payload = {
        "user_id": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(hours=hours),
        "iat": datetime.now(timezone.utc)
    }

    token = jwt.encode(payload, secret_key, algorithm=algorithm)
    return token


if __name__ == "__main__":
    # Default values
    user_id = "test_user_123"
    secret_key = "your-secret-key-here-min-32-chars-CHANGE-IN-PRODUCTION"

    # Check for command line arguments
    if len(sys.argv) > 1:
        user_id = sys.argv[1]
    if len(sys.argv) > 2:
        secret_key = sys.argv[2]

    # Generate token
    token = generate_test_token(user_id, secret_key)

    print(f"Generated JWT Token for user: {user_id}")
    print(f"\nToken:\n{token}")
    print(f"\nUse this token in API requests:")
    print(f'Authorization: Bearer {token}')
    print(f"\nExample curl command:")
    print(f'curl -X GET "http://localhost:8000/health" -H "Authorization: Bearer {token}"')
