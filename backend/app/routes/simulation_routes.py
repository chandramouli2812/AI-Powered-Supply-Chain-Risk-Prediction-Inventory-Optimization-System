from fastapi import APIRouter

from app.services.simulation_service import simulate_supply_chain

router = APIRouter(prefix="/simulation", tags=["Simulation"])

@router.get("/")
def simulation(
    supplier_failure: bool = False,
    fuel_increase: int = 0,
    demand_surge: int = 0
):

    result = simulate_supply_chain(
        supplier_failure,
        fuel_increase,
        demand_surge
    )

    return result