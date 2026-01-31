import React, { useState, useEffect } from 'react';
import { X, Plus } from 'lucide-react';
import { calculateSplitAmounts, currencies } from '../utils/calculations';

const AddExpenseModal = ({ isOpen, onClose, onAdd, people, defaultCurrency }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState(defaultCurrency || 'USD');
  const [paidBy, setPaidBy] = useState('');
  const [splitType, setSplitType] = useState('equal');
  const [selectedParticipants, setSelectedParticipants] = useState([]);
  const [customSplits, setCustomSplits] = useState({});

  useEffect(() => {
    if (people.length > 0 && !paidBy) {
      setPaidBy(people[0].id);
      setSelectedParticipants(people.map(p => p.id));
    }
  }, [people, paidBy]);

  const handleParticipantToggle = (personId) => {
    setSelectedParticipants(prev =>
      prev.includes(personId)
        ? prev.filter(id => id !== personId)
        : [...prev, personId]
    );
  };

  const handleCustomSplitChange = (personId, value) => {
    setCustomSplits(prev => ({
      ...prev,
      [personId]: parseFloat(value) || 0,
    }));
  };

  const getTotalCustomAmount = () => {
    return Object.values(customSplits).reduce((sum, val) => sum + val, 0);
  };

  const getTotalPercentage = () => {
    return Object.values(customSplits).reduce((sum, val) => sum + val, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim() || !amount || selectedParticipants.length === 0) {
      alert('Please fill in all required fields');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (splitType === 'percentage') {
      const total = getTotalPercentage();
      if (Math.abs(total - 100) > 0.01) {
        alert(`Percentages must add up to 100%. Current total: ${total.toFixed(2)}%`);
        return;
      }
    }

    if (splitType === 'custom') {
      const total = getTotalCustomAmount();
      if (Math.abs(total - numAmount) > 0.01) {
        alert(`Custom amounts must add up to ${numAmount}. Current total: ${total.toFixed(2)}`);
        return;
      }
    }

    const participants = people.filter(p => selectedParticipants.includes(p.id));
    const splits = calculateSplitAmounts(numAmount, splitType, participants, customSplits);

    const expense = {
      id: Date.now().toString(),
      description: description.trim(),
      amount: numAmount,
      currency,
      paidBy,
      splitType,
      splits,
      date: new Date().toISOString(),
    };

    onAdd(expense);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setDescription('');
    setAmount('');
    setSplitType('equal');
    setCustomSplits({});
    setSelectedParticipants(people.map(p => p.id));
  };

  if (!isOpen) return null;

  const participants = people.filter(p => selectedParticipants.includes(p.id));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 my-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Add Expense</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Dinner at restaurant"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Amount and Currency */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {currencies.map(curr => (
                  <option key={curr.code} value={curr.code}>
                    {curr.symbol} {curr.code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Paid by */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Paid by *
            </label>
            <select
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              {people.map(person => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </select>
          </div>

          {/* Split Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Split Type
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSplitType('equal')}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                  splitType === 'equal'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Equal
              </button>
              <button
                type="button"
                onClick={() => setSplitType('percentage')}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                  splitType === 'percentage'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Percentage
              </button>
              <button
                type="button"
                onClick={() => setSplitType('custom')}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                  splitType === 'custom'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Custom
              </button>
            </div>
          </div>

          {/* Participants */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Split between *
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3">
              {people.map(person => (
                <div key={person.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id={`participant-${person.id}`}
                    checked={selectedParticipants.includes(person.id)}
                    onChange={() => handleParticipantToggle(person.id)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <label
                    htmlFor={`participant-${person.id}`}
                    className="flex-1 text-gray-700"
                  >
                    {person.name}
                  </label>

                  {/* Custom amount/percentage input */}
                  {selectedParticipants.includes(person.id) && splitType !== 'equal' && (
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={customSplits[person.id] || ''}
                      onChange={(e) => handleCustomSplitChange(person.id, e.target.value)}
                      placeholder={splitType === 'percentage' ? '%' : amount ? (parseFloat(amount) / selectedParticipants.length).toFixed(2) : '0'}
                      className="w-24 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  )}
                </div>
              ))}
            </div>

            {splitType === 'percentage' && selectedParticipants.length > 0 && (
              <p className="text-sm text-gray-600 mt-2">
                Total: {getTotalPercentage().toFixed(2)}% {getTotalPercentage() !== 100 && (
                  <span className="text-red-600">(must equal 100%)</span>
                )}
              </p>
            )}

            {splitType === 'custom' && amount && selectedParticipants.length > 0 && (
              <p className="text-sm text-gray-600 mt-2">
                Total: {getTotalCustomAmount().toFixed(2)} / {parseFloat(amount).toFixed(2)} {
                  Math.abs(getTotalCustomAmount() - parseFloat(amount)) > 0.01 && (
                    <span className="text-red-600">(must match expense amount)</span>
                  )
                }
              </p>
            )}
          </div>

          {/* Submit buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Plus size={18} />
              Add Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExpenseModal;
