import React from 'react';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { ExpenseChart } from './components/ExpenseChart';
import { useTransactions } from './hooks/useTransactions';
import { Loader2 } from 'lucide-react';

function App() {
  const {
    transactions,
    isLoading,
    addTransaction,
    deleteTransaction,
    financialSummary,
  } = useTransactions();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Cargando tu información financiera...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header balance={financialSummary.balance} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Summary Cards */}
          <SummaryCards summary={financialSummary} />
          
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Transaction List - Takes 2 columns on large screens */}
            <div className="lg:col-span-2">
              <TransactionList 
                transactions={transactions}
                onDeleteTransaction={deleteTransaction}
              />
            </div>
            
            {/* Expense Chart - Takes 1 column on large screens */}
            <div className="lg:col-span-1">
              <ExpenseChart transactions={transactions} />
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button for Adding Transactions */}
      <TransactionForm onAddTransaction={addTransaction} />
    </div>
  );
}

export default App;