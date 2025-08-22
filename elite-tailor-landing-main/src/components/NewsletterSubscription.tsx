import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { db } from '../config/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { toast } from 'react-hot-toast';

interface NewsletterSubscriptionProps {
  className?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  centered?: boolean;
}

const NewsletterSubscription = ({
  className = '',
  title = 'Be Part of Our Family',
  description = 'Join our database to find out about all our services, promotional packages and all our events.',
  buttonText = 'Join',
  centered = true,
}: NewsletterSubscriptionProps) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Add to the subscribers collection in Firestore
      const subscribersRef = collection(db, 'subscribers');
      await addDoc(subscribersRef, {
        email,
        timestamp: new Date(),
        status: 'active'
      });
      
      // Show success message
      toast.success('Thank you for subscribing!');
      
      // Clear the email field
      setEmail('');
    } catch (error) {
      console.error('Error adding subscriber:', error);
      toast.error('Failed to subscribe. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`${className} ${centered ? 'text-center' : ''}`}>
      {title && <h2 className="text-4xl md:text-5xl font-serif mb-6">{title}</h2>}
      {description && (
        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
          {description}
        </p>
      )}
      
      <form onSubmit={handleSubscribe} className="max-w-3xl mx-auto flex flex-col md:flex-row gap-4">
        <Input 
          type="email" 
          placeholder="E-mail" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-elite-dark"
          required
        />
        <Button 
          type="submit"
          disabled={isSubmitting}
          className="bg-black text-white hover:bg-black/90 px-10 py-6 h-auto"
        >
          {isSubmitting ? 'Processing...' : buttonText}
        </Button>
      </form>
    </div>
  );
};

export default NewsletterSubscription; 