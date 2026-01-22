"""Task API routes."""
from uuid import UUID
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel.ext.asyncio.session import AsyncSession
from ..database import get_session
from ..models.task import Task, TaskCreate, TaskUpdate, TaskResponse
from ..services.task_service import TaskService
from ..auth import get_current_user


router = APIRouter()


@router.post(
    "",
    response_model=TaskResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new task",
    description="Create a new task for the authenticated user"
)
async def create_task(
    task_data: TaskCreate,
    current_user: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_session)
) -> Task:
    """Create a new task.

    Args:
        task_data: Task creation data (title, description)
        current_user: Authenticated user ID from JWT token
        session: Database session

    Returns:
        Task: Created task with generated id and timestamps

    Raises:
        HTTPException: 400 if validation fails, 401 if not authenticated, 500 if database error
    """
    try:
        task = await TaskService.create_task(session, current_user, task_data)
        return task
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid input data: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}"
        )


@router.get(
    "",
    response_model=List[TaskResponse],
    status_code=status.HTTP_200_OK,
    summary="List all tasks for user",
    description="Retrieve a list of all tasks owned by the authenticated user"
)
async def list_tasks(
    current_user: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_session)
) -> List[Task]:
    """List all tasks for a user.

    Args:
        current_user: Authenticated user ID from JWT token
        session: Database session

    Returns:
        List[Task]: List of tasks owned by the authenticated user

    Raises:
        HTTPException: 401 if not authenticated, 500 if database error
    """
    try:
        tasks = await TaskService.list_tasks(session, current_user)
        return tasks
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}"
        )


@router.get(
    "/{task_id}",
    response_model=TaskResponse,
    status_code=status.HTTP_200_OK,
    summary="Get a specific task",
    description="Retrieve a specific task by ID (must be owned by authenticated user)"
)
async def get_task(
    task_id: UUID,
    current_user: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_session)
) -> Task:
    """Get a specific task by ID.

    Args:
        task_id: Task unique identifier
        current_user: Authenticated user ID from JWT token
        session: Database session

    Returns:
        Task: Task if found and owned by authenticated user

    Raises:
        HTTPException: 401 if not authenticated, 403 if not owned by user, 404 if not found, 500 if database error
    """
    try:
        task = await TaskService.get_task_by_id(session, task_id, current_user)
        if not task:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access forbidden: task not found or not owned by user"
            )
        return task
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}"
        )


@router.put(
    "/{task_id}",
    response_model=TaskResponse,
    status_code=status.HTTP_200_OK,
    summary="Update a task",
    description="Update task title and/or description (must be owned by authenticated user)"
)
async def update_task(
    task_id: UUID,
    task_data: TaskUpdate,
    current_user: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_session)
) -> Task:
    """Update a task.

    Args:
        task_id: Task unique identifier
        task_data: Task update data (title, description)
        current_user: Authenticated user ID from JWT token
        session: Database session

    Returns:
        Task: Updated task

    Raises:
        HTTPException: 400 if validation fails, 401 if not authenticated, 403 if not owned, 404 if not found, 500 if database error
    """
    try:
        task = await TaskService.update_task(session, task_id, current_user, task_data)
        if not task:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access forbidden: task not found or not owned by user"
            )
        return task
    except HTTPException:
        raise
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid input data: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}"
        )


@router.patch(
    "/{task_id}/complete",
    response_model=TaskResponse,
    status_code=status.HTTP_200_OK,
    summary="Toggle task completion status",
    description="Toggle the completion status of a task (must be owned by authenticated user)"
)
async def toggle_task_completion(
    task_id: UUID,
    current_user: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_session)
) -> Task:
    """Toggle task completion status.

    Args:
        task_id: Task unique identifier
        current_user: Authenticated user ID from JWT token
        session: Database session

    Returns:
        Task: Updated task with toggled completion status

    Raises:
        HTTPException: 401 if not authenticated, 403 if not owned, 404 if not found, 500 if database error
    """
    try:
        task = await TaskService.toggle_completion(session, task_id, current_user)
        if not task:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access forbidden: task not found or not owned by user"
            )
        return task
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}"
        )


@router.delete(
    "/{task_id}",
    status_code=status.HTTP_200_OK,
    summary="Delete a task",
    description="Permanently delete a task (must be owned by authenticated user)"
)
async def delete_task(
    task_id: UUID,
    current_user: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_session)
) -> dict:
    """Delete a task.

    Args:
        task_id: Task unique identifier
        current_user: Authenticated user ID from JWT token
        session: Database session

    Returns:
        dict: Success message

    Raises:
        HTTPException: 401 if not authenticated, 403 if not owned, 404 if not found, 500 if database error
    """
    try:
        deleted = await TaskService.delete_task(session, task_id, current_user)
        if not deleted:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access forbidden: task not found or not owned by user"
            )
        return {"message": "Task deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}"
        )
