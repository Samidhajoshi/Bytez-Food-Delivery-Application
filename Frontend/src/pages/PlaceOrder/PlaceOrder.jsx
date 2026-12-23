import React, { useContext, useState } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../context/Storecontext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
    const { getTotalCartAmount, getDeliveryFee, token, food_list, cartItems, url } = useContext(StoreContext);
    const navigate = useNavigate();

    const [data, setData] = useState({
        firstName: "", lastName: "", email: "",
        street: "", city: "", state: "",
        zipcode: "", country: "", phone: ""
    });

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const placeOrder = async (e) => {
        e.preventDefault();

        // build ordered items array
        const orderItems = food_list
            .filter(item => cartItems[item._id] > 0)
            .map(item => ({ ...item, quantity: cartItems[item._id] }));

        const orderData = {
            address: data,
            items: orderItems,
            amount: getTotalCartAmount() + getDeliveryFee(),
        };

        try {
            const response = await axios.post(url + "/api/order/place", orderData, { headers: { token } });
            if (response.data.success) {
                window.location.replace(response.data.session_url);
            } else {
                alert(response.data.message || "Something went wrong. Please try again.");
            }
        } catch (err) {
            console.error("Order placement failed:", err);
            alert(err.response?.data?.message || "Could not place order. Payment provider may not be configured yet.");
        }
    };

    const totalAmount = getTotalCartAmount();
    const deliveryFee = getDeliveryFee();

    // Redirect if not logged in or cart is empty
    if (!token) {
        return (
            <div className="place-order-guard">
                <h2>Please sign in to place an order.</h2>
            </div>
        );
    }

    return (
        <form className='place-order' onSubmit={placeOrder}>
            <div className="place-order-left">
                <p className="title">Delivery Information</p>
                <div className="multi-fields">
                    <input name="firstName" type="text" placeholder='First Name' value={data.firstName} onChange={onChangeHandler} required />
                    <input name="lastName" type="text" placeholder='Last Name' value={data.lastName} onChange={onChangeHandler} required />
                </div>
                <input name="email" type="email" placeholder='Email Address' value={data.email} onChange={onChangeHandler} required />
                <input name="street" type="text" placeholder='Street' value={data.street} onChange={onChangeHandler} required />
                <div className="multi-fields">
                    <input name="city" type="text" placeholder='City' value={data.city} onChange={onChangeHandler} required />
                    <input name="state" type="text" placeholder='State' value={data.state} onChange={onChangeHandler} required />
                </div>
                <div className="multi-fields">
                    <input name="zipcode" type="text" placeholder='Zip Code' value={data.zipcode} onChange={onChangeHandler} required />
                    <input name="country" type="text" placeholder='Country' value={data.country} onChange={onChangeHandler} required />
                </div>
                <input name="phone" type="text" placeholder='Phone Number' value={data.phone} onChange={onChangeHandler} required />
            </div>

            <div className="place-order-right">
                <div className="cart-total">
                    <h2>Order Summary</h2>
                    <div className="cart-total-row">
                        <p>Subtotal</p>
                        <p>₹{totalAmount}</p>
                    </div>
                    <div className="cart-total-row">
                        <p>Delivery Fee</p>
                        <p>{deliveryFee === 0 ? <span className="free-delivery">FREE</span> : `₹${deliveryFee}`}</p>
                    </div>
                    <hr />
                    <div className="cart-total-row total-final">
                        <h3>Total</h3>
                        <h3>₹{totalAmount + deliveryFee}</h3>
                    </div>
                </div>
                <button type="submit">Proceed to Payment →</button>
            </div>
        </form>
    );
};

export default PlaceOrder;
