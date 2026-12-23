import React, { createContext, useContext, useState, useEffect } from 'react';
import api, { setUnauthorizedHandler } from '../api';

const AdminContext = createContext(null);

export const useAdmin = () => useContext(AdminContext);

const AdminContextProvider = ({ children }) => {
    const url = "http://localhost:4000";
    const [token, setToken] = useState(localStorage.getItem("adminToken") || "");

    const login = (newToken) => {
        localStorage.setItem("adminToken", newToken);
        setToken(newToken);
    };

    const logout = () => {
        localStorage.removeItem("adminToken");
        setToken("");
    };

    // auto-logout whenever any request comes back 401 (expired/invalid token)
    useEffect(() => {
        setUnauthorizedHandler(() => logout());
    }, []);

    return (
        <AdminContext.Provider value={{ url, token, setToken, login, logout, api }}>
            {children}
        </AdminContext.Provider>
    );
};

export default AdminContextProvider;
