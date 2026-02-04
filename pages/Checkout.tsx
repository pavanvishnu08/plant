import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Loader2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';
import { Order } from '../types';

const Checkout: React.FC = () => {
  const { cart, cartTotal, placeOrder } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  
  const [formData, setFormData] = useState({
    firstName: user?.name.split(' ')[0] || '',
    lastName: user?.name.split(' ')[1] || '',
    email: user?.email || '',
    street: '',
    city: '',
    state: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  if (cart.length === 0 && step !== 'confirmation') {
    return <div className="p-10 text-center text-earth-brown">Your cart is empty. <button onClick={() => navigate('/shop')} className="text-plant-primary underline">Go Shop</button></div>;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const order: Order = {
        id: Math.random().toString(36).substr(2, 9),
        userId: user?.id || 'guest',
        items: [...cart],
        total: cartTotal,
        date: new Date().toISOString(),
        status: 'Pending',
        shippingAddress: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zip: formData.zip
        }
      };
      
      placeOrder(order);
      setLoading(false);
      setStep('confirmation');
      window.scrollTo(0,0);
    }, 2000);
  };

  const totalAmount = (cartTotal + (cartTotal > 100 ? 0 : 15) + (cartTotal * 0.08)).toFixed(2);

  if (step === 'confirmation') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-plant-tint rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-plant-primary" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-earth-brown mb-2">Order Confirmed!</h1>
        <p className="text-earth-brown/80 mb-8">Thank you for bringing nature home. Your plants are being prepared with care.</p>
        
        <div className="bg-earth-clay p-6 rounded-xl border border-earth-stone/50 shadow-sm text-left mb-8">
           <h3 className="font-bold mb-4 text-earth-brown">What happens next?</h3>
           <ul className="text-sm text-earth-brown/80 space-y-2 list-disc pl-5">
             <li>You will receive an email confirmation shortly.</li>
             <li>We will notify you when your plants are shipped (est. 2-3 days).</li>
             <li>Check your email for care instructions specific to your order.</li>
           </ul>
        </div>

        <button onClick={() => navigate('/')} className="px-8 py-3 bg-plant-primary text-white font-bold rounded-full hover:bg-plant-dark transition">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Forms */}
        <div>
          <h1 className="text-2xl font-serif font-bold text-earth-brown mb-8">
            {step === 'shipping' ? 'Shipping Details' : 'Payment Method'}
          </h1>
          
          {step === 'shipping' ? (
            <form onSubmit={handleShippingSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input required name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="First Name" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
                <input required name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Last Name" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
              </div>
              <input required type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
              <input required name="street" value={formData.street} onChange={handleInputChange} placeholder="Street Address" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
              <div className="grid grid-cols-3 gap-4">
                <input required name="city" value={formData.city} onChange={handleInputChange} placeholder="City" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
                <input required name="state" value={formData.state} onChange={handleInputChange} placeholder="State" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
                <input required name="zip" value={formData.zip} onChange={handleInputChange} placeholder="ZIP Code" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
              </div>
              <button type="submit" className="w-full mt-6 bg-plant-primary text-white font-bold py-3 rounded-lg hover:bg-plant-dark transition">
                Continue to Payment
              </button>
            </form>
          ) : (
             <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div className="bg-earth-clay p-4 rounded-lg mb-4 text-sm text-earth-brown border border-earth-stone/50">
                This is a demo checkout. No actual payment will be processed.
              </div>
              <input required name="cardName" value={formData.cardName} onChange={handleInputChange} placeholder="Name on Card" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
              <input required name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} placeholder="Card Number (0000 0000 0000 0000)" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
              <div className="grid grid-cols-2 gap-4">
                <input required name="expiry" value={formData.expiry} onChange={handleInputChange} placeholder="MM / YY" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
                <input required name="cvv" value={formData.cvv} onChange={handleInputChange} placeholder="CVV" className="p-3 border border-earth-stone rounded-lg w-full bg-white" />
              </div>
              <div className="flex gap-4 mt-6">
                 <button type="button" onClick={() => setStep('shipping')} className="flex-1 py-3 text-earth-brown font-bold hover:underline">Back</button>
                 <button type="submit" disabled={loading} className="flex-1 bg-plant-primary text-white font-bold py-3 rounded-lg hover:bg-plant-dark transition flex items-center justify-center gap-2">
                   {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : `Pay $${totalAmount}`}
                 </button>
              </div>
            </form>
          )}
        </div>

        {/* Mini Cart Summary */}
        <div className="bg-earth-clay p-8 rounded-2xl h-fit border border-earth-stone/30">
          <h2 className="font-bold text-xl mb-6 text-earth-brown">Order Review</h2>
          <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <img src={item.images[0]} alt="" className="w-12 h-12 rounded bg-white object-cover" />
                  <div>
                    <div className="font-medium text-sm text-earth-brown">{item.name}</div>
                    <div className="text-xs text-earth-brown/60">Qty: {item.quantity}</div>
                  </div>
                </div>
                <div className="font-medium text-sm text-earth-brown">${(item.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>
          <div className="border-t border-earth-stone pt-4 space-y-2 text-earth-brown/80">
            <div className="flex justify-between text-sm"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm"><span>Shipping</span><span>{cartTotal > 100 ? 'Free' : '$15.00'}</span></div>
            <div className="flex justify-between text-sm"><span>Tax</span><span>${(cartTotal * 0.08).toFixed(2)}</span></div>
            <div className="flex justify-between font-bold text-lg pt-2 text-earth-brown"><span>Total</span><span>${totalAmount}</span></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;