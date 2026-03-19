import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const token = localStorage.getItem('token');
  // For demo, use the first account from localStorage or a placeholder
  const [accountId, setAccountId] = useState('');

  useEffect(() => {
    // First fetch accounts to get the first account ID
    const fetchAccounts = async () => {
      try {
        const accountsRes = await axios.get(`${import.meta.env.VITE_ACCOUNT_SERVICE_URL}/api/accounts/`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (accountsRes.data.length > 0) {
          setAccountId(accountsRes.data[0].id);
        }
      } catch (error) {
        console.error('Failed to fetch accounts:', error);
      }
    };
    fetchAccounts();
  }, []);

  useEffect(() => {
    if (!accountId) return;
    const fetchTransactions = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_TRANSACTION_SERVICE_URL}/api/transactions/account/${accountId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTransactions(response.data);
      } catch (error) {
        console.error('Failed to fetch transactions:', error);
      }
    };
    fetchTransactions();
  }, [accountId]);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Transaction History</h1>
      {transactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {transactions.map((tx: any) => (
                <tr key={tx.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{new Date(tx.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">{tx.description || 'Transfer'}</td>
                  <td className={`px-6 py-4 ${tx.amount < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    ${tx.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}