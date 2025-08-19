
import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../components/common/Card';
import Icon from '../components/icons/Icon';
import mockApi from '../services/mockApiService';
import { Tournament, ProjectTask } from '../types';

const salesData = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const StatCard: React.FC<{ icon: React.ReactNode; title: string; value: string; change: string; }> = ({ icon, title, value, change }) => (
    <Card>
        <div className="flex items-center">
            <div className="p-3 rounded-full bg-brand-primary/20 mr-4">{icon}</div>
            <div>
                <p className="text-sm text-neutral-400">{title}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
            </div>
        </div>
        <p className="text-xs text-neutral-500 mt-2">{change}</p>
    </Card>
);

const Dashboard: React.FC = () => {
    const [tournaments, setTournaments] = useState<Tournament[]>([]);
    const [tasks, setTasks] = useState<ProjectTask[]>([]);

    useEffect(() => {
        mockApi.fetchTournaments().then(setTournaments);
        mockApi.fetchProjectTasks().then(setTasks);
    }, []);

    const liveTournaments = tournaments.filter(t => t.status === 'Live').length;
    const openTasks = tasks.filter(t => t.status !== 'Done').length;
    
    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white">Dashboard</h2>
            
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<Icon name="pos" className="w-6 h-6 text-brand-accent"/>} title="Today's Revenue" value="$1,280" change="+12% from yesterday" />
                <StatCard icon={<Icon name="tournament" className="w-6 h-6 text-brand-accent"/>} title="Live Tournaments" value={liveTournaments.toString()} change="2 new signups today" />
                <StatCard icon={<Icon name="user" className="w-6 h-6 text-brand-accent"/>} title="Active Players" value="84" change="3 new players this week" />
                <StatCard icon={<Icon name="project" className="w-6 h-6 text-brand-accent"/>} title="Open Projects" value={openTasks.toString()} change="1 task completed today"/>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Sales Chart */}
                <Card className="lg:col-span-2">
                    <h3 className="font-bold text-white mb-4">Weekly Cafe Sales</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={salesData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#383838" />
                            <XAxis dataKey="name" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #383838' }} />
                            <Legend />
                            <Line type="monotone" dataKey="sales" stroke="#6A0DAD" strokeWidth={2} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
                {/* Recent Activity */}
                <Card>
                    <h3 className="font-bold text-white mb-4">Recent Activity</h3>
                    <ul className="space-y-4">
                        {tasks.slice(0, 4).map(task => (
                            <li key={task.id} className="flex items-start space-x-3">
                                <img src={task.assignee.avatarUrl} alt={task.assignee.name} className="w-8 h-8 rounded-full mt-1" />
                                <div>
                                    <p className="text-sm text-white">{task.title}</p>
                                    <p className="text-xs text-neutral-400">Assigned to {task.assignee.name}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
