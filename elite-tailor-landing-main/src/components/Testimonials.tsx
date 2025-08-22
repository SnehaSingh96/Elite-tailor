import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    content: "The best tailors in the world. I've been a client for over 10 years. The consistent quality and personal attention keeps me coming back.",
    author: "Abhishek Arora",
    position: "Businessman",
    avatar: "https://thumbs.dreamstime.com/b/young-indian-man-happy-outdoors-looking-camera-39595562.jpg"
  },
  {
    id: 2,
    content: "Amazing Tailors with humble nature",
    author: "Karan Juneja",
    position: "Student",
    avatar: "https://thumbs.dreamstime.com/b/young-indian-man-wearing-polo-standing-over-isolated-yellow-background-doing-happy-thumbs-up-gesture-hand-young-indian-man-228190549.jpg"
  },
  {
    id: 3,
    content: "Satisfaction Guaranteed",
    author: "Rajesh Kumar",
    position: "Attorney",
    avatar: "https://thumbs.dreamstime.com/b/photo-satisfied-candid-person-show-thumb-up-beaming-smile-look-camera-isolated-yellow-color-background-237015230.jpg"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToPrevious = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Auto advance testimonials
  useEffect(() => {
    const interval = setInterval(goToNext, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container-fluid">
        <div className="text-center mb-16">
          <h2 className="section-heading">Client Testimonials</h2>
          <p className="section-subheading">Satisfaction Guaranteed</p>
        </div>
        
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute top-1/2 -left-4 -translate-y-1/2 z-10">
            <button 
              onClick={goToPrevious}
              className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-elite-dark hover:bg-elite-dark hover:text-white transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
          
          <div className="relative overflow-hidden">
            <div 
              className={`flex transition-all duration-500 ease-in-out ${isAnimating ? 'opacity-50' : 'opacity-100'}`}
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-elite-muted p-8 text-center">
                    <div className="flex justify-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-elite-accent text-elite-accent" />
                      ))}
                    </div>
                    <p className="text-lg italic mb-6">"{testimonial.content}"</p>
                    <div className="flex items-center justify-center">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.author}
                        className="w-12 h-12 rounded-full object-cover mr-4"
                      />
                      <div className="text-left">
                        <h4 className="font-medium">{testimonial.author}</h4>
                        <p className="text-sm text-elite-gray">{testimonial.position}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="absolute top-1/2 -right-4 -translate-y-1/2 z-10">
            <button 
              onClick={goToNext}
              className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-elite-dark hover:bg-elite-dark hover:text-white transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAnimating(true);
                  setCurrentIndex(index);
                  setTimeout(() => setIsAnimating(false), 500);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'bg-elite-accent w-6' : 'bg-elite-gray'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
