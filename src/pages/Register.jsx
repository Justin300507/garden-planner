import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';
import { CheckSquare } from 'lucide-react';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await API.post('/auth/signup', { email, password });
            localStorage.setItem('token', response.data.access_token);
            navigate('/dashboard');
        } catch (err) {
            setError('Registration failed. Please try again.');
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-slate-200">
            <h1 className="text-2xl font-bold mb-4">Register for Garden Planner</h1>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={handleSubmit} className="bg-white/80 dark:bg-slate-800/70 backdrop-blur-xl rounded-xl p-6 border border-slate-100 dark:border-slate-700/60 ring-1 ring-black/5 dark:ring-white/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus:ring focus:ring-indigo-500"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus:ring focus:ring-indigo-500"
                    />
                </div>
                <button type="submit" className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:opacity-90 text-white font-bold py-2 px-4 rounded-md flex items-center gap-2">
                    <CheckSquare size={16} /> Register
                </button>
            </form>
        </div>
    );
};

export default Register;