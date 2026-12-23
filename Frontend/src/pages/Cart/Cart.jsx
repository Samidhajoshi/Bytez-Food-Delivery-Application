import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/Storecontext'
import {useNavigate} from 'react-router-dom';

const Cart = () => {

  const { cartItems, food_list, addToCart,getDeliveryFee,getTotalCartAmount,removeFromCart,deleteFromCart,url } = useContext(StoreContext)
  const navigate = useNavigate();
  const totalAmount = getTotalCartAmount();
  const deliveryFee = getDeliveryFee();
  const finalAmount = totalAmount + deliveryFee;

  const cartEmpty = food_list.filter(item => cartItems[item._id] > 0).length === 0

  return (
    <div className='cart'>

      <h2>Your Cart </h2>

      <div className="cart-items">

        {/* Header */}
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        <hr />

        {/* Empty Cart */}
        {cartEmpty && (
          <div className="empty-cart">
            <h2>Your cart is empty </h2>
            <p>Add some delicious items to continue</p>
          </div>
        )}

        {/* Items */}
        {food_list.map((item) => {
          if (cartItems[item._id] > 0) {
            return (
              <div className='cart-items-title cart-items-item' key={item._id}>

                <img src={`${url}/images/${item.image}`} alt={item.name} />

                <p className="cart-item-name">{item.name}</p>

                <p className="cart-item-price">₹{item.price}</p>

                {/* Quantity */}
              <div className="qty-box">
                <button onClick={() => removeFromCart(item._id)}>-</button>
                <span>{cartItems[item._id]}</span>
                <button onClick={() => addToCart(item._id)}>+</button>
              </div>

                {/* Total */}
                <p className="cart-item-total">
                  ₹{item.price * cartItems[item._id]}
                </p>

                <button
                  className="remove-btn"
                  onClick={() => deleteFromCart(item._id)}
                >
                  Remove
                </button>
              </div>
            )
          }
          return null
        })}

        {!cartEmpty && (
  <div className="cart-summary">

    <div className="cart-total">
      <div className="cart-total-row">
        <p>Subtotal</p>
        <p>₹{totalAmount}</p>
      </div>

      <div className="cart-total-row">
        <p>Delivery Fee</p>
        <p>₹{deliveryFee}</p>
      </div>

      <hr />

      <div className="cart-total-row total-final">
        <h3>Total</h3>
        <h3>₹{finalAmount}</h3>
      </div>
    </div>

    <button onClick={() => navigate('/order')} className="checkout-btn">
      checkout
    </button>

  </div>
)}
        

      </div>
    </div>
  )
}

export default Cart