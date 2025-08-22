import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { toast } from 'react-hot-toast';

const ContactSection = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);

    const CONTACT_SERVICE_ID = "service_nisdkit";
    const CONTACT_TEMPLATE_ID = "template_xvpxvwe";
    const CONTACT_PUBLIC_KEY = "dhSiJDSj4pEm-WaEV";

    try {
      await emailjs.sendForm(
          CONTACT_SERVICE_ID, 
          CONTACT_TEMPLATE_ID, 
          formRef.current, 
          CONTACT_PUBLIC_KEY
      );
      
      toast.success("Appointment request sent successfully! We'll be in touch soon.");
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      
    } catch (error) {
      console.error('Failed to send appointment request:', error);
      toast.error('Failed to send request. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-elite-muted">
      <div className="container-fluid">
        <div className="text-center mb-16">
          <h2 className="section-heading">Book an Appointment</h2>
          <p className="section-subheading">Experience Elite Tailoring</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-serif mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-white p-3 mr-4 text-elite-accent">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Our Location</h4>
                  <p className="text-elite-gray">Aminabad</p>
                  <p className="text-elite-gray">Lucknow, Uttar Pradesh, India</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-white p-3 mr-4 text-elite-accent">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Phone</h4>
                  <p className="text-elite-gray">+91 96285 44440</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-white p-3 mr-4 text-elite-accent">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Email</h4>
                  <p className="text-elite-gray">help@elitetailor.in</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-white p-3 mr-4 text-elite-accent">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Hours</h4>
                  <p className="text-elite-gray">Monday - Friday: 9am - 6pm</p>
                  <p className="text-elite-gray">Saturday: 10am - 4pm</p>
                  <p className="text-elite-gray">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-serif mb-6">Request an Appointment</h3>
            
            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-elite-accent"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-elite-accent"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-elite-accent"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-1">Service</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-elite-accent"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="bespoke">Bespoke Tailoring</option>
                    <option value="made-to-measure">Made-to-Measure</option>
                    <option value="alterations">Alterations</option>
                    <option value="styling">Personal Styling</option>
                  </select>
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-elite-accent"
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="elite-button w-full flex items-center justify-center"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending Request...' : 'Book Appointment'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
