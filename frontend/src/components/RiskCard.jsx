import {
  CloudRain,
  Waves,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

function RiskCard({ risk }) {
  const percentage = Math.round(risk.probability * 100);

  return (
    <section className="risk-overview">
      <div className="risk-main-card">
        <div className="risk-card-header">
          <div>
            <span className="eyebrow">CURRENT FLOOD RISK</span>
            <h2>{risk.riskLevel}</h2>
            <p>{risk.location}</p>
          </div>

          <div className="risk-circle">
            <strong>{percentage}%</strong>
            <span>risk</span>
          </div>
        </div>

        <div className="risk-progress">
          <div
            className="risk-progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        <div className="risk-confidence">
          <ShieldCheck size={16} />
          Prediction confidence: {risk.confidence}
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-icon">
          <CloudRain size={22} />
        </div>

        <span>Rainfall</span>
        <strong>{risk.rainfall} mm</strong>
        <small>High intensity</small>
      </div>

      <div className="metric-card">
        <div className="metric-icon">
          <Waves size={22} />
        </div>

        <span>River Level</span>
        <strong>{risk.riverLevel} m</strong>
        <small>
          <TrendingUp size={14} /> Rising
        </small>
      </div>
    </section>
  );
}

export default RiskCard;