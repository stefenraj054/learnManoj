import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TrendingUp, Plus, Trash2, Award } from 'lucide-react';

export default function GoldSilverTracker() {
  const [investments, setInvestments] = useState([]);
  const [prices, setPrices] = useState({
    gold24k: 11925,
    gold22k: 10931,
    gold18k: 8941,
    silver: 163
  });
  const [priceHistory, setPriceHistory] = useState([
    { date: '28 Sep', gold24k: 11800, gold22k: 10820, gold18k: 8850, silver: 160 },
    { date: '29 Sep', gold24k: 11850, gold22k: 10865, gold18k: 8888, silver: 161 },
    { date: '30 Sep', gold24k: 11880, gold22k: 10893, gold18k: 8910, silver: 161.5 },
    { date: '1 Oct', gold24k: 11900, gold22k: 10911, gold18k: 8925, silver: 162 },
    { date: '2 Oct', gold24k: 11925, gold22k: 10931, gold18k: 8941, silver: 163 }
  ]);
  
  const [formData, setFormData] = useState({
    type: 'gold24k',
    quantity: '',
    purchasePrice: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    notes: ''
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => ({
        gold24k: prev.gold24k + (Math.random() - 0.5) * 20,
        gold22k: prev.gold22k + (Math.random() - 0.5) * 18,
        gold18k: prev.gold18k + (Math.random() - 0.5) * 15,
        silver: prev.silver + (Math.random() - 0.5) * 2
      }));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const addInvestment = () => {
    if (formData.quantity && formData.purchasePrice) {
      const newInvestment = {
        id: Date.now(),
        ...formData,
        quantity: parseFloat(formData.quantity),
        purchasePrice: parseFloat(formData.purchasePrice)
      };
      setInvestments([...investments, newInvestment]);
      setFormData({
        type: 'gold24k',
        quantity: '',
        purchasePrice: '',
        purchaseDate: new Date().toISOString().split('T')[0],
        notes: ''
      });
    }
  };

  const deleteInvestment = (id) => {
    setInvestments(investments.filter(inv => inv.id !== id));
  };

  const getCurrentPrice = (type) => {
    return prices[type];
  };

  const calculatePortfolio = () => {
    let totalInvested = 0;
    let currentValue = 0;
    
    investments.forEach(inv => {
      const invested = inv.quantity * inv.purchasePrice;
      const current = inv.quantity * getCurrentPrice(inv.type);
      totalInvested += invested;
      currentValue += current;
    });

    const profit = currentValue - totalInvested;
    const profitPercent = totalInvested > 0 ? (profit / totalInvested) * 100 : 0;

    return { totalInvested, currentValue, profit, profitPercent };
  };

  const portfolio = calculatePortfolio();

  const getPieData = () => {
    const data = investments.reduce((acc, inv) => {
      const currentValue = inv.quantity * getCurrentPrice(inv.type);
      const existing = acc.find(item => item.name === inv.type);
      if (existing) {
        existing.value += currentValue;
      } else {
        acc.push({ name: inv.type, value: currentValue });
      }
      return acc;
    }, []);
    return data;
  };

  const getProfitPieData = () => {
    return [
      { name: 'Investment', value: portfolio.totalInvested },
      { name: 'Profit', value: Math.max(0, portfolio.profit) }
    ];
  };

  const COLORS = ['#f59e0b', '#fbbf24', '#c0c0c0', '#10b981', '#ef4444'];

  const typeLabels = {
    gold24k: '24K Gold',
    gold22k: '22K Gold',
    gold18k: '18K Gold',
    silver: 'Silver'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-8 h-8 text-amber-600" />
            <h1 className="text-3xl font-bold text-gray-800">Gold & Silver Investment Tracker</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl p-4 text-white">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm opacity-90">24K Gold</p>
                  <p className="text-2xl font-bold">₹{prices.gold24k.toFixed(0)}</p>
                  <p className="text-xs opacity-75">per gram</p>
                </div>
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl p-4 text-white">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm opacity-90">22K Gold</p>
                  <p className="text-2xl font-bold">₹{prices.gold22k.toFixed(0)}</p>
                  <p className="text-xs opacity-75">per gram</p>
                </div>
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-300 to-amber-400 rounded-xl p-4 text-white">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm opacity-90">18K Gold</p>
                  <p className="text-2xl font-bold">₹{prices.gold18k.toFixed(0)}</p>
                  <p className="text-xs opacity-75">per gram</p>
                </div>
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-300 to-gray-400 rounded-xl p-4 text-white">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm opacity-90">Silver</p>
                  <p className="text-2xl font-bold">₹{prices.silver.toFixed(0)}</p>
                  <p className="text-xs opacity-75">per gram</p>
                </div>
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">5-Day Price Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={priceHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="gold24k" stroke="#d97706" strokeWidth={2} name="24K Gold" />
                <Line type="monotone" dataKey="gold22k" stroke="#f59e0b" strokeWidth={2} name="22K Gold" />
                <Line type="monotone" dataKey="gold18k" stroke="#fbbf24" strokeWidth={2} name="18K Gold" />
                <Line type="monotone" dataKey="silver" stroke="#9ca3af" strokeWidth={2} name="Silver" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-1">Total Invested</p>
              <p className="text-2xl font-bold text-blue-600">₹{portfolio.totalInvested.toFixed(0)}</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-1">Current Value</p>
              <p className="text-2xl font-bold text-purple-600">₹{portfolio.currentValue.toFixed(0)}</p>
            </div>
            <div className={`rounded-xl p-4 ${portfolio.profit >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
              <p className="text-sm text-gray-600 mb-1">Profit/Loss</p>
              <p className={`text-2xl font-bold ${portfolio.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ₹{portfolio.profit.toFixed(0)}
              </p>
            </div>
            <div className={`rounded-xl p-4 ${portfolio.profitPercent >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
              <p className="text-sm text-gray-600 mb-1">Returns</p>
              <p className={`text-2xl font-bold ${portfolio.profitPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {portfolio.profitPercent.toFixed(2)}%
              </p>
            </div>
          </div>

          {investments.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="text-lg font-semibold mb-4 text-gray-700">Portfolio Distribution</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={getPieData()}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({name, percent}) => `${typeLabels[name]}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {getPieData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `₹${value.toFixed(0)}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="text-lg font-semibold mb-4 text-gray-700">Investment vs Profit</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={getProfitPieData()}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {getProfitPieData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : '#10b981'} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `₹${value.toFixed(0)}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Add New Investment</h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value="gold24k">24K Gold</option>
                <option value="gold22k">22K Gold</option>
                <option value="gold18k">18K Gold</option>
                <option value="silver">Silver</option>
              </select>
              <input
                type="number"
                step="0.01"
                placeholder="Quantity (grams)"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
              />
              <input
                type="number"
                step="0.01"
                placeholder="Purchase Price (₹/gram)"
                value={formData.purchasePrice}
                onChange={(e) => setFormData({...formData, purchasePrice: e.target.value})}
                className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
              />
              <input
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => setFormData({...formData, purchaseDate: e.target.value})}
                className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
              />
              <button
                onClick={addInvestment}
                className="bg-amber-500 hover:bg-amber-600 text-white rounded-lg px-4 py-2 flex items-center justify-center gap-2 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Your Investments</h3>
            {investments.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No investments added yet. Start tracking your portfolio!</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2">Type</th>
                      <th className="text-right py-3 px-2">Quantity</th>
                      <th className="text-right py-3 px-2">Purchase Price</th>
                      <th className="text-right py-3 px-2">Current Price</th>
                      <th className="text-right py-3 px-2">Invested</th>
                      <th className="text-right py-3 px-2">Current Value</th>
                      <th className="text-right py-3 px-2">P/L</th>
                      <th className="text-center py-3 px-2">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {investments.map(inv => {
                      const currentPrice = getCurrentPrice(inv.type);
                      const invested = inv.quantity * inv.purchasePrice;
                      const currentValue = inv.quantity * currentPrice;
                      const pl = currentValue - invested;
                      const plPercent = (pl / invested) * 100;

                      return (
                        <tr key={inv.id} className="border-b hover:bg-white transition-colors">
                          <td className="py-3 px-2 font-medium">{typeLabels[inv.type]}</td>
                          <td className="text-right py-3 px-2">{inv.quantity}g</td>
                          <td className="text-right py-3 px-2">₹{inv.purchasePrice.toFixed(0)}</td>
                          <td className="text-right py-3 px-2">₹{currentPrice.toFixed(0)}</td>
                          <td className="text-right py-3 px-2">₹{invested.toFixed(0)}</td>
                          <td className="text-right py-3 px-2">₹{currentValue.toFixed(0)}</td>
                          <td className={`text-right py-3 px-2 font-semibold ${pl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            ₹{pl.toFixed(0)} ({plPercent.toFixed(1)}%)
                          </td>
                          <td className="text-center py-3 px-2">
                            <button
                              onClick={() => deleteInvestment(inv.id)}
                              className="text-red-500 hover:text-red-700 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">💡 Investment Tips</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Track making charges separately from gold price when buying jewelry</li>
            <li>• Consider hallmarked gold for authenticity and better resale value</li>
            <li>• GST (3%) applies on gold and silver purchases in India</li>
            <li>• Digital gold investments offer flexibility with smaller amounts</li>
            <li>• Diversify between physical and paper gold (Gold ETFs, Sovereign Gold Bonds)</li>
            <li>• Long-term capital gains tax (LTCG) applies after 3 years of holding</li>
          </ul>
        </div>
      </div>
    </div>
  );
}