export default function Transactions() {
  const transactions = [
    { id: 1, date: '2025-03-18', description: 'Amazon', amount: -49.99 },
    { id: 2, date: '2025-03-17', description: 'Salary', amount: 3000.00 },
    { id: 3, date: '2025-03-16', description: 'Starbucks', amount: -5.75 },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Transaction History</h1>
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
            {transactions.map(tx => (
              <tr key={tx.id}>
                <td className="px-6 py-4 whitespace-nowrap">{tx.date}</td>
                <td className="px-6 py-4">{tx.description}</td>
                <td className={`px-6 py-4 ${tx.amount < 0 ? 'text-red-600' : 'text-green-600'}`}>
                  ${Math.abs(tx.amount).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}