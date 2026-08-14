
import {
  MapContainer,
  TileLayer,
  Circle,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "./leafletConfig";
function RiskMap({ risk, reports, shelters }) {
  const center = [risk.latitude, risk.longitude];

  return (
    <div className="map-wrapper">
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={true}
        className="risk-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* High-risk zone */}
        <Circle
          center={center}
          radius={1800}
          pathOptions={{
            color: "#dc2626",
            fillColor: "#ef4444",
            fillOpacity: 0.18,
          }}
        >
          <Popup>
            <strong>High Flood Risk</strong>
            <br />
            Probability: {Math.round(risk.probability * 100)}%
          </Popup>
        </Circle>

        {/* User location */}
        <Marker position={center}>
          <Popup>
            <strong>Your monitored location</strong>
            <br />
            Risk: {risk.riskLevel}
          </Popup>
        </Marker>

        {/* Citizen reports */}
        {reports.map((report) => (
          <Marker
            key={report.id}
            position={[report.latitude, report.longitude]}
          >
            <Popup>
              <strong>Flood Report</strong>
              <br />
              Severity: {report.severity}
              <br />
              Verified: {report.verified ? "Yes" : "No"}
              <br />
              Confidence: {Math.round(report.confidence * 100)}%
            </Popup>
          </Marker>
        ))}

        {/* Shelters */}
        {shelters.map((shelter) => (
          <Marker
            key={shelter.id}
            position={[shelter.latitude, shelter.longitude]}
          >
            <Popup>
              <strong>{shelter.name}</strong>
              <br />
              Available: {shelter.availableCapacity}
              <br />
              Medical support:{" "}
              {shelter.medicalSupport ? "Available" : "Unavailable"}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default RiskMap;