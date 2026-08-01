import React, { useEffect, useState } from 'react';
import API from '../api';
import { NavLink } from 'react-router-dom';
import { CheckSquare, Calendar, Clock, Target, Layers, Zap, Star, ListTodo } from 'lucide-react';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [stats, setStats] = useState({ totalTasks: 0, completedTasks: 0, activeTasks: 0 });

    useEffect(() => {
        fetchTasks();
        fetchStats();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await API.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await API.get('/stats/summary');
            setStats(response.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="animate-float-slow absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 opacity-20 dark:opacity-10 blur-3xl" />
                <div className="animate-float-slower absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 opacity-10 dark:opacity-[0.07] blur-3xl" />
            </div>
            <aside className="w-56 bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-slate-200 flex flex-col px-3 py-4 fixed h-full z-10">
                <div className="flex items-center gap-2 px-2 mb-6">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <span className="text-white text-sm font-bold">G</span>
                    </div>
                    <span className="font-bold text-lg bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">Garden Planner</span>
                </div>
                <nav className="flex-1 space-y-0.5">
                    <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30' : 'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-slate-400 hover:bg-white/5 hover:text-white')}> 
                        <Layers size={16} /> Dashboard
                    </NavLink>
                </nav>
            </aside>
            <main className="flex-1 p-6">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white/80 dark:bg-slate-800/70 backdrop-blur-xl rounded-xl p-5 border border-slate-100 dark:border-slate-700/60 ring-1 ring-black/5 dark:ring-white/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Tasks</p>
                            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/40 dark:to-indigo-900/20 p-2 rounded-lg">
                                <CheckSquare size={18} className="text-indigo-600 dark:text-indigo-400" />
                            </div>
                        </div>
                        <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stats.totalTasks}</p>
                    </div>
                    <div className="bg-white/80 dark:bg-slate-800/70 backdrop-blur-xl rounded-xl p-5 border border-slate-100 dark:border-slate-700/60 ring-1 ring-black/5 dark:ring-white/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Completed Tasks</p>
                            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/40 dark:to-indigo-900/20 p-2 rounded-lg">
                                <CheckSquare size={18} className="text-indigo-600 dark:text-indigo-400" />
                            </div>
                        </div>
                        <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stats.completedTasks}</p>
                    </div>
                    <div className="bg-white/80 dark:bg-slate-800/70 backdrop-blur-xl rounded-xl p-5 border border-slate-100 dark:border-slate-700/60 ring-1 ring-black/5 dark:ring-white/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Active Tasks</p>
                            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/40 dark:to-indigo-900/20 p-2 rounded-lg">
                                <CheckSquare size={18} className="text-indigo-600 dark:text-indigo-400" />
                            </div>
                        </div>
                        <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stats.activeTasks}</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    {/* Kanban Board or other components can be added here */}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;