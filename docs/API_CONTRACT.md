# AI_Powered_Flood_Intelligence_System - API Contract

**Version:** 1.0  
**Status:** Development

---

## 1. Purpose

This file defines the minimum communication rules between
Frontend, Backend, ML, Computer Vision, and AI Agent.

All team members must follow these endpoint names and
response structures during development.

If a structure needs to change, inform the affected team
member before changing it.

---

# 2. Base URL

Development:

```text
http://localhost:8000


# Standard Response

## Success
{
    "success": true,
    "data":{}
}
## Error
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description"
  }
}


# API-1: Flood Risk Prediction

## Endpoint

POST /api/flood/predict
## Request
{
  "latitude": 23.2599,
  "longitude": 77.4126,
  "rainfall": 120,
  "rainfall_intensity": 35,
  "river_level": 5.8,
  "temperature": 27,
  "humidity": 85,
  "elevation": 480
}

## Response
{
  "success": true,
  "data": {
    "latitude": 23.2599,
    "longitude": 77.4126,
    "probability": 0.84,
    "risk_level": "HIGH",
    "confidence": 0.88
  }
}
 ### Risk levels:
 LOW
 MODERATE 
 HIGH
 CRITICAL
 
 ### Risk Level Thresholds

LOW       : 0.00 <= probability < 0.25
MODERATE  : 0.25 <= probability < 0.50
HIGH      : 0.50 <= probability < 0.75
CRITICAL  : 0.75 <= probability <= 1.00

 # API-2: Get Location Risk

 ## Endpoint
 GET /api/risk/{latitude}/{longitude}
 ex-
 GET /api/risk/23.2599/77.4126

 ## Response
 {
  "success": true,
  "data": {
    "latitude": 23.2599,
    "longitude": 77.4126,
    "probability": 0.84,
    "risk_level": "HIGH",
    "confidence": 0.88,
    "updated_at": "2026-08-13T10:00:00Z"
  }
}

# API-3A: Upload Image

## Endpoint
POST /api/upload

## Request
Content-Type: multipart/form-data

Field:
image

## Response
{
  "success": true,
  "data": {
    "image_url": "/uploads/report_001.jpg"
  }
}

# API-3: Submit Flood Report

## Endpoint
POST /api/reports

## Request
{
  "latitude": 23.2601,
  "longitude": 77.4130,
  "description": "Water has entered the road",
  "water_depth": 0.5,
  "image_url": "/uploads/report_001.jpg"
}

## Response
{
  "success": true,
  "data": {
    "report_id": "RPT-001",
    "status": "PENDING"
  }
}
 ### Report Status:
 PENDING
 VERIFIED
 REJECTED

 # API-4: Get Flood Reports

 ## Endpoint
 GET /api/reports

 ## Response
 {
  "success": true,
  "data": [
    {
      "report_id": "RPT-001",
      "latitude": 23.2601,
      "longitude": 77.4130,
      "description": "Water has entered the road",
      "water_depth": 0.5,
      "severity": "HIGH",
      "verified": true,
      "confidence": 0.91,
      "timestamp": "2026-08-13T10:30:00Z"
    }
  ]
}

# API-5: Flood Image Verification

## Endpoint
POST /api/vision/verify
## Request
Content type:
multipart/form-data
Field:
image

## Response
{
  "success": true,
  "data": {
    "flood_detected": true,
    "severity": "HIGH",
    "road_affected": true,
    "confidence": 0.91
  }
}
### Severity:
LOW
MODERATE
HIGH CRITICAL

### Severity Definition

LOW       : Minor water accumulation
MODERATE  : Water affecting roads or pathways
HIGH      : Significant flooding affecting vehicles or buildings
CRITICAL  : Severe flooding posing danger to life or major infrastructure

Severity is determined by the Computer Vision model.
Confidence represents the model's certainty and must be between 0.0 and 1.0.

# API-6: Get Nearby Shelters

## Endpoint
GET /api/shelters
## Query Parameters
latitude
longitude
radius
ex- GET /api/shelters?
latitude=23.2599&longitude=77.4126&radius=10

## Response

{
  "success": true,
  "data": [
    {
      "shelter_id": "SH-001",
      "name": "Community Shelter A",
      "latitude": 23.2610,
      "longitude": 77.4150,
      "capacity": 200,
      "available_capacity": 54,
      "medical_support": true,
      "food_available": true,
      "water_available": true
    }
  ]
}

# API-7: Create SOS

## Endpoint
POST /api/sos

## Request

{
  "latitude": 23.2601,
  "longitude": 77.4130,
  "people_count": 5,
  "children_count": 2,
  "elderly_count": 1,
  "water_rising": true,
  "description": "Water entering house"
}

## Response

{
  "success": true,
  "data": {
    "sos_id": "SOS-001",
    "priority": "HIGH",
    "status": "ACTIVE"
  }
}
### Priority:
LOW 
MEDIUM
HIGH
CRITICAL

# API-8: Get SOS Requests

## Endpoint
GET /api/sos

## Response

{
  "success": true,
  "data": [
    {
      "sos_id": "SOS-001",
      "latitude": 23.2601,
      "longitude": 77.4130,
      "people_count": 5,
      "children_count": 2,
      "elderly_count": 1,
      "water_rising": true,
      "priority": "HIGH",
      "status": "ACTIVE",
      "created_at": "2026-08-13T10:35:00Z"
    }
  ]
}

# API-9: Update SOS

## Endpoint
PATCH /api/sos/{sos_id}
ex- PATCH /api/sos/SOS-001

## Request
{
  "status": "ASSIGNED"
}

## Response 
{
  "success": true,
  "data": {
    "sos_id": "SOS-001",
    "status": "ASSIGNED"
  }
}
### SOS Status:
ACTIVE
ASSIGNED
RESOLVED
CANCELLED


# API-10: AI Emergency Assistant

## Endpoint
POST /api/agent/chat

## Request
{
  "message": "What is the flood risk in my area?",
  "latitude": 23.2599,
  "longitude": 77.4126
}

## Response
{
  "success": true,
  "data": {
    "message": "The current flood risk in your location is HIGH. The estimated flood probability is 84%."
  }
}

The AI Agent can use:

get_flood_risk
get_location_risk
get_nearby_shelters
get_verified_reports
create_sos

# AI Agent Tool Mapping

get_flood_risk
-> POST /api/flood/predict

get_location_risk
-> GET /api/risk/{latitude}/{longitude}

get_nearby_shelters
-> GET /api/shelters

get_verified_reports
-> GET /api/reports

create_sos
-> POST /api/sos

# AI Agent Rules

The AI Agent must retrieve data from APIs before responding.

The AI Agent must not generate:
- flood probabilities
- shelter availability
- SOS status
- report verification status

If data is unavailable, the AI Agent must inform the user that the information is unavailable.

All numerical values returned by the AI Agent must originate from API responses.


The AI Agent must not invent:

Flood probabilities
Shelter availability
SOS status
Citizen reports
Emergency response status

# Naming Convention
use snake_case for API fields.

#Probability and Confidence:

Probability and confidence must be numbers between 0.0 and 1.0.

Example:
{
  "probability": 0.84,
  "confidence": 0.91
}

Mock Data:

During development, team members can use mock responses.
Example:
{
  "success": true,
  "data": {
    "probability": 0.84,
    "risk_level": "HIGH",
    "confidence": 0.88
  }
}
Mock data can later be replaced with the real ML/backend/model.

# Validation Rules

latitude:
-90 <= latitude <= 90

longitude:
-180 <= longitude <= 180

probability:
0.0 <= probability <= 1.0

confidence:
0.0 <= confidence <= 1.0

rainfall:
rainfall >= 0

rainfall_intensity:
rainfall_intensity >= 0

river_level:
river_level >= 0

temperature:
-100 <= temperature <= 100

humidity:
0 <= humidity <= 100

elevation:
elevation >= -500

water_depth:
water_depth >= 0

people_count:
people_count >= 1

children_count:
children_count >= 0

elderly_count:
elderly_count >= 0

radius:
radius > 0

children_count must not exceed people_count
elderly_count must not exceed people_count


# Team Responsibilities

Member 1 - ML
Responsible for:
Flood dataset
Data preprocessing
Feature engineering
Flood prediction model
Risk classification
Model evaluation
ML inference
ML output:
probability
risk_level
confidence

Member 2 - Computer Vision + AI Agent
Responsible for:
Flood image dataset
Image preprocessing
Computer vision model
Flood image verification
Severity estimation
AI Agent
Agent tools

Member 3 - Backend + Database
Responsible for:
FastAPI
API implementation
Database
API validation
ML integration
Computer vision integration
Reports
Shelters
SOS
Backend integration

Member 4 - Frontend
Responsible for:
Citizen interface
Authority dashboard
Flood map
Risk display
Citizen reports
Shelter display
SOS interface
AI assistant interface
Integration Rule


First integration target:
POST /api/flood/predict
Expected flow:
Frontend
    |
    v
FastAPI Backend
    |
    v
ML Model
    |
    v
Prediction
    |
    v
FastAPI Backend
    |
    v
Frontend
API Documentation
FastAPI automatically provides:
http://localhost:8000/docs
and:
http://localhost:8000/redoc
The backend implementation should follow the endpoint and request/response structures defined in this document.
API Change Rule
Do not silently change:
Endpoint names
HTTP methods
Request field names
Response field names
Data types
Status values
If a change is required:
Inform affected team members.
Update this file.
Update the backend.
Update the affected client/model.
Test the integration.
End of API Contract