import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Target } from 'lucide-react';
import { FinancialSummary } from '../types';

interface SummaryCardsProps {
  summary: FinancialSummary;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ summary }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const cards = [
    {
      title: 'Ingresos del Mes',
      value: summary.monthlyIncome,
      icon: TrendingUp,
      color: 'text-green-600',
      bg: 'bg-green-50',
      iconBg: 'bg-green-100',
    },
    {
      title: 'Gastos del Mes',
      value: summary.monthlyExpenses,
      icon: TrendingDown,
      color: 'text-red-600',
      bg: 'bg-red-50',
      iconBg: 'bg-red-100',
    },
    {
      title: 'Balance Mensual',
      value: summary.monthlyBalance,
      icon: DollarSign,
      color: summary.monthlyBalance >= 0 ? 'text-blue-600' : 'text-red-600',
      bg: summary.monthlyBalance >= 0 ? 'bg-blue-50' : 'bg-red-50',
      iconBg: summary.monthlyBalance >= 0 ? 'bg-blue-100' : 'bg-red-100',
    },
    {
      title: 'Objetivo de Ahorro',
      value: Math.max(0, summary.monthlyIncome * 0.2),
      icon: Target,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      iconBg: 'bg-purple-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const achieved = card.title === 'Objetivo de Ahorro' ? 
          (summary.monthlyBalance / card.value) * 100 : 0;
        
        return (
          <div 
            key={index}
            className={`${card.bg} p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-2">
                  {card.title}
                </p>
                <p className={`text-2xl font-bold ${card.color}`}>
                  {formatCurrency(Math.abs(card.value))}
                </p>
                {card.title === 'Objetivo de Ahorro' && (
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Progreso</span>
                      <span>{Math.min(100, achieved).toFixed(0)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, achieved)}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
              <div className={`${card.iconBg} p-3 rounded-xl`}>
                <Icon className={`h-6 w-6 ${card.color}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};