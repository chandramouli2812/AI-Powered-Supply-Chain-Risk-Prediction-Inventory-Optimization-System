def simulate_supply_chain(
    supplier_failure=False,
    fuel_increase=0,
    demand_surge=0
):

    revenue_impact = 0
    delay_risk = 0

    if supplier_failure:
        revenue_impact -= 50000
        delay_risk += 40

    revenue_impact -= fuel_increase * 1000

    revenue_impact += demand_surge * 500

    return {
        "estimated_revenue_impact": revenue_impact,
        "delay_risk": delay_risk,
        "recommendation": "Increase safety stock"
    }