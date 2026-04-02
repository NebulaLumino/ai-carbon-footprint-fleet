'use client';
import { useState } from 'react';

export default function CarbonFootprintPage() {
  const [form, setForm] = useState({
    fleetSize: '',
    vehicleTypes: '',
    annualMiles: '',
    fuelMix: '',
    logisticsVolume: '',
    renewableEnergyUse: '',
  });
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setReport('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setReport(data.report || '');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent mb-3">
            🌍 AI Carbon Footprint & Sustainability Scorecard
          </h1>
          <p className="text-gray-400 text-lg">Measure emissions and build your ESG sustainability report</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Fleet Size & Vehicle Types</label>
              <input
                type="text"
                placeholder="e.g., 15 vehicles: 10 vans, 5 sedans"
                value={form.fleetSize}
                onChange={e => setForm({ ...form, fleetSize: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Annual Miles Driven (Total Fleet)</label>
              <input
                type="text"
                placeholder="e.g., 285,000 miles/year total"
                value={form.annualMiles}
                onChange={e => setForm({ ...form, annualMiles: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Fuel Mix</label>
              <input
                type="text"
                placeholder="e.g., 60% gasoline, 25% diesel, 10% hybrid, 5% EV"
                value={form.fuelMix}
                onChange={e => setForm({ ...form, fuelMix: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Renewable Energy Use (% of Operations)</label>
              <select
                value={form.renewableEnergyUse}
                onChange={e => setForm({ ...form, renewableEnergyUse: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-pink-500 focus:outline-none"
                required
              >
                <option value="">Select renewable energy use...</option>
                <option>0% (No renewable energy)</option>
                <option>1–10%</option>
                <option>11–25%</option>
                <option>26–50%</option>
                <option>51–75%</option>
                <option>76–100%</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Logistics Volume</label>
            <input
              type="text"
              placeholder="e.g., 8,400 deliveries/year, 1,200 tons of cargo"
              value={form.logisticsVolume}
              onChange={e => setForm({ ...form, logisticsVolume: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-pink-500 focus:outline-none"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-lg bg-gradient-to-r from-pink-600 to-pink-800 hover:from-pink-500 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-pink-900/40"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Calculating Footprint...
              </span>
            ) : '🌍 Generate Carbon Footprint Report'}
          </button>
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
        </form>

        {report && (
          <div className="bg-gray-900/60 border border-pink-900/50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-pink-400 mb-6">📋 Carbon Footprint & Sustainability Report</h2>
            <div className="prose prose-invert prose-pink max-w-none text-gray-300 whitespace-pre-wrap">{report}</div>
          </div>
        )}
      </div>
    </main>
  );
}
