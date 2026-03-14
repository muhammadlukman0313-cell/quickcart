import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/CartPage.css';

function CartPage() {
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  const calculateTotal = () => getTotalPrice();

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h1>Shopping Cart</h1>
        <div className="empty-cart-page">
          <p className="empty-cart-emoji">🛒</p>
          <p className="empty-cart-message">Your cart is empty</p>
          <p className="empty-cart-hint">Start shopping to add items to your cart</p>
          <Link to="/" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      
      <div className="cart-page-content">
        <div className="cart-items-list">
          {cart.map(item => (
            <div key={item.id} className="cart-page-item">
              <img 
                src={item.image} 
                alt={item.name} 
                className="cart-page-item-image"
              />
              
              <div className="cart-page-item-details">
                <h3 className="cart-page-item-name">{item.name}</h3>
                <p className="cart-page-item-description">{item.description}</p>
                <p className="cart-page-item-price">${item.price.toFixed(2)}</p>
              </div>

              <div className="cart-page-item-quantity">
                <button 
                  className="quantity-btn"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  title="Decrease quantity"
                >
                  −
                </button>
                <span className="quantity-display">{item.quantity}</span>
                <button 
                  className="quantity-btn"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  title="Increase quantity"
                >
                  +
                </button>
              </div>

              <p className="cart-page-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              <button 
                className="cart-page-remove-btn"
                onClick={() => removeFromCart(item.id)}
                title="Remove from cart"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${calculateTotal().toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-row">
            <span>Tax:</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="summary-total">
            <span>Total:</span>
            <span>${calculateTotal().toFixed(2)}</span>
          </div>
          <button className="checkout-btn">
            Proceed to Checkout
          </button>
          <Link to="/" className="continue-shopping-link">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
