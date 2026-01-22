# Docker Setup Guide

This guide explains how to run the Core Task Management Backend using Docker, which bypasses the Windows asyncpg installation issue.

## Prerequisites

- Docker Desktop installed ([Download](https://www.docker.com/products/docker-desktop))
- Neon PostgreSQL database (free account at [neon.tech](https://neon.tech))

## Quick Start

### 1. Set Up Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` and add your Neon PostgreSQL connection string:

```env
DATABASE_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require
ENVIRONMENT=development
LOG_LEVEL=info
CORS_ORIGINS=http://localhost:3000,http://localhost:3001
MAX_CONNECTIONS=10
```

### 2. Build and Run with Docker Compose

```bash
# Build the Docker image
docker-compose build

# Start the backend service
docker-compose up
```

The API will be available at:
- **API**: http://localhost:8000
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **Health Check**: http://localhost:8000/health

### 3. Run in Detached Mode

```bash
# Start in background
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop the service
docker-compose down
```

## Alternative: Docker Run (Without Compose)

### Build the Image

```bash
cd backend
docker build -t task-backend:latest .
```

### Run the Container

```bash
docker run -d \
  --name task-backend \
  -p 8000:8000 \
  -e DATABASE_URL="postgresql://user:password@host.neon.tech/dbname?sslmode=require" \
  -e ENVIRONMENT=development \
  -e LOG_LEVEL=info \
  -e CORS_ORIGINS="http://localhost:3000" \
  -e MAX_CONNECTIONS=10 \
  task-backend:latest
```

### Manage the Container

```bash
# View logs
docker logs -f task-backend

# Stop the container
docker stop task-backend

# Start the container
docker start task-backend

# Remove the container
docker rm task-backend
```

## Development Mode

For development with hot reload, use docker-compose with volume mounting:

```bash
# The docker-compose.yml already mounts ./src:/app/src
docker-compose up
```

Now you can edit files in `backend/src/` and the changes will be reflected immediately (with uvicorn's `--reload` flag).

## Testing the API

### Using Swagger UI

1. Open http://localhost:8000/docs
2. Try the health check endpoint: `GET /health`
3. Create a task: `POST /tasks?user_id=user_123`
   ```json
   {
     "title": "My first task",
     "description": "Testing the API"
   }
   ```
4. List tasks: `GET /tasks?user_id=user_123`

### Using curl

```bash
# Health check
curl http://localhost:8000/health

# Create a task
curl -X POST "http://localhost:8000/tasks?user_id=user_123" \
  -H "Content-Type: application/json" \
  -d '{"title": "Test task", "description": "Testing via curl"}'

# List tasks
curl "http://localhost:8000/tasks?user_id=user_123"

# Get specific task (replace {task_id} with actual UUID)
curl "http://localhost:8000/tasks/{task_id}?user_id=user_123"

# Update task
curl -X PUT "http://localhost:8000/tasks/{task_id}?user_id=user_123" \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated title", "description": "Updated description"}'

# Toggle completion
curl -X PATCH "http://localhost:8000/tasks/{task_id}/complete?user_id=user_123"

# Delete task
curl -X DELETE "http://localhost:8000/tasks/{task_id}?user_id=user_123"
```

## Troubleshooting

### Container Won't Start

Check logs:
```bash
docker-compose logs backend
```

Common issues:
- **Database connection failed**: Verify DATABASE_URL in .env
- **Port 8000 already in use**: Stop other services or change port in docker-compose.yml
- **Permission denied**: Ensure Docker Desktop is running

### Database Connection Issues

Test database connectivity:
```bash
# Enter the container
docker-compose exec backend bash

# Test database connection
python -c "from src.database import engine; import asyncio; asyncio.run(engine.connect())"
```

### View Container Details

```bash
# List running containers
docker ps

# Inspect container
docker inspect task-backend

# View resource usage
docker stats task-backend
```

## Production Deployment

### Build Production Image

```bash
docker build -t task-backend:1.0.0 .
```

### Run with Production Settings

```bash
docker run -d \
  --name task-backend-prod \
  -p 8000:8000 \
  -e DATABASE_URL="$DATABASE_URL" \
  -e ENVIRONMENT=production \
  -e LOG_LEVEL=warning \
  -e CORS_ORIGINS="https://yourdomain.com" \
  -e MAX_CONNECTIONS=20 \
  --restart unless-stopped \
  task-backend:1.0.0
```

### Deploy to Cloud Platforms

#### Fly.io
```bash
fly launch
fly deploy
```

#### Railway
```bash
railway login
railway init
railway up
```

#### Google Cloud Run
```bash
gcloud run deploy task-backend \
  --image task-backend:1.0.0 \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

## Benefits of Docker Approach

✅ **No asyncpg Installation Issues**: Docker container has all dependencies pre-installed
✅ **Consistent Environment**: Same environment on Windows, Mac, Linux
✅ **Easy Deployment**: Container can be deployed to any cloud platform
✅ **Isolated Dependencies**: No conflicts with system Python
✅ **Production-Ready**: Same container for development and production
✅ **Quick Setup**: One command to start the entire backend

## Next Steps

1. ✅ Set up Neon PostgreSQL database
2. ✅ Create .env file with DATABASE_URL
3. ✅ Run `docker-compose up`
4. ✅ Test API at http://localhost:8000/docs
5. ✅ Verify user isolation with different user_ids
6. ✅ Test concurrent requests
7. ✅ Deploy to production

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [FastAPI in Docker](https://fastapi.tiangolo.com/deployment/docker/)
- [Neon PostgreSQL Documentation](https://neon.tech/docs)
