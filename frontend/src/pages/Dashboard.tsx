import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [accounts, setAccounts] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_ACCOUNT_SERVICE_URL}/api/accounts/`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAccounts(response.data);
      } catch (error) {
        console.error('Failed to fetch accounts:', error);
      }
    };
    fetchAccounts();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Welcome back!</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {accounts.length === 0 ? (
          <p>No accounts found. Create one in the account page.</p>
        ) : (
          accounts.map((account: any) => (
            <div key={account.id} className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-2">{account.type} Account</h2>
              <p className="text-3xl text-green-600">${account.balance.toFixed(2)}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}