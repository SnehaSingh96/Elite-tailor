import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import emailjs from '@emailjs/browser';
import { useAuth } from '../contexts/AuthContext';

interface MeasurementFormData {
  waistSize: string;
  shoulderWidth: string;
  sleeveLength: string;
  chestSize: string;
  hipSize: string;
  neckSize: string;
  inseamLength: string;
  material: string;
  color: string;
  fitType: string;
  additionalRequests: string;
  hasPurchased: boolean;
  orderCode: string;
}

const MeasurementForm = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<MeasurementFormData>({
    waistSize: '',
    shoulderWidth: '',
    sleeveLength: '',
    chestSize: '',
    hipSize: '',
    neckSize: '',
    inseamLength: '',
    material: '',
    color: '#000000',
    fitType: '',
    additionalRequests: '',
    hasPurchased: false,
    orderCode: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setIsSubmitting(true);

    const templateParams = {
      ...formData,
      userEmail: currentUser?.email || 'Not Logged In',
      reply_to: currentUser?.email,
    };

    const SERVICE_ID = "service_gnf8cax";
    const TEMPLATE_ID = "template_nqp26g9";
    const PUBLIC_KEY = "dhSiJDSj4pEm-WaEV";

    try {
      const measurements = {
        waist: formData.waistSize,
        shoulder: formData.shoulderWidth,
        sleeveLength: formData.sleeveLength,
        chest: formData.chestSize,
        hips: formData.hipSize,
        neck: formData.neckSize,
        inseam: formData.inseamLength,
      };
      localStorage.setItem('eliteTailorMeasurements', JSON.stringify(measurements));

      const preferences = {
        material: formData.material,
        color: formData.color,
        fitType: formData.fitType,
        additionalRequests: formData.additionalRequests,
      };
      localStorage.setItem('eliteTailorPreferences', JSON.stringify(preferences));

      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      
      toast.success('Your details have been sent successfully!');
      navigate('/dashboard?tab=measurements');
    } catch (error) {
      console.error('Failed to send email:', error);
      toast.error('Failed to send details. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <div className="min-h-screen bg-elite-muted py-12">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-elite-accent hover:text-elite-accent/80 transition-colors mb-6"
        >
          <ArrowLeft size={20} />
        </button>
        
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-serif text-center mb-8">Your Perfect Fit Awaits</h2>
          
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-serif">Body Measurements (in inches)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Waist Size</label>
                  <input
                    type="number"
                    name="waistSize"
                    value={formData.waistSize}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Shoulder Width</label>
                  <input
                    type="number"
                    name="shoulderWidth"
                    value={formData.shoulderWidth}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Sleeve Length</label>
                  <input
                    type="number"
                    name="sleeveLength"
                    value={formData.sleeveLength}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Chest/Bust Size</label>
                  <input
                    type="number"
                    name="chestSize"
                    value={formData.chestSize}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Hip Size</label>
                  <input
                    type="number"
                    name="hipSize"
                    value={formData.hipSize}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Neck Size</label>
                  <input
                    type="number"
                    name="neckSize"
                    value={formData.neckSize}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Inseam Length</label>
                  <input
                    type="number"
                    name="inseamLength"
                    value={formData.inseamLength}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-serif">Fabric & Customization Preferences</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Preferred Cloth Material</label>
                  <select
                    name="material"
                    value={formData.material}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                    required
                  >
                    <option value="">Select Material</option>
                    <option value="cotton">Cotton</option>
                    <option value="linen">Linen</option>
                    <option value="silk">Silk</option>
                    <option value="polyester">Polyester</option>
                    <option value="wool">Wool</option>
                    <option value="others">Others</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Color Preference</label>
                  <input
                    type="color"
                    name="color"
                    value={formData.color}
                    onChange={handleChange}
                    className="mt-1 block w-full h-10 rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Fit Type</label>
                  <select
                    name="fitType"
                    value={formData.fitType}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                    required
                  >
                    <option value="">Select Fit Type</option>
                    <option value="slim">Slim Fit</option>
                    <option value="regular">Regular Fit</option>
                    <option value="loose">Loose Fit</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-serif">Additional Information</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700">Additional Requests</label>
                <textarea
                  name="additionalRequests"
                  rows={4}
                  value={formData.additionalRequests}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="hasPurchased"
                  name="hasPurchased"
                  checked={formData.hasPurchased}
                  onChange={handleChange}
                  className="h-4 w-4 text-elite-accent border-gray-300 rounded focus:ring-elite-accent"
                />
                <label htmlFor="hasPurchased" className="ml-2 block text-sm text-gray-900">
                  I have purchased cloth material from Elite Tailor before.
                </label>
              </div>
              {formData.hasPurchased && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Enter your order code to avail a special discount on stitching:
                  </label>
                  <input
                    type="text"
                    name="orderCode"
                    value={formData.orderCode}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-elite-accent focus:ring-elite-accent"
                  />
                </div>
              )}
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-elite-accent text-white py-3 px-6 rounded-md hover:bg-elite-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Submit & Get Your Perfect Fit!'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MeasurementForm; 