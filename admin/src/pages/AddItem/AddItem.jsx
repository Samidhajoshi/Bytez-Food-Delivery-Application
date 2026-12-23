import React, { useState } from 'react';
import './AddItem.css';
import { useAdmin } from '../../context/AdminContext';
import api from '../../api';
import { toast } from 'react-toastify';

const CATEGORIES = ["Dessert", "Rolls", "Chineese", "Non-Veg", "Pizza", "Veg", "Sandwich", "Salad"];

const AddItem = () => {
    const { url } = useAdmin();
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({
        name: "", description: "", price: "", category: "Dessert"
    });

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const onImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!image) { toast.error("Please upload an image"); return; }
        setLoading(true);
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("price", Number(data.price));
        formData.append("category", data.category);
        formData.append("image", image);

        try {
            const response = await api.post(url + "/api/food/add", formData);
            if (response.data.success) {
                toast.success("Food item added successfully! 🎉");
                setData({ name: "", description: "", price: "", category: "Dessert" });
                setImage(null);
                setPreview(null);
            } else {
                toast.error(response.data.message);
            }
        } catch (err) {
            toast.error("Failed to add item. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='add-item'>
            <h2 className="page-title">Add Food Item</h2>
            <div className="card add-form-card">
                <form onSubmit={onSubmit} className="add-form">
                    {/* Image Upload */}
                    <div className="image-upload-section">
                        <label className="image-upload-label" htmlFor="food-image">
                            {preview
                                ? <img src={preview} alt="preview" className="image-preview" />
                                : <div className="upload-placeholder">
                                    <span className="upload-icon">📷</span>
                                    <p>Click to upload image</p>
                                    <span className="upload-hint">PNG, JPG up to 5MB</span>
                                  </div>
                            }
                        </label>
                        <input id="food-image" type="file" accept="image/*" onChange={onImageChange} hidden />
                    </div>

                    <div className="form-fields">
                        <div className="form-group">
                            <label>Item Name</label>
                            <input name="name" type="text" placeholder="e.g. Butter Chicken" value={data.name} onChange={onChangeHandler} required />
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <textarea name="description" rows={3} placeholder="Describe the item..." value={data.description} onChange={onChangeHandler} required />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Price (₹)</label>
                                <input name="price" type="number" min="1" placeholder="e.g. 249" value={data.price} onChange={onChangeHandler} required />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select name="category" value={data.category} onChange={onChangeHandler}>
                                    {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                </select>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                            {loading ? "Adding..." : "➕ Add Item"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddItem;
