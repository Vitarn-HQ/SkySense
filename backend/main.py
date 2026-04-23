from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import random
import numpy as np

app = FastAPI(title="SkySense API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated aviation weather and telemetry system
class AviationSystem:
    def __init__(self):
        self.weather_stations = []
        self.aircraft = []
        self.alerts = []
        self.initialize_system()
    
    def initialize_system(self):
        """Initialize aviation telemetry system"""
        self.aircraft = [
            {
                "id": 1,
                "callsign": "N12345",
                "type": "Cessna 172",
                "origin": "KJFK",
                "destination": "KLAX",
                "altitude": 35000,
                "speed": 450,
                "status": "in-flight",
                "progress": 65
            },
            {
                "id": 2,
                "callsign": "N67890",
                "type": "Boeing 737",
                "origin": "KORD",
                "destination": "KATL",
                "altitude": 38000,
                "speed": 520,
                "status": "in-flight",
                "progress": 42
            },
            {
                "id": 3,
                "callsign": "N24680",
                "type": "Airbus A320",
                "origin": "EGLL",
                "destination": "KJFK",
                "altitude": 41000,
                "speed": 480,
                "status": "in-flight",
                "progress": 78
            },
            {
                "id": 4,
                "callsign": "N13579",
                "type": "Cirrus SR22",
                "origin": "KSEA",
                "destination": "KSFO",
                "altitude": 15000,
                "speed": 180,
                "status": "grounded",
                "progress": 0
            }
        ]
        
        self.alerts = [
            {
                "id": 1,
                "title": "Severe Turbulence Warning",
                "description": "Moderate to severe turbulence reported at FL350 over sector 4",
                "severity": "high",
                "time": "10:45 UTC"
            },
            {
                "id": 2,
                "title": "Icing Conditions",
                "description": "Light rime icing possible above FL250 in northern sectors",
                "severity": "medium",
                "time": "11:00 UTC"
            },
            {
                "id": 3,
                "title": "Reduced Visibility",
                "description": "Visibility reduced to 4nm due to fog in coastal areas",
                "severity": "medium",
                "time": "10:30 UTC"
            }
        ]
    
    def get_weather_data(self, location):
        """
        Get weather data for location.
        In production, this would:
        - Query aviation weather databases (METAR/TAF)
        - Integrate with NOAA/FAA systems
        - Provide real-time satellite data
        - Include radar imagery
        """
        return {
            "location": location,
            "wind_speed": random.randint(5, 25),
            "wind_direction": random.randint(0, 360),
            "visibility": random.randint(5, 50),
            "cloud_cover": random.randint(0, 100),
            "temperature": random.randint(-10, 35),
            "pressure": random.randint(980, 1030),
            "dew_point": random.randint(-15, 25),
            "precipitation": random.choice(["None", "Light", "Moderate", "Heavy"]),
            "turbulence": random.choice(["None", "Light", "Moderate", "Severe"]),
            "icing": random.choice(["None", "Light", "Moderate"])
        }

aviation = AviationSystem()

@app.get("/")
async def root():
    return {"message": "SkySense API - Aviation Weather & Telemetry Control Center"}

@app.get("/weather")
async def get_weather():
    """
    Get current weather conditions.
    In production, this would:
    - Fetch METAR reports
    - Include TAF forecasts
    - Provide SIGMETs
    - Show radar data
    """
    return aviation.get_weather_data("KJFK")

@app.get("/aircraft")
async def get_aircraft():
    """
    Get all tracked aircraft.
    In production, this would:
    - Query ADS-B transponders
    - Integrate with flight tracking systems
    - Provide real-time telemetry
    - Include flight plan data
    """
    return aviation.aircraft

@app.get("/aircraft/{aircraft_id}")
async def get_aircraft_telemetry(aircraft_id: int):
    """
    Get detailed telemetry for specific aircraft.
    In production, this would:
    - Provide real-time position
    - Include fuel status
    - Show engine parameters
    - Provide navigation data
    """
    aircraft = next((ac for ac in aviation.aircraft if ac["id"] == aircraft_id), None)
    if not aircraft:
        raise HTTPException(status_code=404, detail="Aircraft not found")
    
    return {
        **aircraft,
        "telemetry": {
            "latitude": random.uniform(30, 45),
            "longitude": random.uniform(-120, -70),
            "ground_speed": random.randint(400, 550),
            "heading": random.randint(0, 360),
            "vertical_speed": random.randint(-2000, 2000),
            "fuel_remaining": random.randint(20, 100),
            "engine_1_temp": random.randint(400, 500),
            "engine_2_temp": random.randint(400, 500)
        }
    }

@app.get("/alerts")
async def get_alerts():
    """
    Get active weather alerts.
    In production, this would:
    - Fetch SIGMETs and AIRMETs
    - Include NOTAMs
    - Show TAF amendments
    - Provide radar alerts
    """
    return aviation.alerts

@app.post("/flight-plan")
async def submit_flight_plan():
    """
    Submit flight plan for approval.
    In production, this would:
    - Validate flight plan
    - Check airspace restrictions
    - Calculate fuel requirements
    - Provide routing suggestions
    """
    return {
        "status": "submitted",
        "flight_plan_id": f"FP-{int(time.time())}",
        "estimated_approval": "15 minutes",
        "routing": "FILED"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8010)
