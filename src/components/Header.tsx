import React from 'react';
import { Wallet, TrendingUp, Calendar } from 'lucide-react';

interface HeaderProps {
  balance: number;
}

export const Header: React.FC<HeaderProps> = ({ balance }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getCurrentDate = () => {
    return new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date());
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="bg-white bg-opacity-20 p-3 rounded-xl backdrop-blur-sm">
              <Wallet className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Finanzas Personales</h1>
              <p className="text-blue-100 opacity-90 flex items-center mt-1">
                <Calendar className="h-4 w-4 mr-2" />
                {getCurrentDate()}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-white bg-opacity-10 px-6 py-3 rounded-xl backdrop-blur-sm border border-white border-opacity-20">
              <div className="flex items-center space-x-2">
                <TrendingUp className={`h-5 w-5 ${balance >= 0 ? 'text-green-300' : 'text-red-300'}`} />
                <div>
                  <p className="text-sm text-blue-100 opacity-90">Balance Total</p>
                  <p className={`text-xl font-bold ${balance >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                    {formatCurrency(balance)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};