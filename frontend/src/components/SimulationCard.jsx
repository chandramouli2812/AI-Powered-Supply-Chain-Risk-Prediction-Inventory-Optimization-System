import { useState } from "react";
import API from "../api/api";

export default function SimulationCard() {
  const [supplierFailure, setSupplierFailure] = useState(false);
  const [fuelIncrease, setFuelIncrease] = useState(0);
  const [demandSurge, setDemandSurge] = useState(0);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSimulation = async () => {
    setLoading(true);
    setResult(null);

    try {
      const response = await API.get("/simulation/", {
        params: {
          supplier_failure: supplierFailure,
          fuel_increase: fuelIncrease,
          demand_surge: demandSurge,
        },
      });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Simulation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-[28px] shadow-lg border border-slate-200">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Simulation</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Explore supply chain scenarios like supplier failure, fuel increase, and demand surges.
        </p>
      </div>

      <div className="space-y-4 text-sm text-slate-700">
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
          <input
            type="checkbox"
            checked={supplierFailure}
            onChange={(e) => setSupplierFailure(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500"
          />
          Supplier failure scenario
        </label>

        <label className="grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
          <span>Fuel cost increase</span>
          <input
            type="number"
            value={fuelIncrease}
            onChange={(e) => setFuelIncrease(Number(e.target.value))}
            className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <label className="grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
          <span>Demand surge</span>
          <input
            type="number"
            value={demandSurge}
            onChange={(e) => setDemandSurge(Number(e.target.value))}
            className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>
      </div>

      <button
        onClick={fetchSimulation}
        disabled={loading}
        className="mt-5 inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {loading ? "Running simulation..." : "Run simulation"}
      </button>

      {result && (
        <div className="mt-6 space-y-3 rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
          <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
            <p className="text-slate-500">Revenue impact</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{result.estimated_revenue_impact}</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
            <p className="text-slate-500">Delay risk</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{result.delay_risk}%</p>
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
