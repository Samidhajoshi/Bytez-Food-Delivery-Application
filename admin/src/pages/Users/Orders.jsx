import React, { useEffect, useState } from 'react';
import './Orders.css';
import { useAdmin } from '../../context/AdminContext';
import api from '../../api';
import { toast } from 'react-toastify';

const STATUSES = ["Food Processing", "Out for Delivery", "Delivered"];

const Orders = () => {
    const { url } = useAdmin();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response = await api.get(url + "/api/order/list");
            if (response.data.success) setOrders(response.data.data.reverse());
        } catch (err) {
            console.error("Failed to fetch orders:", err);
            toast.error("Failed to load orders");
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, status) => {
        try {
            const response = await api.post(url + "/api/order/status", { orderId, status });
            if (response.data.success) {
                toast.success(`Status updated to "${status}"`);
                fetchOrders();
            }
        } catch (err) {
            console.error("Failed to update status:", err);
            toast.error("Failed to update status");
        }
    };

    useEffect(() => { fetchOrders(); }, []);

    const statusClass = {
        "Food Processing": "badge-warning",
        "Out for Delivery": "badge-info",
        "Delivered": "badge-success",
    };

    return (
        <div className='orders-page'>
            <div className="orders-header">
                <h2 className="page-title">Orders ({orders.length})</h2>
                <button className="btn btn-primary refresh-btn" onClick={fetchOrders}>🔄 Refresh</button>
            </div>

            <div className="card">
                {loading ? (
                    <div className="orders-loading"><div className="spinner-ring"></div></div>
                ) : orders.length === 0 ? (
                    <p className="empty-msg">No orders yet.</p>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Items</th>
                                <th>Address</th>
                                <th>Amount</th>
                                <th>Payment</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order._id}>
                                    <td className="order-id">#{order._id.slice(-6).toUpperCase()}</td>
                                    <td className="order-items-cell">
                                        {order.items.map((item, i) =>
                                            <span key={i} className="item-chip">{item.name} ×{item.quantity}</span>
                                        )}
                                    </td>
                                    <td className="address-cell">
                                        <p>{order.address?.firstName} {order.address?.lastName}</p>
                                        <p className="addr-detail">{order.address?.city}, {order.address?.state}</p>
                                    </td>
                                    <td className="order-amount">₹{order.amount}</td>
                                    <td>
                                        <span className={`badge ${order.payment ? 'badge-success' : 'badge-warning'}`}>
                                            {order.payment ? '✓ Paid' : '⏳ Pending'}
                                        </span>
                                    </td>
                                    <td>
                                        <select
                                            className="status-select"
                                            value={order.status}
                                            onChange={(e) => updateStatus(order._id, e.target.value)}
                                        >
                                            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default Orders;
