import React, { useEffect, useState } from 'react';
import './Users.css';
import { useAdmin } from '../../context/AdminContext';
import api from '../../api';

const Users = () => {
    const { url } = useAdmin();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await api.get(url + "/api/user/list");
            if (response.data.success) setUsers(response.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const getInitials = (name) => name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) || '?';

    return (
        <div className='users-page'>
            <h2 className="page-title">Users ({users.length})</h2>
            <div className="card">
                {loading ? (
                    <div className="users-loading"><div className="spinner-ring"></div></div>
                ) : users.length === 0 ? (
                    <p className="empty-msg">No users registered yet.</p>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Avatar</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>User ID</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user._id}>
                                    <td>
                                        <div className="user-avatar">{getInitials(user.name)}</div>
                                    </td>
                                    <td className="user-name">{user.name}</td>
                                    <td className="user-email">{user.email}</td>
                                    <td className="user-id">{user._id.slice(-8).toUpperCase()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default Users;
