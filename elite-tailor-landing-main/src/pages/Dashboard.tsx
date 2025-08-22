import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Home, ArrowLeft } from 'lucide-react';

interface Measurements {
  neck: string;
  chest: string;
  waist: string;
  hips: string;
  shoulder: string;
  sleeveLength: string;
  inseam: string;
  outseam: string;
}

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const defaultTab = searchParams.get('tab') || 'measurements';
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [measurements, setMeasurements] = useState<Measurements | null>(null);

  useEffect(() => {
    // Load saved measurements from localStorage
    const savedMeasurements = localStorage.getItem('eliteTailorMeasurements');
    if (savedMeasurements) {
      try {
        const parsedMeasurements = JSON.parse(savedMeasurements);
        setMeasurements(parsedMeasurements);
      } catch (error) {
        console.error('Failed to parse measurements:', error);
      }
    }
  }, []);

  const handleSaveMeasurements = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const newMeasurements = {
      neck: formData.get('neck') as string,
      chest: formData.get('chest') as string,
      waist: formData.get('waist') as string,
      hips: formData.get('hips') as string,
      shoulder: formData.get('shoulder') as string,
      sleeveLength: formData.get('sleeveLength') as string,
      inseam: formData.get('inseam') as string,
      outseam: formData.get('outseam') as string,
    };
    localStorage.setItem('eliteTailorMeasurements', JSON.stringify(newMeasurements));
    setMeasurements(newMeasurements);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-16 bg-gray-50">
        <div className="container mx-auto px-4">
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
            <h1 className="text-3xl font-serif">My Dashboard</h1>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-sm text-gray-500 mb-1">Orders Overall</h3>
                <p className="text-2xl font-semibold">0</p>
                <p className="text-xs text-gray-400">Last active period</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-sm text-gray-500 mb-1">Ready for Pickup</h3>
                <p className="text-2xl font-semibold">0</p>
                <p className="text-xs text-gray-400">Orders ready for pickup</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-sm text-gray-500 mb-1">Measurements</h3>
                <p className="text-2xl font-semibold">0</p>
                <p className="text-xs text-gray-400">Saved measurements</p>
              </div>
            </div>

            <Tabs defaultValue={defaultTab} className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="measurements">Measurements</TabsTrigger>
                <TabsTrigger value="orders">Orders</TabsTrigger>
                <TabsTrigger value="profile">Profile</TabsTrigger>
              </TabsList>

              <TabsContent value="measurements">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-medium mb-4">Your Measurements</h2>
                  <p className="text-sm text-gray-500 mb-6">Add or update your measurements for a perfect fit</p>
                  
                  <form onSubmit={handleSaveMeasurements} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Neck (in.)</label>
                      <input
                        type="text"
                        name="neck"
                        defaultValue={measurements?.neck || ''}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="15"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Chest (in.)</label>
                      <input
                        type="text"
                        name="chest"
                        defaultValue={measurements?.chest || ''}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="40"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Waist (in.)</label>
                      <input
                        type="text"
                        name="waist"
                        defaultValue={measurements?.waist || ''}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="34"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Hips (in.)</label>
                      <input
                        type="text"
                        name="hips"
                        defaultValue={measurements?.hips || ''}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="38"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Shoulder Width (in.)</label>
                      <input
                        type="text"
                        name="shoulder"
                        defaultValue={measurements?.shoulder || ''}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="18"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Sleeve Length (in.)</label>
                      <input
                        type="text"
                        name="sleeveLength"
                        defaultValue={measurements?.sleeveLength || ''}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="25"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Inseam (in.)</label>
                      <input
                        type="text"
                        name="inseam"
                        defaultValue={measurements?.inseam || ''}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="32"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Outseam (in.)</label>
                      <input
                        type="text"
                        name="outseam"
                        defaultValue={measurements?.outseam || ''}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="42"
                      />
                    </div>
                    <div className="md:col-span-2 flex justify-end">
                      <button
                        type="submit"
                        className="bg-black text-white px-4 py-2 rounded-md hover:bg-black/90 transition-colors"
                      >
                        Save Measurements
                      </button>
                    </div>
                  </form>
                </div>
              </TabsContent>

              <TabsContent value="orders">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-medium mb-4">Your Orders</h2>
                  <p className="text-gray-500">No orders found.</p>
                </div>
              </TabsContent>

              <TabsContent value="profile">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-medium mb-4">Profile Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <p className="mt-1 text-gray-900">{currentUser?.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Account Created</label>
                      <p className="mt-1 text-gray-900">
                        {currentUser?.metadata.creationTime
                          ? new Date(currentUser.metadata.creationTime).toLocaleDateString()
                          : 'N/A'}
                      </p>
                    </div>
                    <div className="pt-4">
                      <button
                        onClick={handleLogout}
                        className="text-red-600 hover:text-red-700 transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
