import RiskCard from "../components/RiskCard";
import RiskMap from "../components/RiskMap";
import ShelterCard from "../components/ShelterCard";
import SOSButton from "../components/SOSButton";

import {
  floodRisk,
  floodReports,
  shelters,
} from "../data/mockData";

function Dashboard() {
  const verifiedReports = floodReports.filter(
    (report) => report.verified
  );

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">LIVE MONITORING</span>

          <h1>Flood Risk Dashboard</h1>

          <p>
            Monitor environmental conditions, flood reports,
            and emergency resources.
          </p>
        </div>

        <div className="last-updated">
          Last updated
          <strong>{floodRisk.updatedAt}</strong>
        </div>
      </div>

      <RiskCard risk={floodRisk} />

      <section className="map-section">
        <div className="section-header">
          <div>
            <h2>Flood Risk Map</h2>
            <p>
              Current risk zones and verified community reports
            </p>
          </div>

          <div className="map-legend">
            <span>
              <i className="legend-dot low"></i>
              Low
            </span>

            <span>
              <i className="legend-dot moderate"></i>
              Moderate
            </span>

            <span>
              <i className="legend-dot high"></i>
              High
            </span>

            <span>
              <i className="legend-dot critical"></i>
              Critical
            </span>
          </div>
        </div>

        <RiskMap
          risk={floodRisk}
          reports={floodReports}
          shelters={shelters}
        />
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>Verified Reports</h2>
              <p>Recent community observations</p>
            </div>

            <span className="count-badge">
              {verifiedReports.length}
            </span>
          </div>

          <div className="report-list">
            {verifiedReports.map((report) => (
              <div className="report-item" key={report.id}>
                <div
                  className={`severity-dot ${report.severity.toLowerCase()}`}
                ></div>

                <div>
                  <strong>{report.severity} flood report</strong>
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
              <h2>Emergency Assistance</h2>
              <p>Need help during flooding?</p>
            </div>
          </div>

          <SOSButton />

          <div className="safety-note">
            <strong>Important</strong>
            <p>
              Follow official emergency instructions and avoid
              entering moving floodwater.
            </p>
          </div>
        </div>
      </section>

      <section className="panel shelters-panel">
        <div className="panel-header">
          <div>
            <h2>Nearby Shelters</h2>
            <p>Available emergency shelters in the monitored area</p>
          </div>
        </div>

        <div className="shelter-list">
          {shelters.map((shelter) => (
            <ShelterCard
              key={shelter.id}
              shelter={shelter}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;