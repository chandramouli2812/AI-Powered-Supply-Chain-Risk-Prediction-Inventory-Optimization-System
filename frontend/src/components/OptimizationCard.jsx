import { useState } from "react";
import API from "../api/api";

export default function OptimizationCard() {
  const [stock, setStock] = useState(100);
  const [demand, setDemand] = useState(250);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchOptimization = async () => {
    setLoading(true);
    setResult(null);

    try {
      const response = await API.get("/optimize/", {
        params: { stock, demand },
      });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Optimization request failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-[28px] shadow-lg border border-slate-200">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Optimization</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Run inventory optimization to determine reorder quantities and safety stock.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-600">
          Current stock
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(Number(e.target.value))}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Predicted demand
          <input
            type="number"
            value={demand}
            onChange={(e) => setDemand(Number(e.target.value))}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>
      </div>

      <button
        onClick={fetchOptimization}
        disabled={loading}
        className="mt-5 inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {loading ? "Optimizing..." : "Run optimization"}
      </button>

      {result && (
        <div className="mt-6 space-y-3 rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
          <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
            <p className="text-slate-500">Reorder quantity</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{result.reorder_quantity}</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
            <p className="text-slate-500">Safety stock</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{result.safety_stock}</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
            <p className="text-slate-500">Recommendation</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{result.recommendation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
