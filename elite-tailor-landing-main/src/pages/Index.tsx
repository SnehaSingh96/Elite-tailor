import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingBag } from 'lucide-react';

interface UserData {
  email: string;
  isLoggedIn: boolean;
  orders: number;
}

const Index = () => {
  const [userData, setUserData] = useState<UserData | null>(null);

  // Check if user is logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('eliteTailorUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser) as UserData;
        setUserData(parsedUser);
      } catch (error) {
        console.error('Failed to parse user data:', error);
      }
    }
  }, []);

  // Smooth scroll for anchor links
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const href = this.getAttribute('href');
        if (!href) return;
        
        const targetElement = document.querySelector(href);
        if (!targetElement) return;
        
        window.scrollTo({
          top: targetElement.getBoundingClientRect().top + window.scrollY - 100, // 100px offset for navbar
          behavior: 'smooth'
        });
      });
    });
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />

        {/* Order summary for logged-in users */}
        {userData && (
          <section className="py-10 bg-white">
            <div className="container-fluid">
              <div className="bg-gray-50 rounded-lg p-6 mb-10">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-xl font-medium">Welcome back, {userData.email.split('@')[0]}</h3>
                    <p className="text-elite-gray">Here's a summary of your orders</p>
                  </div>
                  <div className="flex gap-4">
                    <Card className="bg-white shadow-sm">
                      <CardContent className="flex items-center gap-3 p-4">
                        <ShoppingBag className="h-5 w-5 text-elite-accent" />
                        <div>
                          <p className="text-sm text-elite-gray">Total Orders</p>
                          <p className="text-xl font-bold">{userData.orders}</p>
                        </div>
                      </CardContent>
                    </Card>
                    <Link to="/dashboard" className="elite-button flex items-center">
                      View Dashboard
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
