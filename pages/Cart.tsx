import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useShop();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <div className="w-32 h-32 bg-plant-tint rounded-full flex items-center justify-center mb-6">
           <span className="text-6xl">🛒</span>
        </div>
        <h2 className="text-2xl font-serif font-bold text-earth-brown mb-2">Your cart is empty</h2>
        <p className="text-earth-brown/60 mb-8">Looks like you haven't added any plants yet.</p>
        <Link to="/shop" className="px-8 py-3 bg-plant-primary text-white rounded-full font-bold hover:bg-plant-dark transition">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-serif font-bold text-earth-brown mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Cart Items */}
        <div className="flex-1 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 p-4 bg-earth-clay border border-earth-stone/50 rounded-xl shadow-sm">
              <Link to={`/product/${item.id}`} className="shrink-0 w-24 h-24 bg-white rounded-lg overflow-hidden">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
              </Link>
              
              <div className="flex-1 text-center sm:text-left">
                <Link to={`/product/${item.id}`} className="font-serif font-bold text-lg text-earth-brown hover:text-plant-primary">{item.name}</Link>
                <div className="text-sm text-earth-brown/60">{item.category}</div>
                <div className="font-bold text-plant-primary mt-1">${item.price.toFixed(2)}</div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center border border-earth-stone rounded-lg bg-white">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 hover:bg-plant-tint text-earth-brown"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-earth-brown">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 hover:bg-plant-tint text-earth-brown"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-earth-brown/50 hover:text-functional-error transition"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="w-full lg:w-96">
          <div className="bg-earth-clay p-6 rounded-2xl border border-earth-stone/50 shadow-sm sticky top-24">
            <h2 className="font-serif font-bold text-xl mb-6 text-earth-brown">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-earth-brown/80">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-earth-brown/80">
                <span>Shipping</span>
                <span>{cartTotal > 100 ? 'Free' : '$15.00'}</span>
              </div>
              <div className="flex justify-between text-earth-brown/80">
                <span>Tax (Estimated)</span>
                <span>${(cartTotal * 0.08).toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-earth-stone pt-4 mb-6">
              <div className="flex justify-between font-bold text-lg text-earth-brown">
                <span>Total</span>
                <span>${(cartTotal + (cartTotal > 100 ? 0 : 15) + (cartTotal * 0.08)).toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-floral-coral text-white font-bold py-3 rounded-xl hover:bg-floral-coral/90 transition flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </button>
            
            <div className="mt-4 text-xs text-center text-earth-brown/60">
              Free shipping on orders over $100
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;