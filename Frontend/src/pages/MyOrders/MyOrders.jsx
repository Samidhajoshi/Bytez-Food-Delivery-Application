import React, { useContext, useEffect, useState } from 'react';
import './MyOrders.css';
import { StoreContext } from '../../context/Storecontext';
import axios from 'axios';
import { assets } from '../../assets/assets';

const MyOrders = () => {
    const { url, token } = useContext(StoreContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response = await axios.post(url + "/api/order/userorders", {}, { headers: { token } });
            if (response.data.success) {
                setOrders(response.data.data.reverse());
            }
        } catch (err) {
            console.error("Failed to fetch orders:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchOrders();
    }, [token]);

    const statusColors = {
        "Food Processing": "#f59e0b",
        "Out for Delivery": "#3b82f6",
        "Delivered": "#10b981",
    };

    return (
        <div className='my-orders'>
            <h2>My Orders</h2>
            {loading ? (
                <div className="orders-loading">
                    <div className="spinner"></div>
                </div>
            ) : orders.length === 0 ? (
                <div className="orders-empty">
                    <img src={assets.parcel_icon} alt="no orders" />
                    <p>No orders yet. Go explore our menu!</p>
                </div>
            ) : (
                <div className="orders-container">
                    {orders.map((order, index) => (
                        <div key={index} className="order-card">
                            <img src={assets.parcel_icon} alt="order" className="order-icon" />
                            <div className="order-info">
                                <p className="order-items">
                                    {order.items.map((item, i) =>
                                        `${item.name} x${item.quantity}${i < order.items.length - 1 ? ", " : ""}`
                                    )}
                                </p>
                                <p className="order-amount">₹{order.amount} &bull; {order.items.length} item{order.items.length > 1 ? "s" : ""}</p>
                            </div>
                            <div className="order-status" style={{ color: statusColors[order.status] || "#6b7280" }}>
                                <span className="status-dot"></span>
                                {order.status}
                            </div>
                            <button className="track-btn" onClick={fetchOrders}>Track Order</button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyOrders;
