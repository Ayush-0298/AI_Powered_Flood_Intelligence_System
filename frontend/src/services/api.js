const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export async function createSOS(payload) {
  const response = await fetch(`${API_BASE_URL}/api/sos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error(`Backend returned HTTP ${response.status}`);
  }

  if (!response.ok || result.success === false) {
    throw new Error(
      result.error ||
        result.message ||
        `Failed to create SOS request (HTTP ${response.status})`
    );
  }

  return result.data ?? result;
}