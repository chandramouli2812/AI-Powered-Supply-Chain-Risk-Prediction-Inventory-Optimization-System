
def optimize_inventory(stock, predicted_demand):

    reorder_quantity = max(predicted_demand - stock, 0)

    safety_stock = predicted_demand * 0.2

    return {
        "reorder_quantity": reorder_quantity,
        "safety_stock": safety_stock,
        "recommendation": "Increase stock before seasonal demand"
    }