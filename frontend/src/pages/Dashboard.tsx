export default function Dashboard() {
  // Mock data – will be replaced by API calls
  const accounts = [
    { id: 1, type: 'Checking', balance: 5432.10 },
    { id: 2, type: 'Savings', balance: 12789.45 },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Welcome back, John!</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {accounts.map(account => (
          <div key={account.id} className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">{account.type} Account</h2>
            <p className="text-3xl text-green-600">${account.balance.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}