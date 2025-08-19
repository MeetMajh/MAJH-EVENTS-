
import React, { useState, useEffect } from 'react';
import mockApi from '../services/mockApiService';
import { ProjectTask, TaskStatus } from '../types';
import Card from '../components/common/Card';

const TaskCard: React.FC<{ task: ProjectTask }> = ({ task }) => (
    <Card className="mb-3 cursor-grab active:cursor-grabbing">
        <h4 className="font-bold text-white">{task.title}</h4>
        <p className="text-sm text-neutral-400 my-2">{task.description}</p>
        <div className="flex justify-between items-center mt-3">
            <span className="text-xs text-neutral-500">{task.dueDate}</span>
            <img src={task.assignee.avatarUrl} alt={task.assignee.name} className="w-8 h-8 rounded-full" title={`Assigned to ${task.assignee.name}`} />
        </div>
    </Card>
);

const ProjectColumn: React.FC<{ title: TaskStatus; tasks: ProjectTask[] }> = ({ title, tasks }) => {
    const statusColors: Record<TaskStatus, string> = {
        [TaskStatus.TODO]: 'border-blue-500',
        [TaskStatus.IN_PROGRESS]: 'border-yellow-500',
        [TaskStatus.DONE]: 'border-green-500',
    };
    return (
        <div className="bg-neutral-800 rounded-lg w-80 flex-shrink-0">
            <h3 className={`font-bold text-white p-4 border-t-4 ${statusColors[title]} rounded-t-lg`}>
                {title} ({tasks.length})
            </h3>
            <div className="p-2 h-[calc(100vh-20rem)] overflow-y-auto">
                {tasks.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
        </div>
    );
};

const ProjectManagement: React.FC = () => {
    const [tasks, setTasks] = useState<ProjectTask[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        mockApi.fetchProjectTasks().then(data => {
            setTasks(data);
            setLoading(false);
        });
    }, []);

    const columns = Object.values(TaskStatus).map(status => ({
        title: status,
        tasks: tasks.filter(task => task.status === status),
    }));

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Project Board</h2>
            {loading ? (
                <p>Loading projects...</p>
            ) : (
                <div className="flex space-x-6 overflow-x-auto pb-4">
                    {columns.map(col => (
                        <ProjectColumn key={col.title} title={col.title} tasks={col.tasks} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProjectManagement;
