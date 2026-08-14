import RiskCard from "../components/RiskCard";
import { floodRisk } from "../data/mockData";

function Dashboard() {
  return (
    <div>
      <h1>Flood Intelligence Dashboard</h1>

      <p>
        Monitor flood risk, verified reports, shelters, and emergency
        assistance.
      </p>

      <RiskCard risk={floodRisk} />
    </div>
  );
}

export default Dashboard;