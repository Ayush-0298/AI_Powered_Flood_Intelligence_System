import { useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  ImagePlus,
  Loader2,
  MapPin,
  ShieldAlert,
  Upload,
  X,
} from "lucide-react";

function ReportFlood() {
  const fileInputRef = useRef(null);

  const [image, setImage] = useState(null);

  const [location, setLocation] = useState({
    latitude: "",
    longitude: "",
  });

  const [waterDepth, setWaterDepth] = useState("");
  const [description, setDescription] = useState("");

  const [locationLoading, setLocationLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setImage({
      file,
      previewUrl,
      name: file.name,
      size: file.size,
    });
  };

  const removeImage = () => {
    if (image?.previewUrl) {
      URL.revokeObjectURL(image.previewUrl);
    }

    setImage(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude.toFixed(6),
          longitude: position.coords.longitude.toFixed(6),
        });

        setLocationLoading(false);
      },
      () => {
        setLocationLoading(false);

        alert(
          "Unable to get your location. Please allow location access or enter the coordinates manually."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!image) {
      alert("Please upload an image of the flood situation.");
      return;
    }

    if (!location.latitude || !location.longitude) {
      alert("Please provide your location.");
      return;
    }

    setSubmitting(true);

    // Temporary mock submission.
    // Later this will become the real POST /api/reports request.

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setSubmitting(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    removeImage();

    setLocation({
      latitude: "",
      longitude: "",
    });

    setWaterDepth("");
    setDescription("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="page report-page">
        <div className="report-success">
          <div className="success-icon">
            <CheckCircle2 size={42} />
          </div>

          <span className="eyebrow">REPORT RECEIVED</span>

          <h1>Flood report submitted</h1>

          <p>
            Thank you for helping improve local flood awareness.
            Your report has been added to the verification queue.
          </p>

          <div className="verification-status">
            <div className="verification-icon">
              <Loader2 size={20} />
            </div>

            <div>
              <strong>AI verification pending</strong>

              <span>
                The submitted image will be analyzed by the flood
                verification system.
              </span>
            </div>
          </div>

          <div className="success-actions">
            <button
              className="primary-button"
              onClick={resetForm}
            >
              Submit another report
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page report-page">

      {/* Header */}
      <div className="report-hero">
        <div className="report-hero-content">
          <div className="report-title-row">
            <div className="report-header-icon">
              <Camera size={23} />
            </div>

            <div>
              <span className="eyebrow">
                COMMUNITY REPORTING
              </span>

              <h1>Report a Flood Situation</h1>
            </div>
          </div>

          <p>
            Share real-world flood conditions to help improve
            local situational awareness and emergency response.
          </p>
        </div>

        <div className="live-badge">
          <span></span>
          Live reporting
        </div>
      </div>

      <div className="report-layout">

        {/* Main form */}
        <form
          className="report-form"
          onSubmit={handleSubmit}
        >

          {/* 1. Evidence */}
          <section className="form-section evidence-section">

            <div className="form-step-number">
              01
            </div>

            <div className="form-section-header">
              <div>
                <span className="form-step-label">
                  STEP 1
                </span>

                <h2>Upload Flood Evidence</h2>

                <p>
                  Upload a clear photo showing the current flood
                  condition.
                </p>
              </div>

              <ImagePlus size={20} />
            </div>

            {!image ? (
              <button
                type="button"
                className="upload-zone"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="upload-icon">
                  <Upload size={27} />
                </div>

                <strong>Upload flood image</strong>

                <span>
                  Click to select JPG, JPEG, or PNG
                </span>

                <small>
                  Clear images improve AI verification accuracy
                </small>

                <div className="upload-button">
                  Choose Image
                </div>
              </button>
            ) : (
              <div className="image-preview-container">

                <div className="image-preview-wrapper">
                  <img
                    src={image.previewUrl}
                    alt="Flood report preview"
                    className="report-image-preview"
                  />

                  <div className="image-analysis-badge">
                    <span></span>
                    Ready for AI analysis
                  </div>
                </div>

                <div className="image-preview-info">
                  <div>
                    <strong>{image.name}</strong>

                    <span>
                      {Math.round(image.size / 1024)} KB
                    </span>
                  </div>

                  <button
                    type="button"
                    className="remove-image-button"
                    onClick={removeImage}
                    aria-label="Remove image"
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleImageChange}
              hidden
            />
          </section>

          {/* 2. Location */}
          <section className="form-section">

            <div className="form-step-number">
              02
            </div>

            <div className="form-section-header">
              <div>
                <span className="form-step-label">
                  STEP 2
                </span>

                <h2>Report Location</h2>

                <p>
                  Tell us where the flood condition was observed.
                </p>
              </div>

              <MapPin size={20} />
            </div>

            <div className="location-grid">

              <div className="input-group">
                <label htmlFor="latitude">
                  Latitude
                </label>

                <input
                  id="latitude"
                  type="text"
                  value={location.latitude}
                  onChange={(event) =>
                    setLocation({
                      ...location,
                      latitude: event.target.value,
                    })
                  }
                  placeholder="23.259900"
                />
              </div>

              <div className="input-group">
                <label htmlFor="longitude">
                  Longitude
                </label>

                <input
                  id="longitude"
                  type="text"
                  value={location.longitude}
                  onChange={(event) =>
                    setLocation({
                      ...location,
                      longitude: event.target.value,
                    })
                  }
                  placeholder="77.412600"
                />
              </div>

            </div>

            <button
              type="button"
              className="location-button"
              onClick={getLocation}
              disabled={locationLoading}
            >
              {locationLoading ? (
                <>
                  <Loader2 size={16} className="spin" />
                  Detecting location...
                </>
              ) : (
                <>
                  <MapPin size={16} />
                  Detect my current location
                </>
              )}
            </button>

            <div className="location-status">
              <span className="location-status-dot"></span>

              <span>
                Location will be used to place this report on
                the flood intelligence map.
              </span>
            </div>
          </section>

          {/* 3. Water conditions */}
          <section className="form-section">

            <div className="form-step-number">
              03
            </div>

            <div className="form-section-header">
              <div>
                <span className="form-step-label">
                  STEP 3
                </span>

                <h2>Water Conditions</h2>

                <p>
                  Provide an approximate water depth if it can be
                  safely estimated.
                </p>
              </div>
            </div>

            <div className="water-depth-input">

              <div className="input-group">
                <label htmlFor="waterDepth">
                  Estimated water depth
                </label>

                <div className="input-with-unit">
                  <input
                    id="waterDepth"
                    type="number"
                    min="0"
                    max="20"
                    step="0.1"
                    value={waterDepth}
                    onChange={(event) =>
                      setWaterDepth(event.target.value)
                    }
                    placeholder="0.5"
                  />

                  <span>meters</span>
                </div>
              </div>

              <div className="depth-hint">
                <strong>Example</strong>
                <span>
                  0.3–0.5 m = shallow flooding
                </span>
              </div>

            </div>
          </section>

          {/* 4. Description */}
          <section className="form-section">

            <div className="form-step-number">
              04
            </div>

            <div className="form-section-header">
              <div>
                <span className="form-step-label">
                  STEP 4
                </span>

                <h2>Describe the Situation</h2>

                <p>
                  Describe what you can safely observe.
                </p>
              </div>
            </div>

            <div className="input-group">

              <label htmlFor="description">
                Situation description
              </label>

              <textarea
                id="description"
                rows="6"
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                placeholder="Example: Water has covered the road and vehicles are unable to pass. Water is approximately 0.5 meters deep..."
              />

              <div className="character-hint">
                {description.length} characters
              </div>

            </div>
          </section>

          {/* Safety */}
          <div className="report-safety-card">

            <div className="safety-card-icon">
              <ShieldAlert size={20} />
            </div>

            <div>
              <strong>Safety first</strong>

              <p>
                Only report from a safe location. Never enter
                moving floodwater or put yourself at risk to
                capture a photograph.
              </p>
            </div>

          </div>

          {/* Submit */}
          <div className="form-submit-area">

            <div className="submit-information">
              <strong>
                Ready to submit your observation?
              </strong>

              <span>
                Your report will be sent for AI-assisted
                verification.
              </span>
            </div>

            <button
              type="submit"
              className="primary-button"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2
                    size={17}
                    className="spin"
                  />
                  Analyzing...
                </>
              ) : (
                <>
                  <Upload size={17} />
                  Submit Flood Report
                </>
              )}
            </button>

          </div>

        </form>

        {/* Right information panel */}
        <aside className="report-sidebar">

          <div className="sidebar-card ai-card">

            <div className="sidebar-icon">
              ✦
            </div>

            <span className="eyebrow">
              AI-POWERED VERIFICATION
            </span>

            <h2>
              Your image can help detect flooding
            </h2>

            <p>
              After submission, the system can analyze your
              image to identify visible flood conditions and
              estimate severity.
            </p>

            <div className="ai-flow">

              <div>
                <span>01</span>
                <strong>Upload</strong>
              </div>

              <div>
                <span>02</span>
                <strong>Analyze</strong>
              </div>

              <div>
                <span>03</span>
                <strong>Verify</strong>
              </div>

            </div>

          </div>

          <div className="sidebar-card safety-sidebar">

            <div className="sidebar-card-heading">
              <ShieldAlert size={19} />

              <strong>
                Before you report
              </strong>
            </div>

            <ul>
              <li>
                Stay in a safe location.
              </li>

              <li>
                Never walk through moving water.
              </li>

              <li>
                Do not risk yourself for a photograph.
              </li>

              <li>
                Estimate water depth only if safe.
              </li>
            </ul>

          </div>

          <div className="sidebar-card information-sidebar">

            <span className="eyebrow">
              WHY YOUR REPORT MATTERS
            </span>

            <p>
              Community observations can complement sensor
              and model-based flood information by providing
              real-world conditions from affected locations.
            </p>

          </div>

        </aside>

      </div>
    </div>
  );
}

export default ReportFlood;