from fastapi import APIRouter

import pandas as pd

from app.services.forecasting_service import (
    train_all_models
)

router = APIRouter(
    prefix="/train",
    tags=["Model Training"]
)


@router.post("/")
def train_models():

    df = pd.read_csv(
        "datasets/inventory_data.csv"
    )

    results = train_all_models(df)

    return results