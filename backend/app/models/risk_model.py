from sqlalchemy import Column, Integer, String, Float
from app.database import Base


class RiskPrediction(Base):
    __tablename__ = "risk_predictions"

    id = Column(Integer, primary_key=True, index=True)

    warehouse_id = Column(String)

    product_id = Column(String)

    risk_type = Column(String)

    risk_score = Column(Float)

    prediction = Column(String)

    recommendation = Column(String)