# AI-Powered Supply Chain Risk Prediction & Inventory Optimization System

An end-to-end AI-driven supply chain analytics platform that predicts supply chain disruptions, forecasts inventory demand, detects operational anomalies, and provides intelligent warehouse optimization recommendations.

---

## 🚀 Features

### 📈 Inventory Demand Forecasting
- Forecast future inventory requirements
- Supports:
  - ARIMA
  - Prophet
  - Statsmodels
- Time-series analysis for warehouse planning

### ⚠️ Risk Prediction
- Predict supply chain disruptions
- Identify operational bottlenecks
- Early warning system for inventory shortages

### 🔍 Anomaly Detection
- Detect unusual supply chain behavior
- Identify abnormal demand spikes
- Operational monitoring using ML algorithms

### 🧠 AI Recommendation Engine
- Smart inventory optimization suggestions
- Warehouse efficiency recommendations
- Demand-based stock planning

### 📊 Interactive Dashboard
- Real-time analytics dashboard
- Forecast visualization charts
- Risk analysis insights
- KPI monitoring

### 🌐 Full Stack Architecture
- FastAPI backend
- React frontend
- REST API integration
- Machine Learning pipeline

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Axios
- Recharts
- Tailwind CSS

## Backend
- FastAPI
- Python
- Pandas
- NumPy

## Machine Learning
- Prophet
- ARIMA
- Scikit-learn
- Statsmodels
- Isolation Forest

## Database
- CSV / SQLite

---

# 📂 Project Structure

```bash
AI-Powered-Supply-Chain-Risk-Prediction-Inventory-Optimization-System/
│
├── backend/
│   ├── app/
│   │   ├── forecasting.py
│   │   ├── anomaly.py
│   │   ├── optimizer.py
│   │   ├── simulation.py
│   │   └── main.py
│   │
│   ├── uploads/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│   │
│   └── package.json
│
├── dataset/
├── screenshots/
└── README.md
```

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/chandramouli2812/AI-Powered-Supply-Chain-Risk-Prediction-Inventory-Optimization-System.git
```

---

## 2️⃣ Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Run Backend:

```bash
uvicorn app.main:app --reload
```

Backend runs on:

```bash
http://127.0.0.1:8000
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```bash
http://localhost:3000
```

---

# 📊 Machine Learning Models Used

| Feature | Algorithm |
|----------|-----------|
| Forecasting | ARIMA |
| Forecasting | Prophet |
| Anomaly Detection | Isolation Forest |
| Risk Analysis | Classification Models |

---

# 📷 Screenshots

Add project screenshots here.

Example:

- Dashboard
- Forecast Charts
- Risk Prediction Results
- Inventory Analytics

---

# 🔮 Future Enhancements

- Docker deployment
- Cloud deployment (AWS/Azure)
- Real-time IoT integration
- Kafka streaming
- Advanced deep learning forecasting
- Multi-warehouse optimization

---

# 👨‍💻 Author

## Chandramouli Garikina

- Python Developer
- AI/ML Enthusiast
- Full Stack Developer

GitHub:
https://github.com/chandramouli2812

---