from fastapi import APIRouter, UploadFile, File
import pandas as pd
import shutil
import os

router = APIRouter(
    prefix="/upload",
    tags=["Dataset Upload"]
)

UPLOAD_FOLDER = "datasets"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/")
async def upload_dataset(file: UploadFile = File(...)):

    file_path = f"{UPLOAD_FOLDER}/{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    df = pd.read_csv(file_path)

    return {
        "message": "Dataset uploaded successfully",
        "filename": file.filename,
        "records": len(df)
    }