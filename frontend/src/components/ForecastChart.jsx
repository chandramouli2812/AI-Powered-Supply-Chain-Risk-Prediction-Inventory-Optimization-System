import { useState } from "react";
import API from "../api/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ForecastChart() {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  const getForecast = async (model) => {
    setLoading(true);
    try {
      const response = await API.get(`/forecast/?model_name=${model}&periods=30`);
      setForecast(response.data);
    } catch (error) {
      console.error(error);
      alert("Unable to load forecast data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-[28px] shadow-lg border border-slate-200">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Forecast Visualization</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Review the model forecast curve and compare projected supply chain demand.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {[
            { label: "Random Forest", value: "RandomForest", color: "bg-sky-600" },
            { label: "XGBoost", value: "XGBoost", color: "bg-emerald-600" },
            { label: "ARIMA", value: "ARIMA", color: "bg-violet-600" },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => getForecast(item.value)}
              disabled={loading}
              className={`${item.color} rounded-2xl px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {forecast.length === 0 ? (
        <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50 text-slate-500">
          {loading ? "Loading forecast..." : "Select a model to display the forecast."}
        </div>
      ) : (
        <div className="h-[420px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={forecast}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Line type="monotone" dataKey="predicted_sales" stroke="#2563eb" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
