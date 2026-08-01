import React, { useEffect, useState } from 'react';
import API from '../api';
import { NavLink } from 'react-router-dom';
import { CheckSquare, Target } from 'lucide-react';

const PlotPage = () => {
    const [plots, setPlots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPlots();
    }, []);

    const fetchPlots = async () => {
        try {
            const response = await API.get('/plots');
            setPlots(response.data);
        } catch (error) {
            setError('Error fetching plots');
            console.error('Error fetching plots:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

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
                        <Target size={16} /> Dashboard
                    </NavLink>
                </nav>
            </aside>
            <main className="flex-1 p-6">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Plots</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {plots.map(plot => (
                        <div key={plot.id} className="bg-white/80 dark:bg-slate-800/70 backdrop-blur-xl rounded-xl p-5 border border-slate-100 dark:border-slate-700/60 ring-1 ring-black/5 dark:ring-white/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Plot ID</p>
                                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/40 dark:to-indigo-900/20 p-2 rounded-lg">
                                    <CheckSquare size={18} className="text-indigo-600 dark:text-indigo-400" />
                                </div>
                            </div>
                            <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{plot.id}</p>
                            <p className="text-sm text-slate-500">Dimensions: {plot.dimensions}</p>
                            <p className="text-sm text-slate-500">Location: {plot.location}</p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default PlotPage;