import React, { createContext, useContext, useState } from 'react';

type CurrencyType = 'EUR' | 'USD' | 'GBP' | 'INR';

interface CurrencyContextType {
  selectedCurrency: CurrencyType;
  setSelectedCurrency: (currency: CurrencyType) => void;
  convertPrice: (priceInINR: string) => string;
}

const currencyRates = {
  INR: 1,
  EUR: 0.011, // 1 INR = 0.011 EUR
  USD: 0.012, // 1 INR = 0.012 USD
  GBP: 0.0095, // 1 INR = 0.0095 GBP
};

const currencySymbols = {
  INR: '₹',
  EUR: '€',
  USD: '$',
  GBP: '£',
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyType>('INR');

  const convertPrice = (priceInINR: string): string => {
    // Remove currency symbol and commas, then convert to number
    const numericPrice = Number(priceInINR.replace(/[₹,]/g, ''));
    
    if (isNaN(numericPrice)) return priceInINR;

    const convertedPrice = numericPrice * currencyRates[selectedCurrency];
    
    // Format the price according to the currency
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: selectedCurrency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

    return formatter.format(convertedPrice);
  };

  return (
    <CurrencyContext.Provider value={{ selectedCurrency, setSelectedCurrency, convertPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}; 