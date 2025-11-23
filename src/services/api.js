const BASE_URL = "http://150.136.81.124:8080/api/sensors";
const GREENHOUSE_ID = "691b6b683711f95800de6f1a";

export async function getLatestData() {
  try {
    const res = await fetch(`${BASE_URL}/${GREENHOUSE_ID}/latest`);
    if (!res.ok) throw new Error("Error fetching latest data");
    return await res.json();
  } catch (err) {
    console.error("❌ API error:", err);
    return null;
  }
}

