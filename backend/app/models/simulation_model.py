from sqlalchemy import Column, Integer, String, Float
from app.database import Base


class SimulationResult(Base):
    __tablename__ = "simulation_results"

    id = Column(Integer, primary_key=True, index=True)

    scenario_name = Column(String)

    revenue_impact = Column(Float)

    inventory_shortage_risk = Column(Float)

    delay_risk = Column(Float)

    operational_cost_change = Column(Float)

    recommendation = Column(String)