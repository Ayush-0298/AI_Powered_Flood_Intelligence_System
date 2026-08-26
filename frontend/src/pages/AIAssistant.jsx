import { useState } from "react";
import {
  Bot,
  Send,
  MapPin,
  ShieldAlert,
  CloudRain,
  Navigation,
  User,
  Sparkles,
  Loader2,
} from "lucide-react";

const initialMessages = [
  {
    id: 1,
    role: "assistant",
    type: "normal",
    content:
      "Hello! I'm the Flood Intelligence Assistant. I can help you understand flood conditions, safety actions, nearby shelters, and what to do during an emergency.",
    time: "Now",
  },
];

const quickActions = [
  {
    id: "risk",
    icon: CloudRain,
    label: "Check flood risk",
    message: "What is the flood risk in my area?",
  },
  {
    id: "safety",
    icon: ShieldAlert,
    label: "Safety guidance",
    message: "What should I do if floodwater is rising?",
  },
  {
    id: "shelter",
    icon: Navigation,
    label: "Find shelters",
    message: "Where is the nearest safe shelter?",
  },
  {
    id: "location",
    icon: MapPin,
    label: "Use my location",
    message: "Use my current location to give me flood information.",
  },
];

function AIAssistant() {
  const [messages, setMessages] = useState(initialMessages);

  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);

  const [location, setLocation] = useState(null);

  const [locationLoading, setLocationLoading] = useState(false);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      addAssistantMessage(
        "Location services are not supported by this browser."
      );

      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        setLocation(coords);

        setLocationLoading(false);

        addAssistantMessage(
          `Location detected successfully. Latitude: ${coords.latitude.toFixed(
            5
          )}, Longitude: ${coords.longitude.toFixed(
            5
          )}. I can now use this location when the flood intelligence backend is connected.`
        );
      },
      () => {
        setLocationLoading(false);

        addAssistantMessage(
          "I couldn't access your location. Please allow location permission or continue without location."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const addAssistantMessage = (content) => {
    setMessages((previous) => [
      ...previous,
      {
        id: Date.now() + Math.random(),
        role: "assistant",
        type: "normal",
        content,
        time: "Now",
      },
    ]);
  };

  const generateMockResponse = (question) => {
    const lower = question.toLowerCase();

    if (
      lower.includes("risk") ||
      lower.includes("danger") ||
      lower.includes("flood level")
    ) {
      return {
        content:
          "I can provide a flood-risk assessment once the live flood intelligence API is connected. For the prototype, this assistant can combine rainfall, water-level, location, and community-report data to estimate local risk.",
        type: "risk",
      };
    }

    if (
      lower.includes("shelter") ||
      lower.includes("safe place") ||
      lower.includes("evacuation")
    ) {
      return {
        content:
          "For an actual evacuation, move toward an officially designated safe shelter or higher ground. The production version of this assistant will use the shelter database and your location to identify nearby options.",
        type: "shelter",
      };
    }

    if (
      lower.includes("rain") ||
      lower.includes("weather")
    ) {
      return {
        content:
          "Heavy or prolonged rainfall can increase flood risk, especially in low-lying and poorly drained areas. The production assistant will retrieve current weather and rainfall information before giving a location-specific assessment.",
        type: "weather",
      };
    }

    if (
      lower.includes("water") ||
      lower.includes("rising") ||
      lower.includes("safety") ||
      lower.includes("safe")
    ) {
      return {
        content:
          "If floodwater is rising, move to higher ground and follow official evacuation instructions. Never walk or drive through moving floodwater, and do not risk yourself to collect photographs or measurements.",
        type: "safety",
      };
    }

    return {
      content:
        "I understand. I can help with flood risk, emergency safety, nearby shelters, evacuation information, rainfall conditions, and community flood reports. Try asking one of those questions.",
      type: "normal",
    };
  };

  const sendMessage = async (messageText = input) => {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage || loading) {
      return;
    }

    const userMessage = {
      id: Date.now(),
      role: "user",
      type: "normal",
      content: trimmedMessage,
      time: "Now",
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setInput("");

    setLoading(true);

    /*
      ------------------------------------------------------
      TEMPORARY MOCK AI RESPONSE

      Later replace this section with:

      const response = await fetch(
        "/api/assistant/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: trimmedMessage,
            latitude: location?.latitude ?? null,
            longitude: location?.longitude ?? null,
          }),
        }
      );

      const data = await response.json();

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now(),
          role: "assistant",
          type: data.type || "normal",
          content: data.message,
          time: "Now",
        },
      ]);
      ------------------------------------------------------
    */

    await new Promise((resolve) =>
      setTimeout(resolve, 900)
    );

    const response = generateMockResponse(trimmedMessage);

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now() + 1,
        role: "assistant",
        type: response.type,
        content: response.content,
        time: "Now",
      },
    ]);

    setLoading(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    sendMessage();
  };

  return (
    <div className="page assistant-page">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="assistant-hero">

        <div className="assistant-hero-content">

          <div className="assistant-title-row">

            <div className="assistant-header-icon">
              <Bot size={25} />
            </div>

            <div>
              <span className="eyebrow">
                AI FLOOD ASSISTANT
              </span>

              <h1>
                Emergency Intelligence Assistant
              </h1>
            </div>

          </div>

          <p>
            Ask questions about flood conditions, safety,
            evacuation, shelters, and local risk.
          </p>

        </div>

        <div className="assistant-online">

          <span></span>

          AI system online

        </div>

      </div>

      {/* =================================================
          ASSISTANT LAYOUT
      ================================================= */}

      <div className="assistant-layout">

        {/* =================================================
            CHAT
        ================================================= */}

        <section className="assistant-chat-card">

          <div className="chat-header">

            <div className="chat-agent">

              <div className="agent-avatar">
                <Sparkles size={18} />
              </div>

              <div>

                <strong>
                  Flood Intelligence AI
                </strong>

                <span>
                  Emergency assistance
                </span>

              </div>

            </div>

            <div className="chat-status">
              <span></span>
              Ready
            </div>

          </div>

          {/* Messages */}

          <div className="chat-messages">

            {messages.map((message) => (

              <div
                key={message.id}
                className={`chat-message-row ${
                  message.role === "user"
                    ? "user-row"
                    : "assistant-row"
                }`}
              >

                {message.role === "assistant" && (
                  <div className="message-avatar">
                    <Bot size={15} />
                  </div>
                )}

                <div
                  className={`chat-message ${
                    message.role === "user"
                      ? "user-message"
                      : "assistant-message"
                  }`}
                >

                  <div className="message-content">
                    {message.content}
                  </div>

                  <span className="message-time">
                    {message.time}
                  </span>

                </div>

                {message.role === "user" && (
                  <div className="message-avatar user-avatar">
                    <User size={15} />
                  </div>
                )}

              </div>

            ))}

            {loading && (

              <div className="chat-message-row assistant-row">

                <div className="message-avatar">
                  <Bot size={15} />
                </div>

                <div className="chat-message assistant-message">

                  <div className="typing-indicator">

                    <span></span>
                    <span></span>
                    <span></span>

                  </div>

                </div>

              </div>

            )}

          </div>

          {/* Quick actions */}

          <div className="quick-actions">

            <span>
              Quick actions
            </span>

            <div className="quick-action-list">

              {quickActions.map((action) => {

                const Icon = action.icon;

                return (
                  <button
                    key={action.id}
                    type="button"
                    className="quick-action"
                    onClick={() =>
                      action.id === "location"
                        ? getCurrentLocation()
                        : sendMessage(action.message)
                    }
                  >

                    <Icon size={14} />

                    {action.label}

                  </button>
                );

              })}

            </div>

          </div>

          {/* Input */}

          <form
            className="chat-input-area"
            onSubmit={handleSubmit}
          >

            <div className="chat-input-wrapper">

              <input
                type="text"
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                placeholder="Ask about flood conditions or safety..."
                disabled={loading}
              />

              <button
                type="submit"
                disabled={
                  loading || !input.trim()
                }
                aria-label="Send message"
              >

                {loading ? (
                  <Loader2
                    size={17}
                    className="spin"
                  />
                ) : (
                  <Send size={17} />
                )}

              </button>

            </div>

          </form>

        </section>

        {/* =================================================
            SIDEBAR
        ================================================= */}

        <aside className="assistant-sidebar">

          {/* Location */}

          <div className="assistant-side-card">

            <div className="assistant-side-heading">

              <MapPin size={18} />

              <strong>
                Your location
              </strong>

            </div>

            {location ? (

              <div className="detected-location">

                <div className="location-live-dot"></div>

                <div>

                  <strong>
                    Location detected
                  </strong>

                  <span>
                    {location.latitude.toFixed(5)}
                    {" , "}
                    {location.longitude.toFixed(5)}
                  </span>

                </div>

              </div>

            ) : (

              <>

                <p>
                  Allow location access to receive
                  location-specific flood information.
                </p>

                <button
                  type="button"
                  className="assistant-location-button"
                  onClick={getCurrentLocation}
                  disabled={locationLoading}
                >

                  {locationLoading ? (
                    <>
                      <Loader2
                        size={15}
                        className="spin"
                      />

                      Detecting...
                    </>
                  ) : (
                    <>
                      <MapPin size={15} />

                      Detect my location
                    </>
                  )}

                </button>

              </>

            )}

          </div>

          {/* Emergency */}

          <div className="assistant-side-card emergency-card">

            <div className="assistant-side-heading">

              <ShieldAlert size={18} />

              <strong>
                Emergency safety
              </strong>

            </div>

            <p>
              If water is rapidly rising or your location
              becomes unsafe, prioritize evacuation and
              follow instructions from local authorities.
            </p>

            <div className="emergency-warning">
              Never enter moving floodwater.
            </div>

          </div>

          {/* Capabilities */}

          <div className="assistant-side-card">

            <span className="eyebrow">
              ASSISTANT CAPABILITIES
            </span>

            <div className="capability-list">

              <div>
                <CloudRain size={15} />
                <span>
                  Flood risk analysis
                </span>
              </div>

              <div>
                <MapPin size={15} />
                <span>
                  Location awareness
                </span>
              </div>

              <div>
                <Navigation size={15} />
                <span>
                  Shelter discovery
                </span>
              </div>

              <div>
                <ShieldAlert size={15} />
                <span>
                  Emergency guidance
                </span>
              </div>

            </div>

          </div>

        </aside>

      </div>

    </div>
  );
}

export default AIAssistant;