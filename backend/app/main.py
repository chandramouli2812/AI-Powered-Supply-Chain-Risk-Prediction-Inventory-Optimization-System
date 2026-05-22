from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base

from app.models.inventory_model import Inventory
from app.models.risk_model import RiskPrediction
from app.models.anomaly_model import Anomaly
from app.models.optimization_model import OptimizationRecommendation
from app.models.simulation_model import SimulationResult

from app.routes.forecast_routes import router as forecast_router
from app.routes.risk_routes import router as risk_router
from app.routes.anomaly_routes import router as anomaly_router
from app.routes.optimization_routes import router as optimization_router
from app.routes.simulation_routes import router as simulation_router
from app.routes.upload_routes import router as upload_router
from app.routes.train_routes import router as train_router


Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Supply Chain System"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ROUTES
app.include_router(upload_router)
app.include_router(train_router)
app.include_router(forecast_router)
app.include_router(risk_router)
app.include_router(anomaly_router)
app.include_router(optimization_router)
app.include_router(simulation_router)


@app.get("/")
def home():
    return {
        "message": "AI Supply Chain System Running Successfully"
    }