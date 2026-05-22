import { useState } from "react";
import API from "../api/api";

export default function UploadDataset() {
  const [file, setFile] = useState(null);

  const uploadFile = async () => {
    const formData = new FormData();
    formData.append("file", file);

    await API.post("/upload/", formData);
    alert("Dataset uploaded successfully");
  };

  return (
    <div className="bg-white p-6 rounded-[28px] shadow-lg border border-slate-200">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-slate-900">Upload Dataset</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Add your inventory dataset to refresh model training and forecasting.
        </p>
      </div>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-4 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      />

      <button
        onClick={uploadFile}
        className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
      >
        Upload dataset
      </button>
    </div>
  );
}
