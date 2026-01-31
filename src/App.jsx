import React, { useState, useEffect } from 'react';
import { Users, Plus, Receipt, DollarSign, Download, Share2, Trash2 } from 'lucide-react';
import AddPersonModal from './components/AddPersonModal';
import AddExpenseModal from './components/AddExpenseModal';
import SettlementSummary from './components/SettlementSummary';
import { calculateBalances, calculateSettlements, formatCurrency, currencies } from './utils/calculations';
import { saveToStorage, loadFromStorage, clearStorage } from './utils/storage';
import { downloadPDF, sharePDF } from './utils/pdfExport';

function App() {
  const [people, setPeople] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [currentGroup, setCurrentGroup] = useState(null);
  const [defaultCurrency, setDefaultCurrency] = useState('USD');
  const [showAddPersonModal, setShowAddPersonModal] = useState(false);
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
  const [settledTransactions, setSettledTransactions] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = loadFromStorage();
    if (savedData) {
      setPeople(savedData.people || []);
      setExpenses(savedData.expenses || []);
      setCurrentGroup(savedData.currentGroup || null);
      setDefaultCurrency(savedData.defaultCurrency || 'USD');
      setSettledTransactions(savedData.settledTransactions || []);
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (people.length > 0 || expenses.length > 0) {
      saveToStorage({
        people,
        expenses,
        currentGroup,
        defaultCurrency,
        settledTransactions,
      });
    }
  }, [people, expenses, currentGroup, defaultCurrency, settledTransactions]);

  const handleAddPerson = (name) => {
    const newPerson = {
      id: Date.now().toString(),
      name,
    };
    setPeople([...people, newPerson]);
  };

  const handleRemovePerson = (personId) => {
    if (window.confirm('Are you sure you want to remove this person? This will also remove all their expenses.')) {
      setPeople(people.filter(p => p.id !== personId));
      setExpenses(expenses.filter(e => e.paidBy !== personId && !e.splits.some(s => s.personId === personId)));
    }
  };

  const handleAddExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const handleRemoveExpense = (expenseId) => {
    if (window.confirm('Are you sure you want to remove this expense?')) {
      setExpenses(expenses.filter(e => e.id !== expenseId));
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      setPeople([]);
      setExpenses([]);
      setCurrentGroup(null);
      setSettledTransactions([]);
      clearStorage();
    }
  };

  const handleSettleTransaction = (from, to, amount) => {
    const settlement = {
      id: Date.now().toString(),
      from,
      to,
      amount,
      date: new Date().toISOString(),
    };
    setSettledTransactions([...settledTransactions, settlement]);
  };

  const handleUndoSettlement = (settlementId) => {
    if (window.confirm('Undo this settlement?')) {
      setSettledTransactions(settledTransactions.filter(s => s.id !== settlementId));
    }
  };

  const handleDownloadPDF = () => {
    downloadPDF(currentGroup, expenses, settlements, people, defaultCurrency, settledTransactions);
  };

  const handleSharePDF = async () => {
    const result = await sharePDF(currentGroup, expenses, settlements, people, defaultCurrency, settledTransactions);
    if (result.success && result.method === 'download') {
      alert('PDF downloaded successfully! Sharing is not supported on this device.');
    }
  };

  // Calculate balances and settlements
  const balances = calculateBalances(expenses, people);
  
  // Adjust balances based on settled transactions
  const adjustedBalances = { ...balances };
  settledTransactions.forEach(settlement => {
    adjustedBalances[settlement.from] = (adjustedBalances[settlement.from] || 0) + settlement.amount;
    adjustedBalances[settlement.to] = (adjustedBalances[settlement.to] || 0) - settlement.amount;
  });
  
  const settlements = calculateSettlements(adjustedBalances, people);

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Receipt className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Expense Splitter</h1>
                <p className="text-sm text-gray-600">Split bills fairly with friends</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={defaultCurrency}
                onChange={(e) => setDefaultCurrency(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {currencies.map(curr => (
                  <option key={curr.code} value={curr.code}>
                    {curr.symbol} {curr.code}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {people.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-blue-600" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Get Started</h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Add people to your group to start splitting expenses
            </p>
            <button
              onClick={() => setShowAddPersonModal(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
            >
              <Plus size={20} />
              Add First Person
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - People & Actions */}
            <div className="lg:col-span-1 space-y-6">
              {/* People List */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Users size={20} />
                    People ({people.length})
                  </h2>
                  <button
                    onClick={() => setShowAddPersonModal(true)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>

                <div className="space-y-2">
                  {people.map(person => {
                    const balance = adjustedBalances[person.id] || 0;
                    return (
                      <div
                        key={person.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-semibold">
                              {person.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{person.name}</p>
                            <p className={`text-sm ${balance > 0.01 ? 'text-green-600' : balance < -0.01 ? 'text-red-600' : 'text-gray-500'}`}>
                              {balance > 0.01 ? 'Gets back' : balance < -0.01 ? 'Owes' : 'Settled'}{' '}
                              {formatCurrency(Math.abs(balance), defaultCurrency)}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemovePerson(person.id)}
                          className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Summary Stats */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <DollarSign size={20} />
                  Summary
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Expenses</span>
                    <span className="font-bold text-gray-900">
                      {formatCurrency(totalExpenses, defaultCurrency)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Number of Expenses</span>
                    <span className="font-bold text-gray-900">{expenses.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Settlements Needed</span>
                    <span className="font-bold text-gray-900">{settlements.length}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <button
                  onClick={handleDownloadPDF}
                  disabled={expenses.length === 0}
                  className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                >
                  <Download size={20} />
                  Download PDF
                </button>
                <button
                  onClick={handleSharePDF}
                  disabled={expenses.length === 0}
                  className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                >
                  <Share2 size={20} />
                  Share PDF
                </button>
                <button
                  onClick={handleClearAll}
                  className="w-full px-4 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 size={20} />
                  Clear All Data
                </button>
              </div>
            </div>

            {/* Right Column - Expenses & Settlements */}
            <div className="lg:col-span-2 space-y-6">
              {/* Expenses */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Receipt size={20} />
                    Expenses
                  </h2>
                  <button
                    onClick={() => setShowAddExpenseModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    <Plus size={20} />
                    Add Expense
                  </button>
                </div>

                {expenses.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Receipt className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No expenses yet. Add one to get started!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {expenses.map(expense => {
                      const payer = people.find(p => p.id === expense.paidBy);
                      const expenseCurrency = expense.currency || defaultCurrency;
                      return (
                        <div
                          key={expense.id}
                          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900 mb-1">
                                {expense.description}
                              </h3>
                              <p className="text-sm text-gray-600 mb-2">
                                Paid by <span className="font-medium">{payer?.name}</span> •{' '}
                                Split: {expense.splitType}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {expense.splits.map((split, idx) => {
                                  const participant = people.find(p => p.id === split.personId);
                                  return (
                                    <span
                                      key={idx}
                                      className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                                    >
                                      {participant?.name}: {formatCurrency(split.amount, expenseCurrency)}
                                    </span>
                                  );
                                })}
                              </div>
                            </div>
                            <div className="flex items-center gap-3 ml-4">
                              <div className="text-right">
                                <p className="text-lg font-bold text-gray-900">
                                  {formatCurrency(expense.amount, expenseCurrency)}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {new Date(expense.date).toLocaleDateString()}
                                </p>
                              </div>
                              <button
                                onClick={() => handleRemoveExpense(expense.id)}
                                className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Settlements */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">
                  Settlement Summary
                </h2>
                <SettlementSummary
                  settlements={settlements}
                  people={people}
                  currency={defaultCurrency}
                  onSettle={handleSettleTransaction}
                  settledTransactions={settledTransactions}
                  onUndoSettlement={handleUndoSettlement}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <AddPersonModal
        isOpen={showAddPersonModal}
        onClose={() => setShowAddPersonModal(false)}
        onAdd={handleAddPerson}
      />

      <AddExpenseModal
        isOpen={showAddExpenseModal}
        onClose={() => setShowAddExpenseModal(false)}
        onAdd={handleAddExpense}
        people={people}
        defaultCurrency={defaultCurrency}
      />
    </div>
  );
}

export default App;