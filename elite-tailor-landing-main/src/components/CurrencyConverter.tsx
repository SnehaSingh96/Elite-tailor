
import { useState } from 'react';
import { Coins, IndianRupee } from 'lucide-react';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

type Currency = {
  code: string;
  symbol: string;
  name: string;
  icon?: JSX.Element;
};

const currencies: Currency[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', icon: <IndianRupee size={14} /> }
];

const CurrencyConverter = () => {
  const [currentCurrency, setCurrentCurrency] = useState<Currency>(currencies[0]);

  const handleCurrencyChange = (currency: Currency) => {
    setCurrentCurrency(currency);
    // In a real app, this would convert prices throughout the app
    console.log(`Currency changed to ${currency.name}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center space-x-1 text-elite-dark hover:text-elite-accent transition-colors">
        <Coins size={16} />
        <span className="hidden md:inline">{currentCurrency.symbol}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {currencies.map((currency) => (
          <DropdownMenuItem
            key={currency.code}
            onClick={() => handleCurrencyChange(currency)}
            className="cursor-pointer flex items-center space-x-2"
          >
            {currency.icon ? currency.icon : <span>{currency.symbol}</span>}
            <span>{currency.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default CurrencyConverter;
