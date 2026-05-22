from sqlalchemy import Column, Integer, String, Float, Date
from app.database import Base


class Inventory(Base):
    __tablename__ = "inventory"

    id = Column(Integer, primary_key=True, index=True)

    date = Column(Date)

    product_id = Column(String)
    warehouse_id = Column(String)

    region = Column(String)

    sales = Column(Float)

    stock_level = Column(Float)

    promotion = Column(Integer)

    holiday = Column(Integer)

    supplier_lead_time = Column(Integer)

    delivery_delay = Column(Integer)

    fuel_cost = Column(Float)

    demand_spike = Column(Integer)

    overstock_risk = Column(Integer)

    shortage_risk = Column(Integer)

    fraudulent_transaction = Column(Integer)

    revenue = Column(Float)