import { useState, useEffect, useMemo } from 'react';
import { Transaction, FinancialSummary } from '../types';

const STORAGE_KEY = 'finance-app-transactions';

// Sample data for demonstration
const sampleTransactions: Transaction[] = [
  {
    id: '1',
    type: 'income',
    amount: 3500,
    category: 'salary',
    description: 'Salario mensual',
    date: '2025-01-15',
    createdAt: '2025-01-15T10:00:00Z'
  },
  {
    id: '2',
    type: 'expense',
    amount: 120,
    category: 'food',
    description: 'Supermercado',
    date: '2025-01-14',
    createdAt: '2025-01-14T18:30:00Z'
  },
  {
    id: '3',
    type: 'expense',
    amount: 45,
    category: 'transport',
    description: 'Gasolina',
    date: '2025-01-13',
    createdAt: '2025-01-13T08:15:00Z'
  },
  {
    id: '4',
    type: 'income',
    amount: 800,
    category: 'freelance',
    description: 'Proyecto web',
    date: '2025-01-12',
    createdAt: '2025-01-12T16:45:00Z'
  },
  {
    id: '5',
    type: 'expense',
    amount: 25,
    category: 'entertainment',
    description: 'Netflix',
    date: '2025-01-10',
    createdAt: '2025-01-10T20:00:00Z'
  }
];

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTransactions = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setTransactions(JSON.parse(stored));
        } else {
          // Initialize with sample data
          setTransactions(sampleTransactions);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleTransactions));
        }
      } catch (error) {
        console.error('Error loading transactions:', error);
        setTransactions(sampleTransactions);
      } finally {
        setIsLoading(false);
      }
    };

    loadTransactions();
  }, []);

  const saveTransactions = (newTransactions: Transaction[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newTransactions));
      setTransactions(newTransactions);
    } catch (error) {
      console.error('Error saving transactions:', error);
    }
  };

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    const updatedTransactions = [newTransaction, ...transactions];
    saveTransactions(updatedTransactions);
  };

  const deleteTransaction = (id: string) => {
    const updatedTransactions = transactions.filter(t => t.id !== id);
    saveTransactions(updatedTransactions);
  };

  const financialSummary: FinancialSummary = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return transactionDate.getMonth() === currentMonth && 
             transactionDate.getFullYear() === currentYear;
    });

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const monthlyIncome = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const monthlyExpenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      monthlyIncome,
      monthlyExpenses,
      monthlyBalance: monthlyIncome - monthlyExpenses,
    };
  }, [transactions]);

  return {
    transactions,
    isLoading,
    addTransaction,
    deleteTransaction,
    financialSummary,
  };
};