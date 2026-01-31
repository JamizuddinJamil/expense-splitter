import React from 'react';
import { ArrowRight, CheckCircle, Check, Undo2 } from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

const SettlementSummary = ({ settlements, people, currency, onSettle, settledTransactions, onUndoSettlement }) => {
  if (settlements.length === 0 && settledTransactions.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-green-900 mb-1">
          All Settled Up!
        </h3>
        <p className="text-green-700">
          Everyone's balances are even. No payments needed.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Outstanding Settlements */}
      {settlements.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            Outstanding Payments
          </h3>
          {settlements.map((settlement, index) => {
            const from = people.find(p => p.id === settlement.from);
            const to = people.find(p => p.id === settlement.to);

            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-700 font-semibold text-sm">
                        {from?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900 font-medium">
                        {from?.name || 'Unknown'}
                      </p>
                      <p className="text-sm text-gray-500">owes</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-center">
                      <p className="text-lg font-bold text-blue-600">
                        {formatCurrency(settlement.amount, currency)}
                      </p>
                    </div>
                    <ArrowRight className="text-gray-400" size={20} />
                  </div>

                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-700 font-semibold text-sm">
                        {to?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900 font-medium">
                        {to?.name || 'Unknown'}
                      </p>
                      <p className="text-sm text-gray-500">receives</p>
                    </div>
                  </div>

                  <button
                    onClick={() => onSettle(settlement.from, settlement.to, settlement.amount)}
                    className="ml-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 whitespace-nowrap"
                    title="Mark as paid"
                  >
                    <Check size={18} />
                    Settle
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Settled Transactions History */}
      {settledTransactions.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-2">
            <CheckCircle size={16} className="text-green-600" />
            Payment History ({settledTransactions.length})
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {settledTransactions.slice().reverse().map((settlement) => {
              const from = people.find(p => p.id === settlement.from);
              const to = people.find(p => p.id === settlement.to);

              return (
                <div
                  key={settlement.id}
                  className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2 flex-1">
                    <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{from?.name}</span>
                      {' paid '}
                      <span className="font-medium">{to?.name}</span>
                      {' '}
                      <span className="font-bold text-green-700">
                        {formatCurrency(settlement.amount, currency)}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">
                      {new Date(settlement.date).toLocaleDateString()}
                    </span>
                    <button
                      onClick={() => onUndoSettlement(settlement.id)}
                      className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                      title="Undo settlement"
                    >
                      <Undo2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* All settled message when no outstanding but has history */}
      {settlements.length === 0 && settledTransactions.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-green-700 font-medium">
            All current debts are settled!
          </p>
        </div>
      )}
    </div>
  );
};

export default SettlementSummary;