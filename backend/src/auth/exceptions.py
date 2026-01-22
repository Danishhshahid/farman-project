"""Authentication exception classes."""


class AuthenticationError(Exception):
    """Base exception for authentication failures."""
    pass


class InvalidTokenError(AuthenticationError):
    """Token is invalid, malformed, or tampered."""
    pass


class MissingTokenError(AuthenticationError):
    """Authorization header is missing or malformed."""
    pass


class ExpiredTokenError(AuthenticationError):
    """Token has expired."""
    pass
