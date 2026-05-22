import { useState } from "react";
import API from "../api/api";

export default function AnomalyDetectionCard() {
  const [anomalies, setAnomalies] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchAnomalies = async () => {
    setLoading(true);
    setAnomalies(null);

    try {
      const response = await API.get("/anomaly/");
      setAnomalies(response.data || []);
    } catch (error) {
      console.error(error);
      alert("Anomaly detection failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-[28px] shadow-lg border border-slate-200">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Anomaly Detection</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Detect outliers in inventory and delivery data to flag unexpected behavior.
        </p>
      </div>

      <button
        onClick={fetchAnomalies}
        disabled={loading}
        className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {loading ? "Detecting anomalies..." : "Run anomaly detection"}
      </button>

      {anomalies && (
        <div className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
          <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
            <p className="text-slate-500">Anomalies found</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{anomalies.length}</p>
          </div>

          {anomalies.length > 0 && (
            <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white p-4 text-slate-700 shadow-sm">
              <div className="mb-3 text-sm text-slate-500">Sample anomalies</div>
              <table className="min-w-full text-left text-sm leading-6">
                <thead className="text-slate-500">
                  <tr>
                    <th className="pb-3 pr-4">Sales</th>
                    <th className="pb-3 pr-4">Stock</th>
                    <th className="pb-3 pr-4">Delay</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {anomalies.slice(0, 3).map((item, index) => (
                    <tr key={index}>
                      <td className="py-2 pr-4">{item.Sales}</td>
                      <td className="py-2 pr-4">{item.Stock_Level}</td>
                      <td className="py-2 pr-4">{item.Delivery_Delay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
