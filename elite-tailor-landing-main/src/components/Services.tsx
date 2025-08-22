
import { Scissors, Shirt, Award, Calendar } from 'lucide-react';

const ServiceCard = ({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) => {
  return (
    <div className="elite-card bg-white">
      <div className="mb-6 text-elite-accent">{icon}</div>
      <h3 className="text-xl font-serif mb-3">{title}</h3>
      <p className="text-elite-gray">{description}</p>
    </div>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-20 bg-elite-muted">
      <div className="container-fluid">
        <div className="text-center mb-16">
          <h2 className="section-heading">Our Services</h2>
          <p className="section-subheading">Timeless Craftsmanship</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <ServiceCard 
            icon={<Scissors className="w-10 h-10" />}
            title="Bespoke Tailoring"
            description="Each garment is individually crafted with multiple fittings to ensure the perfect fit."
          />
          
          <ServiceCard 
            icon={<Shirt className="w-10 h-10" />}
            title="Made-to-Measure"
            description="Choose from our vast fabric collection and customize every detail of your garment."
          />
          
          <ServiceCard 
            icon={<Award className="w-10 h-10" />}
            title="Alterations"
            description="Expert alterations to ensure your existing garments fit perfectly and look their best."
          />
          
          <ServiceCard 
            icon={<Calendar className="w-10 h-10" />}
            title="Personal Styling"
            description="Get personalized advice from our expert stylists to enhance your wardrobe."
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
