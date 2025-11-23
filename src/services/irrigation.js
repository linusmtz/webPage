const BASE_URL = "http://150.136.81.124:8080/api/irrigation";

export async function startIrrigation(greenhouseId, duration) {
  try {
    const res = await fetch(`${BASE_URL}/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ greenhouseId, duration }),
    });

    return await res.json();
  } catch (err) {
    console.error("❌ Error starting irrigation:", err);
    return null;
  }
}

export async function getLatestIrrigation(greenhouseId) {
  try {
    const res = await fetch(`${BASE_URL}/${greenhouseId}/last`);
    return await res.json();
  } catch (err) {
    console.error("❌ Error getting irrigation log:", err);
    return null;
  }
}

