import { useMemo, useState } from "react";
import {
  MapPin,
  Navigation,
  Users,
  HeartPulse,
  ShieldCheck,
  Phone,
  Search,
  Building2,
  LocateFixed,
} from "lucide-react";

import { shelters } from "../data/mockData";

function Shelters() {
  const [search, setSearch] = useState("");
  const [medicalOnly, setMedicalOnly] = useState(false);
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState("");

  const filteredShelters = useMemo(() => {
    return shelters.filter((shelter) => {
      const matchesSearch =
        shelter.name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        shelter.address
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesMedical =
        !medicalOnly || shelter.medicalSupport;

      return matchesSearch && matchesMedical;
    });
  }, [search, medicalOnly]);

  function detectLocation() {
    if (!navigator.geolocation) {
      setLocationError(
        "Geolocation is not supported by this browser."
      );
      return;
    }

    setLocationLoading(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setLocationLoading(false);
      },
      () => {
        setLocationError(
          "Unable to detect your location. Please allow location access."
        );
        setLocationLoading(false);
      }
    );
  }

  function openDirections(shelter) {
    if (!shelter.latitude || !shelter.longitude) {
      return;
    }

    const url = `https://www.google.com/maps/dir/?api=1&destination=${shelter.latitude},${shelter.longitude}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="page shelters-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <span className="eyebrow">EMERGENCY RESPONSE</span>

          <h1>Emergency Shelters</h1>

          <p>
            Find nearby emergency shelters and available
            support during flood conditions.
          </p>
        </div>

        <div className="map-location-status">
          <ShieldCheck size={16} />
          Verified emergency resources
        </div>
      </div>

      {/* Location card */}
      <section className="shelter-location-card">

        <div className="shelter-location-info">
          <div className="shelter-icon">
            <LocateFixed size={22} />
          </div>

          <div>
            <span className="eyebrow">YOUR LOCATION</span>

            <h2>
              {location
                ? "Location detected"
                : "Find shelters near you"}
            </h2>

            {location ? (
              <p>
                {location.latitude.toFixed(5)},{" "}
                {location.longitude.toFixed(5)}
              </p>
            ) : (
              <p>
                Allow location access to find the most
                relevant emergency shelters.
              </p>
            )}
          </div>
        </div>

        <button
          className="primary-action-button"
          onClick={detectLocation}
          disabled={locationLoading}
        >
          <Navigation size={17} />

          {locationLoading
            ? "Detecting..."
            : "Use my location"}
        </button>
      </section>

      {locationError && (
        <div className="shelter-error">
          <MapPin size={17} />
          {locationError}
        </div>
      )}

      {/* Search and filters */}
      <section className="shelter-controls">

        <div className="shelter-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search shelters..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>

        <label className="shelter-filter">
          <input
            type="checkbox"
            checked={medicalOnly}
            onChange={(event) =>
              setMedicalOnly(event.target.checked)
            }
          />

          <HeartPulse size={17} />

          Medical support
        </label>
      </section>

      {/* Shelter summary */}
      <div className="shelter-summary">
        <div>
          <span className="eyebrow">
            AVAILABLE RESOURCES
          </span>

          <h2>
            Nearby Shelters
          </h2>

          <p>
            {filteredShelters.length} shelter
            {filteredShelters.length !== 1 ? "s" : ""} found
          </p>
        </div>

        <div className="shelter-summary-stat">
          <Building2 size={20} />

          <div>
            <strong>
              {filteredShelters.reduce(
                (total, shelter) =>
                  total + (shelter.availableCapacity || 0),
                0
              )}
            </strong>

            <span>available spaces</span>
          </div>
        </div>
      </div>

      {/* Shelter cards */}
      {filteredShelters.length > 0 ? (
        <section className="shelter-grid">

          {filteredShelters.map((shelter) => (
            <article
              className="shelter-card"
              key={shelter.id}
            >

              <div className="shelter-card-header">

                <div className="shelter-card-icon">
                  <Building2 size={21} />
                </div>

                <div className="shelter-status">
                  <span className="status-dot"></span>
                  Available
                </div>

              </div>

              <h3>{shelter.name}</h3>

              {shelter.address && (
                <p className="shelter-address">
                  <MapPin size={15} />
                  {shelter.address}
                </p>
              )}

              <div className="shelter-stats">

                <div className="shelter-stat">
                  <Users size={17} />

                  <div>
                    <span>Available</span>

                    <strong>
                      {shelter.availableCapacity ?? 0}
                    </strong>
                  </div>
                </div>

                <div className="shelter-stat">
                  <Users size={17} />

                  <div>
                    <span>Capacity</span>

                    <strong>
                      {shelter.capacity ?? "—"}
                    </strong>
                  </div>
                </div>

              </div>

              <div className="shelter-services">

                {shelter.medicalSupport && (
                  <span className="service-badge medical">
                    <HeartPulse size={14} />
                    Medical support
                  </span>
                )}

                <span className="service-badge">
                  <ShieldCheck size={14} />
                  Emergency shelter
                </span>

              </div>

              <div className="shelter-card-actions">

                <button
                  className="shelter-direction-button"
                  onClick={() =>
                    openDirections(shelter)
                  }
                >
                  <Navigation size={16} />
                  Directions
                </button>

                {shelter.phone && (
                  <a
                    className="shelter-phone-button"
                    href={`tel:${shelter.phone}`}
                  >
                    <Phone size={16} />
                    Call
                  </a>
                )}

              </div>

            </article>
          ))}

        </section>
      ) : (
        <div className="shelter-empty">
          <Building2 size={32} />

          <h3>No shelters found</h3>

          <p>
            Try changing your search or removing the
            medical support filter.
          </p>
        </div>
      )}

      {/* Safety notice */}
      <section className="shelter-safety">
        <ShieldCheck size={20} />

        <div>
          <strong>Emergency safety</strong>

          <p>
            Shelter availability can change during a flood.
            Follow instructions from local authorities and
            emergency responders.
          </p>
        </div>
      </section>

    </div>
  );
}

export default Shelters;