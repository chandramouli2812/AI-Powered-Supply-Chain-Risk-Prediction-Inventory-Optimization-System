import { useState } from "react";
import API from "../api/api";

export default function RiskPredictionCard() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchRisk = async () => {
    setLoading(true);
    setResult(null);

    try {
      const response = await API.get("/risk/");
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Risk prediction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-[28px] shadow-lg border border-slate-200">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Risk Prediction</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Analyze supply chain risk for the current dataset and receive a high/low risk signal.
        </p>
      </div>

      <button
        onClick={fetchRisk}
        disabled={loading}
        className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {loading ? "Predicting risk..." : "Run risk prediction"}
      </button>

      {result && (
        <div className="mt-6 rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-500">
            Result
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
              <span className="text-slate-500">Risk level</span>
              <span className="font-semibold text-slate-900">{result.message}</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
              <span className="text-slate-500">Prediction code</span>
              <span className="font-semibold text-slate-900">{result.risk_prediction}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
