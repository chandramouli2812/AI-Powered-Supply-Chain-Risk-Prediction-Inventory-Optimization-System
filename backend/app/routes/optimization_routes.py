from fastapi import APIRouter

from app.services.optimization_service import optimize_inventory

router = APIRouter(prefix="/optimize", tags=["Optimization"])

@router.get("/")
def optimization(stock: int = 100, demand: int = 250):

    result = optimize_inventory(stock, demand)

    return result