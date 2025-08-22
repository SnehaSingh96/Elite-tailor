import { useState } from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { useNavigate } from 'react-router-dom';

// Gallery images - in a real app these would come from a CMS or API
const galleryItems = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=774&auto=format&fit=crop",
    title: "Business Collection",
    category: "Suits"
  },
  {
    id: 2,
    image: "/imgsrc/weddingphoto.jpg",
    title: "Wedding Attire",
    category: "Indian Traditional"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1594938291221-94f18cbb5660?q=80&w=2080&auto=format&fit=crop",
    title: "Evening Collection",
    category: "Formal Wear"
  },
  {
    id: 4,
    image: "https://i.pinimg.com/originals/df/a1/de/dfa1de6a46586afaa0439707f78c80ec.jpg",
    title: "Premium Fabrics",
    category: "Materials"
  }
];

const GalleryItem = ({ 
  image, 
  title, 
  category
}: { 
  image: string; 
  title: string; 
  category: string;
}) => {
  return (
    <div className="group relative overflow-hidden">
      <div className="aspect-square w-full overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-all duration-700 ease-in-out filter grayscale group-hover:grayscale-0 transform group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
        <h3 className="text-white text-xl font-serif mb-2">{title}</h3>
        <p className="text-white/80 text-sm">{category}</p>
      </div>
    </div>
  );
};

const Gallery = () => {
  const navigate = useNavigate();
  
  return (
    <section id="gallery" className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif mb-4">Our Collections</h2>
          <p className="text-elite-gray max-w-2xl mx-auto">
            Discover our curated collection of premium suits and traditional wear, 
            crafted with the finest materials and attention to detail.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item) => (
            <GalleryItem 
              key={item.id}
              image={item.image}
              title={item.title}
              category={item.category}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => navigate('/all-collections')}
            className="bg-elite-accent text-white px-8 py-3 rounded-md hover:bg-elite-accent/90 transition-colors"
          >
            Explore More Collections
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
