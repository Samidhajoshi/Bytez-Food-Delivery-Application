import React from 'react';
import './AdminNavbar.css';
import { useAdmin } from '../../context/AdminContext';

const AdminNavbar = () => {
    const { logout } = useAdmin();

    return (
        <header className='admin-navbar'>
            <div className="admin-navbar-left">
                <h1 className="page-heading">Admin Panel</h1>
            </div>
            <div className="admin-navbar-right">
                <div className="admin-avatar">AD</div>
                <button className="logout-btn" onClick={logout}>Logout</button>
            </div>
        </header>
    );
};

export default AdminNavbar;
