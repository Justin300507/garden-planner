import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import PlotOverviewPage from './pages/PlotOverviewPage';
import PlantDetailPage from './pages/PlantDetailPage';
import PlotDetailPage from './pages/PlotDetailPage';
import PrivateRoute from './components/PrivateRoute';
import PlantPage from './pages/PlantPage'
import PlotPage from './pages/PlotPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

const AppRoutes = () => {
  const navigate = useNavigate();
  const [dark, setDark] = React.useState(() => localStorage.getItem('theme') === 'dark');

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const onLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('display_name');
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_email');
    navigate('/login');
  };

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<PrivateRoute><Dashboard dark={dark} setDark={setDark} onLogout={onLogout} /></PrivateRoute>} />
      <Route path="/plots" element={<PrivateRoute><PlotOverviewPage dark={dark} setDark={setDark} onLogout={onLogout} /></PrivateRoute>} />
      <Route path="/plants/:id" element={<PrivateRoute><PlantDetailPage dark={dark} setDark={setDark} onLogout={onLogout} /></PrivateRoute>} />
      <Route path="/plots/:id" element={<PrivateRoute><PlotDetailPage dark={dark} setDark={setDark} onLogout={onLogout} /></PrivateRoute>} />

      <Route path="/plant" element={<PrivateRoute><PlantPage /></PrivateRoute>} />

      <Route path="/plot" element={<PrivateRoute><PlotPage /></PrivateRoute>} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default function App() {
  return (<BrowserRouter><AppRoutes /></BrowserRouter>);
}