import React, { useState } from 'react';
import './AdminLogin.css';
import api from '../../api';
import { toast } from 'react-toastify';
import { useAdmin } from '../../context/AdminContext';

const AdminLogin = () => {
    const { url, login } = useAdmin();
    const [data, setData] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await api.post(url + "/api/user/login", data);
            if (response.data.success) {
                if (response.data.role !== "admin") {
                    toast.error("This account is not an admin.");
                } else {
                    login(response.data.token);
                    toast.success("Logged in");
                }
            } else {
                toast.error(response.data.message || "Login failed");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed");
        }
        setLoading(false);
    };

    return (
        <div className="admin-login-page">
            <form className="admin-login-card" onSubmit={onSubmit}>
                <h2>Bitez Admin Login</h2>
                <label>Email</label>
                <input name="email" type="email" value={data.email} onChange={onChangeHandler} placeholder="admin@bitez.com" required />
                <label>Password</label>
                <input name="password" type="password" value={data.password} onChange={onChangeHandler} placeholder="Password" required />
                <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
            </form>
        </div>
    );
};

export default AdminLogin;
