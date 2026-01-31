import currency from 'currency.js';

// Currency configuration
export const currencies = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
];

// Calculate balances from expenses
export const calculateBalances = (expenses, people) => {
  const balances = {};
  
  // Initialize balances
  people.forEach(person => {
    balances[person.id] = 0;
  });

  // Process each expense
  expenses.forEach(expense => {
    const { paidBy, amount, splits, currency: expenseCurrency } = expense;
    const totalAmount = currency(amount, { precision: 2 }).value;

    // Payer gets credited
    balances[paidBy] = currency(balances[paidBy]).add(totalAmount).value;

    // Each participant gets debited their share
    splits.forEach(split => {
      balances[split.personId] = currency(balances[split.personId])
        .subtract(split.amount)
        .value;
    });
  });

  return balances;
};

// Simplify settlements (who owes whom)
export const calculateSettlements = (balances, people) => {
  const settlements = [];
  
  // Create arrays of debtors and creditors
  const debtors = [];
  const creditors = [];

  Object.entries(balances).forEach(([personId, balance]) => {
    if (balance < -0.01) {
      debtors.push({ personId, amount: Math.abs(balance) });
    } else if (balance > 0.01) {
      creditors.push({ personId, amount: balance });
    }
  });

  // Match debtors with creditors
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];

    const settleAmount = Math.min(debtor.amount, creditor.amount);

    settlements.push({
      from: debtor.personId,
      to: creditor.personId,
      amount: currency(settleAmount, { precision: 2 }).value,
    });

    debtor.amount = currency(debtor.amount).subtract(settleAmount).value;
    creditor.amount = currency(creditor.amount).subtract(settleAmount).value;

    if (debtor.amount < 0.01) i++;
    if (creditor.amount < 0.01) j++;
  }

  return settlements;
};

// Calculate split amounts
export const calculateSplitAmounts = (amount, splitType, participants, customSplits) => {
  const totalAmount = currency(amount, { precision: 2 }).value;
  
  if (splitType === 'equal') {
    const perPerson = currency(totalAmount).divide(participants.length).value;
    return participants.map(p => ({
      personId: p.id,
      amount: perPerson,
    }));
  } else if (splitType === 'percentage') {
    return participants.map(p => {
      const percentage = customSplits?.[p.id] || 0;
      return {
        personId: p.id,
        amount: currency(totalAmount).multiply(percentage / 100).value,
      };
    });
  } else if (splitType === 'custom') {
    return participants.map(p => ({
      personId: p.id,
      amount: currency(customSplits?.[p.id] || 0, { precision: 2 }).value,
    }));
  }
  
  return [];
};

// Format currency
export const formatCurrency = (amount, currencyCode) => {
  const curr = currencies.find(c => c.code === currencyCode);
  const symbol = curr?.symbol || '$';
  const formattedAmount = currency(amount, { precision: 2, symbol: '' }).format();
  return `${symbol}${formattedAmount}`;
};