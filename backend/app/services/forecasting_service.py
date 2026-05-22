import pandas as pd
import numpy as np
import os
import joblib

from sklearn.ensemble import RandomForestRegressor
from xgboost import XGBRegressor
from statsmodels.tsa.arima.model import ARIMA

from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

from sklearn.model_selection import train_test_split


MODEL_DIR = "saved_models"

os.makedirs(MODEL_DIR, exist_ok=True)


def calculate_metrics(y_true, y_pred):

    mae = mean_absolute_error(y_true, y_pred)

    mse = mean_squared_error(y_true, y_pred)

    rmse = np.sqrt(mse)

    r2 = r2_score(y_true, y_pred)

    accuracy = r2 * 100

    return {
        "MAE": round(mae, 2),
        "MSE": round(mse, 2),
        "RMSE": round(rmse, 2),
        "R2_SCORE": round(r2, 2),
        "ACCURACY": round(accuracy, 2)
    }


def prepare_data(df):

    df['Date'] = pd.to_datetime(df['Date'])

    df['day'] = df['Date'].dt.day
    df['month'] = df['Date'].dt.month
    df['year'] = df['Date'].dt.year

    X = df[['day', 'month', 'year']]

    y = df['Sales']

    return train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42
    )


# RANDOM FOREST

def train_random_forest(X_train, y_train):

    model = RandomForestRegressor(
        n_estimators=100,
        random_state=42
    )

    model.fit(X_train, y_train)

    return model


# XGBOOST

def train_xgboost(X_train, y_train):

    model = XGBRegressor(
        n_estimators=100,
        learning_rate=0.1,
        max_depth=6
    )

    model.fit(X_train, y_train)

    return model


# ARIMA

def train_arima(y_train):

    model = ARIMA(y_train, order=(5, 1, 0))

    model_fit = model.fit()

    return model_fit


def train_all_models(df):

    X_train, X_test, y_train, y_test = prepare_data(df)

    results = {}

    # RANDOM FOREST

    rf_model = train_random_forest(
        X_train,
        y_train
    )

    rf_pred = rf_model.predict(X_test)

    rf_metrics = calculate_metrics(
        y_test,
        rf_pred
    )

    results["RandomForest"] = rf_metrics

    joblib.dump(
        rf_model,
        f"{MODEL_DIR}/random_forest.pkl"
    )

    # XGBOOST

    xgb_model = train_xgboost(
        X_train,
        y_train
    )

    xgb_pred = xgb_model.predict(X_test)

    xgb_metrics = calculate_metrics(
        y_test,
        xgb_pred
    )

    results["XGBoost"] = xgb_metrics

    joblib.dump(
        xgb_model,
        f"{MODEL_DIR}/xgboost.pkl"
    )

    # ARIMA

    arima_model = train_arima(y_train)

    arima_pred = arima_model.forecast(
        steps=len(y_test)
    )

    arima_metrics = calculate_metrics(
        y_test,
        arima_pred
    )

    results["ARIMA"] = arima_metrics

    joblib.dump(
        arima_model,
        f"{MODEL_DIR}/arima.pkl"
    )

    # BEST MODEL

    best_model = max(
        results,
        key=lambda x: results[x]["ACCURACY"]
    )

    return {
        "metrics": results,
        "best_model": best_model
    }

def generate_forecast(model_name="RandomForest", periods=30):

    future_dates = pd.date_range(
        start=pd.Timestamp.today(),
        periods=periods
    )

    future_df = pd.DataFrame({
        'day': future_dates.day,
        'month': future_dates.month,
        'year': future_dates.year
    })

    # RANDOM FOREST

    if model_name == "RandomForest":

        model = joblib.load(
            f"{MODEL_DIR}/random_forest.pkl"
        )

        predictions = model.predict(
            future_df
        )

    # XGBOOST

    elif model_name == "XGBoost":

        model = joblib.load(
            f"{MODEL_DIR}/xgboost.pkl"
        )

        predictions = model.predict(
            future_df
        )

    # ARIMA

    elif model_name == "ARIMA":

        model = joblib.load(
            f"{MODEL_DIR}/arima.pkl"
        )

        predictions = model.forecast(
            steps=periods
        )

    else:

        return {
            "error": "Invalid model name"
        }

    result = pd.DataFrame({
        "date": future_dates,
        "predicted_sales": predictions
    })

    return result