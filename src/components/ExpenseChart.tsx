import React, { useMemo } from 'react';
import { PieChart } from 'lucide-react';
import { Transaction } from '../types';
import { getCategoryById } from '../data/categories';

interface ExpenseChartProps {
  transactions: Transaction[];
}

export const ExpenseChart: React.FC<ExpenseChartProps> = ({ transactions }) => {
  const expenseData = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyExpenses = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return t.type === 'expense' && 
             transactionDate.getMonth() === currentMonth && 
             transactionDate.getFullYear() === currentYear;
    });

    const categoryTotals = monthlyExpenses.reduce((acc, transaction) => {
      const category = getCategoryById(transaction.category);
      if (category) {
        acc[category.id] = {
          name: category.name,
          total: (acc[category.id]?.total || 0) + transaction.amount,
          color: category.color,
          count: (acc[category.id]?.count || 0) + 1,
        };
      }
      return acc;
    }, {} as Record<string, { name: string; total: number; color: string; count: number }>);

    const total = Object.values(categoryTotals).reduce((sum, cat) => sum + cat.total, 0);
    
    return Object.values(categoryTotals)
      .map(cat => ({
        ...cat,
        percentage: total > 0 ? (cat.total / total) * 100 : 0,
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 6); // Top 6 categories
  }, [transactions]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (expenseData.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="text-gray-400 mb-4">
          <PieChart className="h-12 w-12 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Sin gastos este mes</h3>
        <p className="text-gray-600">Los gastos aparecerán aquí cuando añadas transacciones.</p>
      </div>
    );
  }

  const totalExpenses = expenseData.reduce((sum, cat) => sum + cat.total, 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <PieChart className="h-6 w-6 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-900">Gastos por Categoría</h2>
      </div>

      <div className="space-y-4">
        {expenseData.map((category, index) => (
          <div key={category.name} className="relative">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{ backgroundColor: category.color }}
                ></div>
                <span className="text-sm font-medium text-gray-900">
                  {category.name}
                </span>
                <span className="text-xs text-gray-500">
                  ({category.count} transacción{category.count !== 1 ? 'es' : ''})
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">
                  {formatCurrency(category.total)}
                </p>
                <p className="text-xs text-gray-500">
                  {category.percentage.toFixed(1)}%
                </p>
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all duration-500 ease-out"
                style={{ 
                  width: `${category.percentage}%`,
                  backgroundColor: category.color,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">Total del Mes</span>
          <span className="text-lg font-bold text-gray-900">
            {formatCurrency(totalExpenses)}
          </span>
        </div>
      </div>
    </div>
  );
};