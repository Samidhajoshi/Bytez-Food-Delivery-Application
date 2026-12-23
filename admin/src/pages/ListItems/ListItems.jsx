import React, { useEffect, useState } from 'react';
import './ListItems.css';
import { useAdmin } from '../../context/AdminContext';
import api from '../../api';
import { toast } from 'react-toastify';

const ListItems = () => {
    const { url } = useAdmin();
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchList = async () => {
        setLoading(true);
        try {
            const response = await api.get(url + "/api/food/list");
            if (response.data.success) setList(response.data.data);
        } catch (err) {
            console.error("Failed to fetch food list:", err);
            toast.error("Failed to load food items");
        } finally {
            setLoading(false);
        }
    };

    const removeFood = async (id) => {
        if (!window.confirm("Remove this item?")) return;
        try {
            const response = await api.post(url + "/api/food/remove", { id });
            if (response.data.success) {
                toast.success("Item removed");
                fetchList();
            } else {
                toast.error("Failed to remove item");
            }
        } catch (err) {
            console.error("Failed to remove item:", err);
            toast.error("Failed to remove item");
        }
    };

    useEffect(() => { fetchList(); }, []);

    return (
        <div className='list-items'>
            <h2 className="page-title">Food Items ({list.length})</h2>
            <div className="card">
                {loading ? (
                    <div className="list-loading"><div className="spinner-ring"></div></div>
                ) : list.length === 0 ? (
                    <p className="empty-msg">No food items found. Add some!</p>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {list.map((item) => (
                                <tr key={item._id}>
                                    <td>
                                        <img
                                            src={`${url}/images/${item.image}`}
                                            alt={item.name}
                                            className="food-thumb"
                                        />
                                    </td>
                                    <td>
                                        <p className="food-name">{item.name}</p>
                                        <p className="food-desc">{item.description.slice(0, 50)}...</p>
                                    </td>
                                    <td><span className="badge badge-info">{item.category}</span></td>
                                    <td className="food-price">₹{item.price}</td>
                                    <td>
                                        <button className="btn btn-danger remove-btn" onClick={() => removeFood(item._id)}>
                                            🗑️ Remove
                                        </button>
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

export default ListItems;
