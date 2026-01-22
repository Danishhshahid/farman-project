"""Database connection and session management."""
from typing import AsyncGenerator
from sqlmodel import SQLModel
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlalchemy.ext.asyncio import create_async_engine, AsyncEngine
from sqlalchemy.orm import sessionmaker
from .config import config

# Import all models here to ensure they're registered with SQLModel metadata
from .models.task import Task  # noqa: F401
from .models.user import User  # noqa: F401


# Create async engine with connection pooling
# Remove sslmode and channel_binding from URL as asyncpg uses connect_args for SSL
database_url = config.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://")
# Remove query parameters that asyncpg doesn't support in URL
if "?" in database_url:
    base_url = database_url.split("?")[0]
else:
    base_url = database_url

engine: AsyncEngine = create_async_engine(
    base_url,
    echo=config.ENVIRONMENT == "development",
    pool_size=config.MAX_CONNECTIONS,
    max_overflow=20,
    pool_recycle=3600,  # Recycle connections after 1 hour
    pool_pre_ping=True,  # Verify connections before using
    connect_args={
        "ssl": "require",  # asyncpg SSL parameter
    }
)

# Create async session factory
async_session_maker = sessionmaker(
    engine, class_=AsyncSession, expire_on_commit=False
)


async def init_db() -> None:
    """Initialize database tables.

    This function creates all tables defined in SQLModel models.
    Should be called once during application startup.
    """
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)


async def get_session() -> AsyncGenerator[AsyncSession, None]:
    """Dependency for getting async database sessions.

    Yields:
        AsyncSession: Database session for use in route handlers.

    Example:
        @app.get("/items")
        async def get_items(session: AsyncSession = Depends(get_session)):
            result = await session.exec(select(Item))
            return result.all()
    """
    async with async_session_maker() as session:
        try:
            yield session
        finally:
            await session.close()
