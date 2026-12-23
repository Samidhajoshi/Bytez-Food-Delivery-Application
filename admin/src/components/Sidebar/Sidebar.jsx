import React from 'react';
import './Sidebar.css';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/add',       icon: '➕', label: 'Add Item' },
    { path: '/list',      icon: '🍽️', label: 'Food Items' },
    { path: '/orders',    icon: '📦', label: 'Orders' },
    { path: '/users',     icon: '👥', label: 'Users' },
];

const Sidebar = () => {
    return (
        <aside className='sidebar'>
            <div className="sidebar-brand">
                <span className="brand-icon">🍴</span>
                <span className="brand-name">Bitez Admin</span>
            </div>
            <nav className="sidebar-nav">
                {NAV_ITEMS.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
