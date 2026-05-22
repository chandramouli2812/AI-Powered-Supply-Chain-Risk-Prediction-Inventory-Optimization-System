from sqlalchemy import Column, Integer, String, Float
from app.database import Base


class OptimizationRecommendation(Base):
    __tablename__ = "optimization_recommendations"

    id = Column(Integer, primary_key=True, index=True)

    warehouse_id = Column(String)

    product_id = Column(String)

    reorder_quantity = Column(Float)

    safety_stock = Column(Float)

    transfer_recommendation = Column(String)

    supplier_suggestion = Column(String)