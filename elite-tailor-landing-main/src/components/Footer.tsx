import { MapPin, Phone, Mail, Clock, Globe, Coins } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Slider } from './ui/slider';
import { useState } from 'react';
import { useCurrency } from '../context/CurrencyContext';
import NewsletterSubscription from './NewsletterSubscription';

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' }
];

const currencies = [
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' }
] as const;

const Footer = () => {
  const [selectedLanguageIndex, setSelectedLanguageIndex] = useState(0);
  const { selectedCurrency, setSelectedCurrency } = useCurrency();
  const selectedCurrencyIndex = currencies.findIndex(c => c.code === selectedCurrency);

  const handleLanguageChange = (values: number[]) => {
    setSelectedLanguageIndex(Math.round(values[0]));
  };

  const handleCurrencyChange = (values: number[]) => {
    const index = Math.round(values[0]);
    setSelectedCurrency(currencies[index].code);
  };

  return (
    <footer className="bg-white text-elite-dark">
      {/* Family Section */}
      <div className="container-fluid py-16">
        <NewsletterSubscription />
      </div>
      
      {/* Language and Currency Section */}
      <div className="bg-gray-100 py-10">
        <div className="container-fluid max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Currency Selector */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Coins size={18} />
                <h3 className="text-lg font-medium">Currency</h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-8">{currencies[selectedCurrencyIndex].symbol}</span>
                <Slider 
                  value={[selectedCurrencyIndex]} 
                  max={currencies.length - 1} 
                  step={1} 
                  className="flex-1" 
                  onValueChange={handleCurrencyChange}
                />
                <span className="w-20 text-right">{currencies[selectedCurrencyIndex].name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Footer */}
      <div className="border-t border-gray-200 py-8">
        <div className="container-fluid flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600">
            &copy; 2025 Elite Tailor. Designed & Developed by Softclique Technologies.
          </p>
          
          <div className="flex items-center">
            <p className="text-gray-600">Aminabad, Lucknow, Uttar Pradesh, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
