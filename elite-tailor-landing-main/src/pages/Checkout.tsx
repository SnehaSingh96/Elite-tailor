import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import emailjs from '@emailjs/browser';
import { toast } from 'react-hot-toast';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface OrderItem {
  id: number | string;
  title: string;
  image: string;
  price: string;
  quantity: number;
  category?: string;
}

interface CartItem extends OrderItem {
  quantity: number;
}

const mapCartItemsToOrderItems = (cartItems: any[]): OrderItem[] => {
  return cartItems.map(item => ({
    ...item,
    quantity: typeof item.quantity === 'number' && item.quantity > 0 ? item.quantity : 1,
  }));
};

const Checkout = () => {
  const { items, clearCart } = useCart();
  const { selectedCurrency, convertPrice } = useCurrency();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    countryCode: '+91',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<string>('cod');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatOrderItemsForEmail = (orderItems: OrderItem[]) => {
    return orderItems.map(item => 
      `  - ${item.title} (Qty: ${item.quantity}) - ${item.price}`
    ).join('\n');
  };

  const calculateTotalPriceForEmail = (orderItems: OrderItem[]) => {
    const total = orderItems.reduce((sum, item) => {
      const priceValue = parseFloat(item.price.replace(/[^\d.-]/g, ''));
      return sum + (isNaN(priceValue) ? 0 : priceValue * item.quantity);
    }, 0);
    return convertPrice(total.toString());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }
    if (!paymentMethod) {
        toast.error("Please select a payment method.");
        return;
    }
    setIsSubmitting(true);

    const ORDER_SERVICE_ID = "service_4zjls6e";
    const ORDER_PUBLIC_KEY = "oNc2iIpywuiaj7Yv4";
    const OWNER_TEMPLATE_ID = "template_yb3doze";
    const CUSTOMER_TEMPLATE_ID = "template_ww8zrl7";

    const orderItemsForProcessing = mapCartItemsToOrderItems(items);

    const orderItemsText = formatOrderItemsForEmail(orderItemsForProcessing);
    const totalPriceText = calculateTotalPriceForEmail(orderItemsForProcessing);
    const orderId = `ET-${Date.now()}`;

    const commonTemplateParams = {
      order_id: orderId,
      ...formData,
      order_items: orderItemsText,
      total_price: totalPriceText,
      customer_email: formData.email,
      payment_method: paymentMethod === 'cod' ? 'Pay via WhatsApp' : paymentMethod,
      whatsapp_link: 'https://wa.me/919628544440',
      whatsapp_number: '+91 96285 44440'
    };

    try {
      const ownerParams = {
        ...commonTemplateParams,
      };
      await emailjs.send(ORDER_SERVICE_ID, OWNER_TEMPLATE_ID, ownerParams, ORDER_PUBLIC_KEY);
      console.log('Owner notification email sent.');

      const customerParams = {
        ...commonTemplateParams,
        reply_to: "support@elitetailor.com",
      };
      await emailjs.send(ORDER_SERVICE_ID, CUSTOMER_TEMPLATE_ID, customerParams, ORDER_PUBLIC_KEY);
      console.log('Customer confirmation email sent.');
      
      toast.success('Order placed successfully! Please check your email for order details and WhatsApp payment instructions.');
      console.log('Order submitted:', { orderId, items, shippingDetails: formData, paymentMethod });
      clearCart();
      navigate('/order-success', { state: { orderId: orderId } });

    } catch (error) {
      console.error('Failed to send order emails:', error);
      toast.error('Failed to process order email notifications. Please contact support if you do not receive confirmation.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/cart');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-elite-muted">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate('/')}
              className="p-2 hover:bg-white rounded-full transition-colors"
              aria-label="Go to home page"
            >
              <Home className="w-6 h-6 text-elite-accent" />
            </button>
            <button
              onClick={handleBack}
              className="p-2 hover:bg-white rounded-full transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-6 h-6 text-elite-accent" />
            </button>
            <h1 className="text-3xl font-serif">Checkout</h1>
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-serif mb-4">Your Cart is Empty</h1>
            <p className="text-elite-gray mb-8">Please add items to your cart before proceeding to checkout.</p>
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
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-white rounded-full transition-colors"
            aria-label="Go to home page"
          >
            <Home className="w-6 h-6 text-elite-accent" />
          </button>
          <button
            onClick={handleBack}
            className="p-2 hover:bg-white rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-6 h-6 text-elite-accent" />
          </button>
          <h1 className="text-3xl font-serif">Checkout</h1>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-xl font-serif mb-4">Shipping Information</h2>
              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-elite-gray mb-1">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-elite-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-elite-gray mb-1">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-elite-accent"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-elite-gray mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-elite-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-elite-gray mb-1">WhatsApp Number</label>
                  <div className="flex gap-2">
                    <select
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleInputChange}
                      className="px-2 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-elite-accent bg-white"
                      required
                      style={{ maxWidth: 100 }}
                    >
                      <option value="+91">+91 (India)</option>
                      <option value="+1">+1 (USA)</option>
                      <option value="+44">+44 (UK)</option>
                      <option value="+61">+61 (Australia)</option>
                      <option value="+971">+971 (UAE)</option>
                      <option value="+81">+81 (Japan)</option>
                      <option value="+49">+49 (Germany)</option>
                      <option value="+33">+33 (France)</option>
                      <option value="+39">+39 (Italy)</option>
                      <option value="+7">+7 (Russia)</option>
                      <option value="+86">+86 (China)</option>
                      <option value="+880">+880 (Bangladesh)</option>
                      <option value="+92">+92 (Pakistan)</option>
                      <option value="+234">+234 (Nigeria)</option>
                      <option value="+62">+62 (Indonesia)</option>
                      <option value="+63">+63 (Philippines)</option>
                      <option value="+966">+966 (Saudi Arabia)</option>
                      <option value="+20">+20 (Egypt)</option>
                      <option value="+212">+212 (Morocco)</option>
                      <option value="+27">+27 (South Africa)</option>
                      {/* Add more as needed */}
                    </select>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your WhatsApp number"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-elite-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-elite-gray mb-1">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-elite-accent"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-elite-gray mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-elite-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-elite-gray mb-1">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-elite-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-elite-gray mb-1">ZIP Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-elite-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-elite-gray mb-1">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-elite-accent"
                  />
                </div>

                <div className="pt-4 border-t mt-4">
                    <h3 className="text-lg font-medium text-elite-gray mb-3">Payment Method</h3>
                    <RadioGroup 
                      defaultValue="cod" 
                      value={paymentMethod} 
                      onValueChange={setPaymentMethod}
                      className="space-y-2"
                     >
                      <div className="flex items-center space-x-2 p-3 border rounded-md">
                         <RadioGroupItem value="cod" id="cod" />
                         <Label htmlFor="cod" className="cursor-pointer">Pay via WhatsApp</Label>
                      </div>
                    </RadioGroup>
                </div>

                {paymentMethod === 'cod' && (
                  (() => {
                    const whatsappMessage =
                      `*New Order Request*\n\n` +
                      `*Customer Details*\n` +
                      `${formData.firstName} ${formData.lastName}\n` +
                      `${formData.email}\n` +
                      `${formData.countryCode} ${formData.phone}\n\n` +
                      `*Shipping Address*\n` +
                      `${formData.address}\n` +
                      `${formData.city}, ${formData.state} ${formData.zipCode}\n` +
                      `${formData.country}\n\n` +
                      `*Order Summary*\n` +
                      items.map(item => `• ${item.title} - ${convertPrice(item.price)}`).join('\n') +
                      `\n\n*Total Amount: ${calculateTotalPriceForEmail(mapCartItemsToOrderItems(items))}*`;
                    const whatsappUrl = `https://wa.me/919628544440?text=${encodeURIComponent(whatsappMessage)}`;
                    return (
                      <div className="mt-4 p-4 border rounded-md bg-gray-50">
                        <h4 className="text-md font-medium mb-2">Scan QR Code to Pay</h4>
                        <p className="text-sm text-gray-600 mb-4">Scan this QR code with your WhatsApp to connect with us and complete your payment.</p>
                        <div className="flex justify-center">
                          <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(whatsappUrl)}`}
                            alt="WhatsApp QR Code" 
                            className="w-48 h-48"
                          />
                        </div>
                        <p className="text-sm text-gray-600 mt-4 text-center">
                          Or click here to chat: <a 
                            href={whatsappUrl}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-elite-accent hover:underline"
                          >
                            Chat on WhatsApp
                          </a>
                        </p>
                      </div>
                    );
                  })()
                )}
              </form>
            </div>

            {/* Note above Place Order button */}
            <div className="mb-4 p-3 bg-yellow-100 border-l-4 border-yellow-400 text-yellow-800 rounded">
              <strong>Note:</strong> Click <b>Place Order</b> only after you have completed your payment through WhatsApp.
            </div>
            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitting} 
              className="w-full bg-elite-accent text-white py-3 rounded-md hover:bg-elite-accent/90 transition-colors disabled:opacity-70 mt-6"
            >
              {isSubmitting ? 'Processing Order...' : 'Place Order'}
            </button>
          </div>

          <div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-serif mb-4">Order Summary</h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 py-4 border-b last:border-b-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <div className="flex-grow">
                      <h3 className="font-medium">{item.title}</h3>
                      {item.category && <p className="text-elite-gray text-sm">{item.category}</p>}
                      <p className="text-elite-accent font-medium mt-1">{convertPrice(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-2">
                <div className="flex justify-between">
                  <span className="text-elite-gray">Subtotal</span>
                  <span className="font-medium">{calculateTotalPriceForEmail(mapCartItemsToOrderItems(items))}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-elite-gray">Shipping</span>
                  <span className="font-medium">Free</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Total</span>
                    <span className="font-medium text-elite-accent">{calculateTotalPriceForEmail(mapCartItemsToOrderItems(items))}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout; 