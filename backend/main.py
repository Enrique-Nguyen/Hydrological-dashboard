from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from pathlib import Path

app = FastAPI(title="Salinity Dashboard API")

# ---------------------------------------------------------------------------
# CORS – allow the Next.js dev server (default port 3000) to call the API
# ---------------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Load CSV once at startup
# ---------------------------------------------------------------------------
CSV_PATH = Path(__file__).resolve().parent.parent / "Final__Data_Salinity.csv"

df = pd.read_csv(CSV_PATH)

# Normalise column names so the rest of the code uses snake_case
df = df.rename(columns={
    "Matram": "station_id",
    "Date": "timestamp",
    "Salinity": "salinity",
    "WL_Mean_3D_Lag": "water_level",
})

# Ensure timestamp is a proper datetime and sort
df["timestamp"] = pd.to_datetime(df["timestamp"])
df = df.sort_values(["station_id", "timestamp"])


# ---------------------------------------------------------------------------
# GET /api/stations
# Returns unique stations with their coordinates.
# ---------------------------------------------------------------------------
@app.get("/api/stations")
def get_stations():
    stations = (
        df.groupby("station_id")
        .agg(
            latitude=("latitude", "first"),
            longitude=("longitude", "first"),
        )
        .reset_index()
    )
    return stations.to_dict(orient="records")


# ---------------------------------------------------------------------------
# GET /api/data/{station_id}
# Returns time-series rows for a single station.
# ---------------------------------------------------------------------------
@app.get("/api/data/{station_id}")
def get_station_data(station_id: str):
    subset = df[df["station_id"] == station_id]
    if subset.empty:
        raise HTTPException(status_code=404, detail=f"Station '{station_id}' not found")

    result = subset[["timestamp", "salinity", "water_level"]].copy()
    result["timestamp"] = result["timestamp"].dt.strftime("%Y-%m-%d")
    return result.to_dict(orient="records")
