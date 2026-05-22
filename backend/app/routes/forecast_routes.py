from fastapi import APIRouter

from app.services.forecasting_service import (
    generate_forecast
)

router = APIRouter(
    prefix="/forecast",
    tags=["Forecasting"]
)


@router.get("/")
def forecast(
    model_name: str = "RandomForest",
    periods: int = 30
):

    forecast_data = generate_forecast(
        model_name,
        periods
    )

    return forecast_data.to_dict(
        orient="records"
    )