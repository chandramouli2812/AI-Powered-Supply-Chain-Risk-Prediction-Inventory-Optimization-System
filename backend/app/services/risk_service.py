import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split


def train_risk_model(df):
    df['Risk'] = (df['Delivery_Delay'] > 0).astype(int)

    X = df[[
        'Stock_Level',
        'Supplier_Lead_Time',
        'Fuel_Cost'
    ]]

    y = df['Risk']

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2
    )

    model = RandomForestClassifier()
    model.fit(X_train, y_train)

    return model


def predict_risk(model, input_data):
    prediction = model.predict([input_data])

    return int(prediction[0])