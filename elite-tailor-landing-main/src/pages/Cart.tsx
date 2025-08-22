import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

const Cart = () => {
  const { items, removeItem, clearCart } = useCart();
  const { convertPrice } = useCurrency();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleCheckout = () => {
    if (!currentUser) {
      toast.error('Please login to proceed with checkout');
      navigate('/login', { state: { from: '/cart' } });
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-elite-muted">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <ShoppingBag size={64} className="mx-auto mb-4 text-elite-accent" />
            <h1 className="text-3xl font-serif mb-4">Your Cart is Empty</h1>
            <p className="text-elite-gray mb-8">Add some items to your cart to see them here.</p>
            <button
              onClick={() => navigate('/all-collections')}
              className="bg-elite-accent text-white px-6 py-3 rounded-md hover:bg-elite-accent/90 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-elite-muted">
      <Navbar />
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-3xl font-serif mb-8">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 py-4 border-b last:border-b-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-md"
                  />
                  <div className="flex-grow">
                    <h3 className="font-medium">{item.title}</h3>
                    <p className="text-elite-gray text-sm">{item.category}</p>
                    <p className="text-elite-accent font-medium mt-1">{convertPrice(item.price)}</p>
                    <p className="text-sm text-elite-gray mt-1">Material: {item.material}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-serif mb-4">Order Summary</h2>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-elite-gray">Subtotal</span>
                  <span className="font-medium">{convertPrice(items.reduce((acc, item) => acc + parseFloat(item.price.replace(/[^0-9.-]+/g, '')), 0).toString())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-elite-gray">Shipping</span>
                  <span className="font-medium">Free</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Total</span>
                    <span className="font-medium text-elite-accent">{convertPrice(items.reduce((acc, item) => acc + parseFloat(item.price.replace(/[^0-9.-]+/g, '')), 0).toString())}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full bg-elite-accent text-white py-3 rounded-md hover:bg-elite-accent/90 transition-colors"
              >
                {currentUser ? 'Proceed to Checkout' : 'Login to Checkout'}
              </button>
              <button
                onClick={clearCart}
                className="w-full mt-4 text-red-500 py-3 rounded-md hover:bg-red-50 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart; 