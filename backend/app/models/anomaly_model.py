from sqlalchemy import Column, Integer, String, Float
from app.database import Base


class Anomaly(Base):
    __tablename__ = "anomalies"

    id = Column(Integer, primary_key=True, index=True)

    warehouse_id = Column(String)

    anomaly_type = Column(String)

    anomaly_score = Column(Float)

    affected_product = Column(String)

    status = Column(String)