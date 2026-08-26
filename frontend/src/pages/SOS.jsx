import { useState } from "react";
import { MapPin, AlertTriangle, Users, Send, CheckCircle } from "lucide-react";
import { createSOS } from "../services/api";

function SOS() {
  const [form, setForm] = useState({
    latitude: "",
    longitude: "",
    people_count: 1,
    children_count: 0,
    elderly_count: 0,
    water_rising: false,
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const getLocation = () => {
    setError("");

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          latitude: position.coords.latitude.toFixed(6),
          longitude: position.coords.longitude.toFixed(6),
        }));

        setLocationLoading(false);
      },
      () => {
        setError(
          "Unable to get your location. Please allow location access and try again."
        );
        setLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      }
    );
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setResult(null);

    if (!form.latitude || !form.longitude) {
      setError("Please get your current location before sending SOS.");
      return;
    }

    if (Number(form.people_count) < 1) {
      setError("At least one affected person is required.");
      return;
    }

    try {
      setLoading(true);

      const response = await createSOS({
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        people_count: Number(form.people_count),
        children_count: Number(form.children_count),
        elderly_count: Number(form.elderly_count),
        water_rising: Boolean(form.water_rising),
        description: form.description.trim(),
      });

      setResult(response);
    } catch (err) {
      setError(
        err?.message ||
          "Unable to send SOS. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="page-container sos-page">
        <div className="sos-success-card">
          <div className="sos-success-icon">
            <CheckCircle size={52} />
          </div>

          <h1>SOS Request Sent</h1>

          <p className="sos-success-message">
            Your emergency request has been submitted successfully.
            Emergency authorities can now respond to your request.
          </p>

          <div className="sos-result-grid">
            <div>
              <span>SOS ID</span>
              <strong>{result.sos_id || "Pending"}</strong>
            </div>

            <div>
              <span>Priority</span>
              <strong>{result.priority || "PENDING"}</strong>
            </div>

            <div>
              <span>Status</span>
              <strong>{result.status || "PENDING"}</strong>
            </div>
          </div>

          <button
            className="secondary-button"
            onClick={() => {
              setResult(null);
              setError("");
            }}
          >
            Send Another SOS
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container sos-page">
      <div className="sos-header">
        <div>
          <div className="sos-title-row">
            <AlertTriangle size={32} />
            <h1>Emergency SOS</h1>
          </div>

          <p>
            Send an emergency flood assistance request to the response team.
          </p>
        </div>
      </div>

      <div className="sos-warning">
        <AlertTriangle size={22} />
        <div>
          <strong>Use SOS only during an emergency</strong>
          <span>
            Your location and emergency information will be shared with the
            flood response system.
          </span>
        </div>
      </div>

      <form className="sos-form" onSubmit={handleSubmit}>
        <section className="sos-card">
          <div className="sos-card-title">
            <MapPin size={22} />
            <div>
              <h2>Your Location</h2>
              <p>Location is required for emergency response.</p>
            </div>
          </div>

          <button
            type="button"
            className="location-button"
            onClick={getLocation}
            disabled={locationLoading}
          >
            <MapPin size={18} />
            {locationLoading ? "Getting Location..." : "Get Current Location"}
          </button>

          <div className="location-grid">
            <div className="form-field">
              <label>Latitude</label>
              <input
                type="text"
                name="latitude"
                value={form.latitude}
                onChange={handleChange}
                placeholder="23.2599"
                readOnly
              />
            </div>

            <div className="form-field">
              <label>Longitude</label>
              <input
                type="text"
                name="longitude"
                value={form.longitude}
                onChange={handleChange}
                placeholder="77.4126"
                readOnly
              />
            </div>
          </div>
        </section>

        <section className="sos-card">
          <div className="sos-card-title">
            <Users size={22} />
            <div>
              <h2>People Affected</h2>
              <p>Tell responders how many people need assistance.</p>
            </div>
          </div>

          <div className="people-grid">
            <div className="form-field">
              <label>Total People</label>
              <input
                type="number"
                name="people_count"
                min="1"
                value={form.people_count}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Children</label>
              <input
                type="number"
                name="children_count"
                min="0"
                value={form.children_count}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Elderly</label>
              <input
                type="number"
                name="elderly_count"
                min="0"
                value={form.elderly_count}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        <section className="sos-card">
          <div className="sos-card-title">
            <AlertTriangle size={22} />
            <div>
              <h2>Emergency Conditions</h2>
              <p>Provide information that can help responders prioritize.</p>
            </div>
          </div>

          <label className="checkbox-field">
            <input
              type="checkbox"
              name="water_rising"
              checked={form.water_rising}
              onChange={handleChange}
            />
            <span>
              <strong>Water is currently rising</strong>
              <small>This may increase emergency priority.</small>
            </span>
          </label>

          <div className="form-field">
            <label>Emergency Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe your situation, for example: Water has entered our house and we cannot leave safely."
              rows="5"
            />
          </div>
        </section>

        {error && (
          <div className="sos-error">
            <AlertTriangle size={20} />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          className="sos-submit-button"
          disabled={loading}
        >
          <Send size={22} />
          {loading ? "Sending SOS..." : "SEND EMERGENCY SOS"}
        </button>
      </form>
    </div>
  );
}

export default SOS;