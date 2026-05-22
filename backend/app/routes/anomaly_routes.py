from fastapi import APIRouter
import pandas as pd

from app.services.anomaly_service import detect_anomalies

router = APIRouter(prefix="/anomaly", tags=["Anomaly Detection"])

@router.get("/")
def anomaly_detection():
    df = pd.read_csv("datasets/inventory_data.csv")

    anomalies = detect_anomalies(df)

    return anomalies.to_dict(orient="records")