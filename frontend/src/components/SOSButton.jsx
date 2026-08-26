import { ShieldAlert } from "lucide-react";

function SOSButton() {
  return (
    <button className="sos-button">
      <ShieldAlert size={22} />

      <div>
        <strong>Emergency SOS</strong>
        <span>Request immediate assistance</span>
      </div>
    </button>
  );
}

export default SOSButton;