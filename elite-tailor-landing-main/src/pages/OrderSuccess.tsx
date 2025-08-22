import { CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-elite-muted">
      <Navbar />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-serif mb-4">Order Placed Successfully!</h1>
          <p className="text-elite-gray mb-8">
            Thank you for your order. We'll send you a confirmation email with your order details shortly.
          </p>
          <div className="space-x-4">
            <button
              onClick={() => navigate('/all-collections')}
              className="bg-elite-accent text-white px-6 py-3 rounded-md hover:bg-elite-accent/90 transition-colors"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-white text-elite-accent border border-elite-accent px-6 py-3 rounded-md hover:bg-elite-accent/10 transition-colors"
            >
              View Orders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess; 