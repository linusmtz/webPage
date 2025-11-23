const BASE_URL = "http://150.136.81.124:8080/api/servo";

export async function moveServo(greenhouseId, command) {
  try {
    const res = await fetch(`${BASE_URL}/move`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ greenhouseId, command }),
    });

    return await res.json();
  } catch (err) {
    console.error("❌ Error sending servo command:", err);
    return null;
  }
}

