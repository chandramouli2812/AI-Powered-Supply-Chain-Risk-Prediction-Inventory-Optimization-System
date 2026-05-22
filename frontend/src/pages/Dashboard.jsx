import { useMemo, useState } from "react";
import UploadDataset from "../components/UploadDataset";
import TrainModels from "../components/TrainModels";
import MetricsTable from "../components/MetricsTable";
import ForecastChart from "../components/ForecastChart";
import RiskPredictionCard from "../components/RiskPredictionCard";
import AnomalyDetectionCard from "../components/AnomalyDetectionCard";
import OptimizationCard from "../components/OptimizationCard";
import SimulationCard from "../components/SimulationCard";

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);

  const kpis = useMemo(() => {
    if (!metrics) return [];
    const entries = Object.entries(metrics.metrics);
    const topModel = metrics.best_model || "";
    const topAccuracy = entries
      .map(([, data]) => data.ACCURACY)
      .sort((a, b) => b - a)[0];
    const avgMae = (
      entries.reduce((sum, [, data]) => sum + Number(data.MAE), 0) /
      entries.length
    ).toFixed(2);

    return [
      { label: "Best Model", value: topModel },
      { label: "Top Accuracy", value: `${topAccuracy}%` },
      { label: "Avg MAE", value: avgMae },
    ];
  }, [metrics]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="mx-auto max-w-7xl px-6 py-8 space-y-6">
        <section className="rounded-[32px] border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100 p-8 shadow-[0_35px_120px_-30px_rgba(15,23,42,0.25)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.26em] text-slate-500">
                Supply Chain Intelligence
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-blue-600 sm:text-5xl">
                AI Supply Chain Dashboard
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Upload data, train models, detect anomalies, predict risk, optimize inventory, and simulate supply chain scenarios from one central workspace.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {kpis.length > 0
                ? kpis.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
                    >
                      <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-3 text-2xl font-semibold text-slate-900">
                        {item.value}
                      </p>
                    </div>
                  ))
                : [
                    "Ready for training",
                    "Upload dataset",
                    "Explore risk",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
                    >
                      <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
                        {item}
                      </p>
                      <p className="mt-3 text-2xl font-semibold text-slate-900">—</p>
                    </div>
                  ))}
            </div>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-6">
            <div className="grid gap-6 md:grid-cols-2">
              <UploadDataset />
              <TrainModels setMetrics={setMetrics} />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <RiskPredictionCard />
              <OptimizationCard />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <SimulationCard />
              <AnomalyDetectionCard />
            </div>
          </div>

          <div className="grid gap-6">
            <MetricsTable metrics={metrics} />
            <ForecastChart />
          </div>
        </div>
      </main>
    </div>
  );
}
