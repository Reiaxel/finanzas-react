import { Category } from '../types';

export const categories: Category[] = [
  // Income categories
  { id: 'salary', name: 'Salario', icon: 'Briefcase', color: '#10B981', type: 'income' },
  { id: 'freelance', name: 'Freelance', icon: 'Laptop', color: '#06B6D4', type: 'income' },
  { id: 'investment', name: 'Inversiones', icon: 'TrendingUp', color: '#8B5CF6', type: 'income' },
  { id: 'other-income', name: 'Otros Ingresos', icon: 'PlusCircle', color: '#F59E0B', type: 'income' },
  
  // Expense categories
  { id: 'food', name: 'Alimentación', icon: 'UtensilsCrossed', color: '#EF4444', type: 'expense' },
  { id: 'transport', name: 'Transporte', icon: 'Car', color: '#F97316', type: 'expense' },
  { id: 'entertainment', name: 'Entretenimiento', icon: 'Film', color: '#EC4899', type: 'expense' },
  { id: 'shopping', name: 'Compras', icon: 'ShoppingBag', color: '#8B5CF6', type: 'expense' },
  { id: 'bills', name: 'Servicios', icon: 'Receipt', color: '#6B7280', type: 'expense' },
  { id: 'healthcare', name: 'Salud', icon: 'Heart', color: '#DC2626', type: 'expense' },
  { id: 'education', name: 'Educación', icon: 'GraduationCap', color: '#2563EB', type: 'expense' },
  { id: 'other-expense', name: 'Otros Gastos', icon: 'MinusCircle', color: '#64748B', type: 'expense' },
];

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find(cat => cat.id === id);
};

export const getIncomeCategories = (): Category[] => {
  return categories.filter(cat => cat.type === 'income');
};

export const getExpenseCategories = (): Category[] => {
  return categories.filter(cat => cat.type === 'expense');
};