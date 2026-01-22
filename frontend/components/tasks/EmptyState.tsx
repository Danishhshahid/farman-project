import { ListTodo } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-white/5 rounded-2xl bg-white/5">
      <div className="bg-white/5 p-4 rounded-full mb-4">
        <ListTodo className="w-8 h-8 text-cyan-400" />
      </div>
      <h3 className="text-lg font-medium text-white mb-2">
        No tasks yet
      </h3>
      <p className="text-gray-400 max-w-sm">
        Get started by creating your first task. Click the "New Task" button to begin organizing your work.
      </p>
    </div>
  );
}
