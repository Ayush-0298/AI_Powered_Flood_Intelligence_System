function RiskCard({ risk }) {
  const percentage = Math.round(risk.probability * 100);

  return (
    <div className="risk-card">
      <div>
        <p>Current Flood Risk</p>
        <h2>{risk.riskLevel}</h2>
      </div>

      <div>
        <strong>{percentage}%</strong>
        <span> flood probability</span>
      </div>

      <div>
        <p>Confidence: {risk.confidence}</p>
        <p>Rainfall: {risk.rainfall} mm</p>
        <p>River Level: {risk.riverLevel} m</p>
      </div>
    </div>
  );
}

export default RiskCard;