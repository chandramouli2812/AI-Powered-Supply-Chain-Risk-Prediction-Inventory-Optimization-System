from sklearn.ensemble import IsolationForest


def detect_anomalies(df):
    features = df[[
        'Sales',
        'Stock_Level',
        'Delivery_Delay'
    ]]

    model = IsolationForest(contamination=0.05)

    df['Anomaly'] = model.fit_predict(features)

    anomalies = df[df['Anomaly'] == -1]

    return anomalies