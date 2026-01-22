# Core Task Management Backend

RESTful JSON API backend for task management with strict user-level data isolation.

## Features

- Create, read, update, and delete tasks
- Toggle task completion status
- User-scoped task isolation (no cross-user data access)
- FastAPI with async/await for high performance
- SQLModel ORM with type safety
- Neon Serverless PostgreSQL

## Prerequisites

- **Docker** (recommended) - [Download Docker Desktop](https://www.docker.com/products/docker-desktop)
- **OR** Python 3.11+ with pip (requires C compiler on Windows for asyncpg)
- Neon PostgreSQL account (free tier available at [neon.tech](https://neon.tech))

## Quick Start

### Option 1: Docker (Recommended) 🐳

**Why Docker?** Bypasses asyncpg installation issues on Windows, provides consistent environment, and is production-ready.

#### 1. Set Up Environment

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your Neon PostgreSQL connection string:
```env
DATABASE_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require
ENVIRONMENT=development
LOG_LEVEL=info
CORS_ORIGINS=http://localhost:3000
MAX_CONNECTIONS=10
```

#### 2. Start the Backend

```bash
docker-compose up
```

The API will be available at:
- **API**: http://localhost:8000
- **Swagger UI**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

#### 3. Run in Background

```bash
# Start in detached mode
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop the service
docker-compose down
```

**See [DOCKER_SETUP.md](DOCKER_SETUP.md) for detailed Docker documentation.**

---

### Option 2: Local Python Setup

**Note**: On Windows, asyncpg requires Visual Studio Build Tools with C++ support. See troubleshooting section below.

#### 1. Create Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

#### 2. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

**Windows Users**: If asyncpg installation fails, see the [Troubleshooting](#troubleshooting) section below.

#### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your Neon PostgreSQL connection string:
```env
DATABASE_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require
ENVIRONMENT=development
LOG_LEVEL=info
CORS_ORIGINS=http://localhost:3000
MAX_CONNECTIONS=10
```

#### 4. Run the Server

```bash
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

---

## API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## JWT Authentication Setup

This backend uses JWT (JSON Web Token) authentication for secure API access. Tokens are issued by Better Auth (frontend) and verified by the backend.

### Configuration

1. **Generate a secure secret key** (minimum 32 characters):
```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

2. **Add to `.env` file**:
```env
JWT_SECRET_KEY=your-generated-secret-key-here
JWT_ALGORITHM=HS256
```

**IMPORTANT**: Use the SAME secret key in your Better Auth frontend configuration.

### Testing Authentication

Generate a test JWT token:
```bash
cd backend
python tests/generate_test_token.py test_user_123 your-secret-key-here
```

Use the generated token in API requests:
```bash
curl -X GET "http://localhost:8000/tasks" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Authentication Requirements

- All protected endpoints require a valid JWT token in the `Authorization` header
- Format: `Authorization: Bearer <token>`
- Tokens must include: `user_id`, `exp` (expiration), `iat` (issued at)
- Invalid, expired, or missing tokens return `401 Unauthorized`
- Attempts to access other users' resources return `403 Forbidden`

For detailed authentication documentation, see `specs/2-jwt-auth/quickstart.md`

---

## API Endpoints

### Tasks

**Note**: All task endpoints require JWT authentication via `Authorization: Bearer <token>` header.

- `POST /tasks` - Create a new task
- `GET /tasks` - List all tasks for authenticated user
- `GET /tasks/{task_id}` - Get specific task
- `PUT /tasks/{task_id}` - Update task
- `PATCH /tasks/{task_id}/complete` - Toggle completion
- `DELETE /tasks/{task_id}` - Delete task

## Example Usage

### Create a Task

```bash
curl -X POST "http://localhost:8000/tasks?user_id=user_123" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive docs for the API"
  }'
```

### List Tasks

```bash
curl -X GET "http://localhost:8000/tasks?user_id=user_123"
```

### Update a Task

```bash
curl -X PUT "http://localhost:8000/tasks/{task_id}?user_id=user_123" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated title",
    "description": "Updated description"
  }'
```

### Toggle Completion

```bash
curl -X PATCH "http://localhost:8000/tasks/{task_id}/complete?user_id=user_123"
```

### Delete a Task

```bash
curl -X DELETE "http://localhost:8000/tasks/{task_id}?user_id=user_123"
```

## Project Structure

```
backend/
├── src/
│   ├── models/
│   │   └── task.py          # Task SQLModel definition
│   ├── routes/
│   │   └── tasks.py         # Task API endpoints
│   ├── services/
│   │   └── task_service.py  # Task business logic
│   ├── database.py          # Database connection
│   ├── config.py            # Configuration
│   └── main.py              # FastAPI app
├── tests/
│   ├── test_task_routes.py  # API tests
│   └── test_task_service.py # Service tests
├── requirements.txt         # Dependencies
├── .env.example             # Environment template
└── README.md                # This file
```

## Development

### Running Tests

```bash
pytest tests/ -v
```

### Code Quality

The codebase follows:
- Type hints throughout
- Async/await patterns
- SQLModel for type-safe database operations
- Pydantic validation for request/response
- User ownership enforcement at query level

## Architecture

- **FastAPI**: Async web framework with automatic OpenAPI docs
- **SQLModel**: Type-safe ORM combining SQLAlchemy and Pydantic
- **Neon PostgreSQL**: Serverless PostgreSQL with connection pooling
- **Async/Await**: Non-blocking I/O for high concurrency

## Security

- User data isolation enforced at database query level
- All queries filter by `user_id`
- No cross-user data access possible
- Input validation via Pydantic models
- Parameterized queries prevent SQL injection

## Performance

- Async handlers for non-blocking operations
- Connection pooling (10 base, 20 overflow)
- Indexed queries on `user_id` and `id`
- No N+1 query patterns
- Target: <500ms p95 latency

## Troubleshooting

### asyncpg Installation Issues on Windows

If you encounter errors installing asyncpg on Windows, you have several options:

#### Option A: Use Docker (Recommended)
Switch to the Docker setup - see [DOCKER_SETUP.md](DOCKER_SETUP.md). This completely bypasses the asyncpg installation issue.

#### Option B: Install Visual Studio Build Tools
1. Download [Visual Studio Build Tools](https://visualstudio.microsoft.com/downloads/)
2. Install "Desktop development with C++"
3. Run: `pip install asyncpg==0.29.0`

#### Option C: Use Pre-built Wheel
1. Download pre-built wheel from [PyPI](https://pypi.org/project/asyncpg/#files)
2. Install: `pip install asyncpg-0.29.0-cp311-cp311-win_amd64.whl`

#### Option D: Use WSL (Windows Subsystem for Linux)
1. Install WSL2
2. Install Python in WSL
3. Run the backend in WSL environment

### Database Connection Issues

If the server starts but can't connect to the database:

1. **Verify DATABASE_URL format**:
   ```
   postgresql://user:password@host.neon.tech/dbname?sslmode=require
   ```

2. **Check Neon PostgreSQL status**:
   - Log in to [neon.tech](https://neon.tech)
   - Verify your project is active
   - Check connection string is correct

3. **Test connection**:
   ```bash
   python -c "from src.database import engine; import asyncio; asyncio.run(engine.connect())"
   ```

### Port Already in Use

If port 8000 is already in use:

```bash
# Find process using port 8000
# Windows:
netstat -ano | findstr :8000
# macOS/Linux:
lsof -i :8000

# Use different port
uvicorn src.main:app --reload --port 8001
```

## License

See LICENSE file for details.
