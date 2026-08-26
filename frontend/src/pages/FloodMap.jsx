import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  MapPin,
  Navigation,
  ShieldCheck,
  Users,
} from "lucide-react";

import RiskMap from "../components/RiskMap";
import {
  floodRisk,
  floodReports,
  shelters,
} from "../data/mockData";

function FloodMap() {
  const [filter, setFilter] = useState("ALL");

  const [selectedLocation, setSelectedLocation] = useState({
    type: "current",
    name: "Current monitored location",
    latitude: floodRisk.latitude,
    longitude: floodRisk.longitude,
    riskLevel: floodRisk.riskLevel,
    probability: floodRisk.probability,
    confidence: floodRisk.confidence,
  });

  const filteredReports = useMemo(() => {
    if (filter === "REPORTS") {
      return floodReports;
    }

    if (filter === "HIGH") {
      return floodReports.filter(
        (report) => report.severity === "HIGH"
      );
    }

    if (filter === "MODERATE") {
      return floodReports.filter(
        (report) => report.severity === "MODERATE"
      );
    }

    return floodReports;
  }, [filter]);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">GEOSPATIAL MONITORING</span>

          <h1>Flood Risk Map</h1>

          <p>
            Monitor predicted risk zones, verified flood reports,
            and emergency shelters.
          </p>
        </div>

        <div className="map-location-status">
          <Navigation size={15} />
          Location monitoring active
        </div>
      </div>

      {/* Filters */}
      <div className="map-controls">
        <div className="filter-group">
          <span>Display:</span>

          <button
            className={filter === "ALL" ? "filter active" : "filter"}
            onClick={() => setFilter("ALL")}
          >
            All
          </button>

          <button
            className={
              filter === "HIGH" ? "filter active" : "filter"
            }
            onClick={() => setFilter("HIGH")}
          >
            High Risk
          </button>

          <button
            className={
              filter === "MODERATE"
                ? "filter active"
                : "filter"
            }
            onClick={() => setFilter("MODERATE")}
          >
            Moderate
          </button>

          <button
            className={
              filter === "REPORTS"
                ? "filter active"
                : "filter"
            }
            onClick={() => setFilter("REPORTS")}
          >
            Reports
          </button>
        </div>

        <div className="map-status">
          <span className="status-dot"></span>
          Live monitoring
        </div>
      </div>

      {/* Map */}
      <section className="map-page-card">
        <RiskMap
          risk={floodRisk}
          reports={filteredReports}
          shelters={shelters}
        />
      </section>

      {/* Legend */}
      <section className="map-legend-panel">
        <div className="legend-item">
          <span className="legend-dot low"></span>
          <div>
            <strong>Low</strong>
            <small>Normal conditions</small>
          </div>
        </div>

        <div className="legend-item">
          <span className="legend-dot moderate"></span>
          <div>
            <strong>Moderate</strong>
            <small>Increased monitoring</small>
          </div>
        </div>

        <div className="legend-item">
          <span className="legend-dot high"></span>
          <div>
            <strong>High</strong>
            <small>Flood preparation advised</small>
          </div>
        </div>

        <div className="legend-item">
          <span className="legend-dot critical"></span>
          <div>
            <strong>Critical</strong>
            <small>Immediate official guidance</small>
          </div>
        </div>
      </section>

      {/* Information */}
      <section className="map-information-grid">
        <div className="panel selected-location-panel">
          <div className="panel-header">
            <div>
              <span className="eyebrow">SELECTED LOCATION</span>
              <h2>{selectedLocation.name}</h2>
            </div>

            <MapPin size={21} />
          </div>

          <div className="coordinates">
            <span>Latitude</span>
            <strong>
              {selectedLocation.latitude.toFixed(4)}
            </strong>

            <span>Longitude</span>
            <strong>
              {selectedLocation.longitude.toFixed(4)}
            </strong>
          </div>
        </div>

        <div className="panel location-risk-panel">
          <div className="panel-header">
            <div>
              <span className="eyebrow">RISK ASSESSMENT</span>
              <h2>Current Risk</h2>
            </div>

            <AlertTriangle size={21} />
          </div>

          <div className="location-risk-value">
            <strong>{selectedLocation.riskLevel}</strong>

            <span>
              {Math.round(selectedLocation.probability * 100)}%
              probability
            </span>
          </div>

          <div className="risk-details">
            <div>
              <ShieldCheck size={15} />
              Confidence: {selectedLocation.confidence}
            </div>

            <div>
              <CheckCircle2 size={15} />
              Model prediction available
            </div>
          </div>
        </div>
      </section>

      {/* Reports and shelters */}
      <section className="map-information-grid">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>Verified Reports</h2>
              <p>Community observations</p>
            </div>

            <Camera size={20} />
          </div>

          <div className="mini-stat">
            <strong>{filteredReports.length}</strong>
            <span>reports displayed</span>
          </div>

          <div className="mini-report-list">
            {filteredReports.map((report) => (
              <div className="mini-report" key={report.id}>
                <div
                  className={`severity-dot ${report.severity.toLowerCase()}`}
                ></div>

                <div>
                  <strong>{report.severity}</strong>
                  <p>{report.description}</p>
                </div>

                <span>
                  {Math.round(report.confidence * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>Nearby Shelters</h2>
              <p>Emergency resources</p>
            </div>

            <Users size={20} />
          </div>

          <div className="mini-report-list">
            {shelters.map((shelter) => (
              <div className="mini-report" key={shelter.id}>
                <div className="shelter-status-dot"></div>

                <div>
                  <strong>{shelter.name}</strong>
                  <p>
                    {shelter.availableCapacity} spaces available
                  </p>
                </div>

                <span>
                  {shelter.medicalSupport
                    ? "Medical"
                    : "Basic"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default FloodMap;