from fastapi import APIRouter
import pandas as pd

from app.services.risk_service import (
    train_risk_model,
    predict_risk
)

router = APIRouter(prefix="/risk", tags=["Risk Prediction"])

@router.get("/")
def risk_prediction():
    df = pd.read_csv("datasets/inventory_data.csv")

    model = train_risk_model(df)

    sample = [400, 5, 100]

    prediction = predict_risk(model, sample)

    return {
        "risk_prediction": prediction,
        "message": "High Risk" if prediction == 1 else "Low Risk"
    }