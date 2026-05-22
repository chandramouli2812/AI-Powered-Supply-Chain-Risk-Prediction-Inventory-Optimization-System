import { useState } from "react";
import API from "../api/api";

function TrainModels({ setMetrics }) {
  const [loading, setLoading] = useState(false);

  const trainModels = async () => {
    setLoading(true);

    try {
      const response = await API.post("/train/");
      setMetrics(response.data);
      alert("Models trained successfully");
    } catch (error) {
      console.error(error);
      alert("Training failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-[28px] shadow-lg border border-slate-200">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-slate-900">Train Models</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Train all forecasting models on the latest dataset and compare performance metrics instantly.
        </p>
      </div>

      <button
        onClick={trainModels}
        disabled={loading}
        className="inline-flex min-w-[160px] items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {loading ? "Training..." : "Train models"}
      </button>
    </div>
  );
}

export default TrainModels;
