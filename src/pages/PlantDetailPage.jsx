import React, { useEffect, useState } from 'react';
import API from '../api';
import { NavLink, useParams } from 'react-router-dom';
import { CheckSquare, Calendar, Clock } from 'lucide-react';

const PlantDetailPage = () => {
    const { id } = useParams();
    const [plant, setPlant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPlantDetail();
    }, [id]);

    const fetchPlantDetail = async () => {
        try {
            const response = await API.get(`/plants/${id}`);
            setPlant(response.data);
        } catch (error) {
            setError('Error fetching plant details.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;
    if (!plant) return <div>No plant found.</div>;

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
                        <CheckSquare size={16} /> Dashboard
                    </NavLink>
                </nav>
            </aside>
            <main className="flex-1 p-6">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Plant Details</h1>
                <div className="bg-white/80 dark:bg-slate-800/70 backdrop-blur-xl rounded-xl p-5 border border-slate-100 dark:border-slate-700/60 ring-1 ring-black/5 dark:ring-white/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">{plant.name}</p>
                    <p className="text-sm text-slate-500">Planting Date: <span className="font-medium">{new Date(plant.planting_date).toLocaleDateString()}</span></p>
                    <p className="text-sm text-slate-500">Plot ID: <span className="font-medium">{plant.plot_id}</span></p>
                </div>
            </main>
        </div>
    );
};

export default PlantDetailPage;