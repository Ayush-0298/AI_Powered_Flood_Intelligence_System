import { MapPin, Users, HeartPulse } from "lucide-react";

function ShelterCard({ shelter }) {
  return (
    <div className="shelter-card">
      <div className="shelter-icon">
        <MapPin size={20} />
      </div>

      <div className="shelter-info">
        <h3>{shelter.name}</h3>

        <div className="shelter-meta">
          <span>
            <Users size={14} />
            {shelter.availableCapacity} spaces
          </span>

          <span>
            <HeartPulse size={14} />
            {shelter.medicalSupport ? "Medical" : "No medical"}
          </span>
        </div>
      </div>

      <button className="secondary-button">
        View
      </button>
    </div>
  );
}

export default ShelterCard;