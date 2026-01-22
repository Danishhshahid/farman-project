'use client';

import { useState } from 'react';
import { Plus, Layout } from 'lucide-react';
import { useTasks } from '@/hooks/useTasks';
import { useCreateTask } from '@/hooks/useCreateTask';
import { useUpdateTask } from '@/hooks/useUpdateTask';
import { useDeleteTask } from '@/hooks/useDeleteTask';
import { TaskList } from '@/components/tasks/TaskList';
import { TaskForm } from '@/components/tasks/TaskForm';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { TaskListSkeleton } from '@/components/ui/Skeleton';
import { Modal } from '@/components/ui/Modal';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { AnalyticsDashboard } from '@/components/dashboard/AnalyticsDashboard';
import { useToast } from '@/lib/contexts/ToastContext';
import type { Task, TaskCreate } from '@/lib/api/types';
import { Button } from '@/components/ui/Button';

export default function DashboardPage() {
    const { data: tasks, isLoading, error } = useTasks();
    const createTask = useCreateTask();
    const updateTask = useUpdateTask();
    const deleteTask = useDeleteTask();
    const toast = useToast();

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    const handleCreate = (data: TaskCreate) => {
        createTask.mutate(data, {
            onSuccess: () => {
                setIsCreateModalOpen(false);
                toast.success('Task created successfully!');
            },
            onError: () => {
                toast.error('Failed to create task. Please try again.');
            },
        });
    };

    const handleEdit = (task: Task) => {
        setSelectedTask(task);
        setIsEditModalOpen(true);
    };

    const handleUpdate = (data: TaskCreate) => {
        if (selectedTask) {
            updateTask.mutate(
                { id: selectedTask.id, data },
                {
                    onSuccess: () => {
                        setIsEditModalOpen(false);
                        setSelectedTask(null);
                        toast.success('Task updated successfully!');
                    },
                    onError: () => {
                        toast.error('Failed to update task. Please try again.');
                    },
                }
            );
        }
    };

    const handleDeleteClick = (task: Task) => {
        setSelectedTask(task);
        setIsDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (selectedTask) {
            deleteTask.mutate(selectedTask.id, {
                onSuccess: () => {
                    setIsDeleteDialogOpen(false);
                    setSelectedTask(null);
                    toast.success('Task deleted successfully!');
                },
                onError: () => {
                    toast.error('Failed to delete task. Please try again.');
                },
            });
        }
    };

    if (isLoading) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Dashboard</h2>
                    <p className="text-gray-400 mt-2">Loading your workspace...</p>
                </div>
                <TaskListSkeleton count={3} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <div className="p-4 bg-red-500/10 rounded-full mb-4">
                    <Layout className="w-8 h-8 text-red-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-100 mb-2">Failed to load tasks</h3>
                <p className="text-gray-400 mb-6">
                    We encountered an error while fetching your data.
                </p>
                <Button onClick={() => window.location.reload()} variant="secondary">
                    Try Again
                </Button>
            </div>
        );
    }

    return (
        <>
            <div className="max-w-6xl mx-auto px-4 py-8 pb-32">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-white">Dashboard</h2>
                        <p className="text-gray-400 mt-1">
                            Welcome back! You have <span className="text-cyan-400 font-semibold">{tasks?.length || 0}</span> tasks.
                        </p>
                    </div>
                    <Button onClick={() => setIsCreateModalOpen(true)}>
                        <Plus className="w-5 h-5 mr-2" />
                        New Task
                    </Button>
                </div>

                {/* Analytics Section */}
                <AnalyticsDashboard tasks={tasks || []} />

                {/* Task List */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-100">Recent Tasks</h3>
                    <TaskList
                        tasks={tasks || []}
                        onEdit={handleEdit}
                        onDelete={handleDeleteClick}
                    />
                </div>
            </div>

            {/* Modals */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Create New Task"
            >
                <TaskForm
                    onSubmit={handleCreate}
                    onCancel={() => setIsCreateModalOpen(false)}
                    isLoading={createTask.isPending}
                />
            </Modal>

            <Modal
                isOpen={isEditModalOpen}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setSelectedTask(null);
                }}
                title="Edit Task"
            >
                <TaskForm
                    initialData={selectedTask || undefined}
                    onSubmit={handleUpdate}
                    onCancel={() => {
                        setIsEditModalOpen(false);
                        setSelectedTask(null);
                    }}
                    isLoading={updateTask.isPending}
                />
            </Modal>

            <ConfirmDialog
                isOpen={isDeleteDialogOpen}
                onClose={() => {
                    setIsDeleteDialogOpen(false);
                    setSelectedTask(null);
                }}
                onConfirm={handleDeleteConfirm}
                title="Delete Task"
                message={`Are you sure you want to delete "${selectedTask?.title}"?`}
                confirmText="Delete Task"
                cancelText="Cancel"
                isLoading={deleteTask.isPending}
            />
        </>
    );
}
