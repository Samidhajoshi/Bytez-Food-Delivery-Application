import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import AdminContextProvider, { useAdmin } from './context/AdminContext';
import Sidebar from './components/Sidebar/Sidebar';
import AdminNavbar from './components/AdminNavbar/AdminNavbar';
import Dashboard from './pages/Dashboard/Dashboard';
import AddItem from './pages/AddItem/AddItem';
import ListItems from './pages/ListItems/ListItems';
import Orders from './pages/Orders/Orders';
import Users from './pages/Users/Users';
import AdminLogin from './pages/Login/AdminLogin';

const ProtectedLayout = () => {
    const { token } = useAdmin();
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return (
        <div className="admin-layout">
            <Sidebar />
            <div className="admin-main">
                <AdminNavbar />
                <div className="admin-content">
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/add"       element={<AddItem />} />
                        <Route path="/list"      element={<ListItems />} />
                        <Route path="/orders"    element={<Orders />} />
                        <Route path="/users"     element={<Users />} />
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                </div>
            </div>
        </div>
    );
};

const AppRoutes = () => {
    const { token } = useAdmin();
    return (
        <Routes>
            <Route path="/login" element={token ? <Navigate to="/dashboard" replace /> : <AdminLogin />} />
            <Route path="/*" element={<ProtectedLayout />} />
        </Routes>
    );
};

const App = () => {
    return (
        <AdminContextProvider>
            <ToastContainer position="top-right" autoClose={3000} theme="colored" />
            <AppRoutes />
        </AdminContextProvider>
    );
};

export default App;
