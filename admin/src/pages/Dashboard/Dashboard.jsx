import React, { useEffect, useState } from 'react';
import './Dashboard.css';
import { useAdmin } from '../../context/AdminContext';
import api from '../../api';

const StatCard = ({ label, value, icon, color }) => (
    <div className="stat-card" style={{ '--accent': color }}>
        <div className="stat-icon">{icon}</div>
        <div className="stat-info">
            <p className="stat-label">{label}</p>
            <h3 className="stat-value">{value}</h3>
        </div>
    </div>
);

const Dashboard = () => {
    const { url } = useAdmin();
    const [stats, setStats] = useState({ orders: 0, revenue: 0, food: 0, pending: 0 });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        try {
            const [ordersRes, foodRes] = await Promise.all([
                api.get(url + "/api/order/list"),
                api.get(url + "/api/food/list"),
            ]);
            if (ordersRes.data.success) {
                const orders = ordersRes.data.data;
                const revenue = orders
                    .filter(o => o.payment)
                    .reduce((sum, o) => sum + o.amount, 0);
                const pending = orders.filter(o => o.status === "Food Processing").length;
                setStats({
                    orders: orders.length,
                    revenue,
                    food: foodRes.data.data?.length || 0,
                    pending,
                });
                setRecentOrders(orders.slice(-5).reverse());
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchStats(); }, []);

    const statusClass = { "Food Processing": "badge-warning", "Out for Delivery": "badge-info", "Delivered": "badge-success" };

    return (
        <div className='dashboard'>
            <h2 className="page-title">Dashboard</h2>

            {loading ? <div className="dash-loading"><div className="spinner-ring"></div></div> : (
                <>
                    <div className="stats-grid">
                        <StatCard label="Total Orders"   value={stats.orders}           icon="📦" color="#7b2ff7" />
                        <StatCard label="Total Revenue"  value={`₹${stats.revenue}`}    icon="💰" color="#10b981" />
                        <StatCard label="Menu Items"     value={stats.food}             icon="🍽️" color="#3b82f6" />
                        <StatCard label="Pending Orders" value={stats.pending}          icon="⏳" color="#f59e0b" />
                    </div>

                    <div className="card recent-orders">
                        <h3 className="section-title">Recent Orders</h3>
                        {recentOrders.length === 0 ? (
                            <p className="empty-msg">No orders yet.</p>
                        ) : (
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Items</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Payment</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.map(order => (
                                        <tr key={order._id}>
                                            <td className="order-id">#{order._id.slice(-6).toUpperCase()}</td>
                                            <td>{order.items.length} item{order.items.length > 1 ? 's' : ''}</td>
                                            <td className="amount">₹{order.amount}</td>
                                            <td><span className={`badge ${statusClass[order.status] || 'badge-warning'}`}>{order.status}</span></td>
                                            <td><span className={`badge ${order.payment ? 'badge-success' : 'badge-warning'}`}>{order.payment ? 'Paid' : 'Pending'}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default Dashboard;
