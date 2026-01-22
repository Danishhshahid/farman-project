'use client';

import { motion } from 'framer-motion';
import { Check, Circle, Pencil, Trash2 } from 'lucide-react';
import type { Task } from '@/lib/api/types';
import { Card } from '../ui/Card';
import { taskVariants, completeAnimation } from '@/lib/utils/animations';
import { useToggleTask } from '@/hooks/useToggleTask';

interface TaskItemProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}

export function TaskItem({ task, onEdit, onDelete }: TaskItemProps) {
  const toggleTask = useToggleTask();

  const handleToggle = () => {
    toggleTask.mutate(task.id);
  };

  return (
    <motion.div
      variants={taskVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="flex items-start gap-3 hover:shadow-lg transition-shadow border-white/5 bg-gray-900/40">
        <button
          onClick={handleToggle}
          className="mt-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded-full"
          aria-label={task.is_completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          <motion.div
            animate={task.is_completed ? completeAnimation : {}}
            className={`rounded-full p-0.5 ${task.is_completed ? 'bg-cyan-500/10' : 'bg-white/5'}`}
          >
            {task.is_completed ? (
              <Check className="w-5 h-5 text-cyan-400" />
            ) : (
              <Circle className="w-5 h-5 text-gray-500" />
            )}
          </motion.div>
        </button>

        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-medium transition-colors ${task.is_completed
                ? 'line-through text-gray-500'
                : 'text-gray-100'
              }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p
              className={`mt-1 text-sm ${task.is_completed ? 'text-gray-600' : 'text-gray-400'
                }`}
            >
              {task.description}
            </p>
          )}
          <p className="mt-2 text-xs text-gray-600">
            {new Date(task.created_at).toLocaleDateString()}
          </p>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          {onEdit && (
            <button
              onClick={() => onEdit(task)}
              className="p-2 text-gray-500 hover:text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded transition-colors"
              aria-label="Edit task"
            >
              <Pencil className="w-4 h-4" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(task)}
              className="p-2 text-gray-500 hover:text-red-400 focus:outline-none focus:ring-2 focus:ring-red-500 rounded transition-colors"
              aria-label="Delete task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
