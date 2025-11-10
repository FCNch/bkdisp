
import React, { useEffect, useState, useMemo } from 'react';
import { getTasks } from '../../services/mockApi';
import { Task, TaskStatus } from '../../types';

const HRPage: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    
    const TaskCard: React.FC<{ task: Task }> = ({ task }) => (
        <div className="bg-primary p-4 rounded-lg shadow-md mb-3">
            <h4 className="font-bold text-text-primary">{task.title}</h4>
            <p className="text-sm text-text-secondary mt-1">{task.description}</p>
            <div className="flex items-center justify-end mt-3">
                <img src={task.assignee.avatarUrl} alt={task.assignee.name} className="w-6 h-6 rounded-full" />
            </div>
        </div>
    );

    useEffect(() => {
        getTasks()
            .then(data => {
                setTasks(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch tasks", err);
                setLoading(false);
            });
    }, []);

    const columns = useMemo(() => {
        const grouped: { [key in TaskStatus]: Task[] } = {
            [TaskStatus.ToDo]: [],
            [TaskStatus.InProgress]: [],
            [TaskStatus.Done]: [],
        };
        tasks.forEach(task => {
            grouped[task.status].push(task);
        });
        return [
            { title: 'To Do', status: TaskStatus.ToDo, tasks: grouped[TaskStatus.ToDo] },
            { title: 'In Progress', status: TaskStatus.InProgress, tasks: grouped[TaskStatus.InProgress] },
            { title: 'Done', status: TaskStatus.Done, tasks: grouped[TaskStatus.Done] },
        ];
    }, [tasks]);

    if (loading) {
        return <div className="text-center text-text-secondary">Loading HR tasks...</div>;
    }

    const columnColors = {
        [TaskStatus.ToDo]: 'border-t-yellow-400',
        [TaskStatus.InProgress]: 'border-t-blue-400',
        [TaskStatus.Done]: 'border-t-green-400',
    };

    return (
        <div>
             <h2 className="text-2xl font-semibold text-text-primary mb-6">HR Task Board</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {columns.map(column => (
                    <div key={column.status} className={`bg-secondary rounded-lg shadow-lg border-t-4 ${columnColors[column.status]}`}>
                        <h3 className="p-4 text-lg font-bold text-text-primary border-b border-slate-700">{column.title} ({column.tasks.length})</h3>
                        <div className="p-4 overflow-y-auto h-[60vh]">
                            {column.tasks.length > 0 ? (
                                column.tasks.map(task => <TaskCard key={task.id} task={task} />)
                            ) : (
                                <p className="text-sm text-text-secondary text-center py-4">No tasks in this column.</p>
                            )}
                        </div>
                    </div>
                ))}
             </div>
        </div>
    );
};

export default HRPage;
