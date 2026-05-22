export default function MetricsTable({ metrics }) {
  if (!metrics) {
    return (
      <div className="rounded-[28px] border border-dashed border-slate-300 bg-white p-6 text-slate-500 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Model Metrics</h2>
        <p className="mt-3 text-sm leading-6">
          Train your models to view performance metrics and compare results in a professional table.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-[28px] border border-slate-200 bg-white p-6 shadow-lg">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Model Metrics</h2>
          <p className="text-sm text-slate-500">
            Compare MAE, RMSE and accuracy for each trained forecasting model.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
          Best model: {metrics.best_model}
        </div>
      </div>

      <table className="min-w-full divide-y divide-slate-200 text-sm text-slate-700">
        <thead className="bg-slate-50 text-slate-500">
          <tr>
            <th className="px-4 py-3 text-left font-medium uppercase tracking-[0.16em]">
              Model
            </th>
            <th className="px-4 py-3 text-left font-medium uppercase tracking-[0.16em]">
              MAE
            </th>
            <th className="px-4 py-3 text-left font-medium uppercase tracking-[0.16em]">
              RMSE
            </th>
            <th className="px-4 py-3 text-left font-medium uppercase tracking-[0.16em]">
              Accuracy
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {Object.entries(metrics.metrics).map(([model, data]) => (
            <tr key={model} className="bg-white hover:bg-slate-50">
              <td className="px-4 py-4 font-medium text-slate-900">{model}</td>
              <td className="px-4 py-4">{data.MAE}</td>
              <td className="px-4 py-4">{data.RMSE}</td>
              <td className="px-4 py-4">{data.ACCURACY}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
