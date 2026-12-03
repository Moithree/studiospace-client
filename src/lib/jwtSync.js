const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function syncJwtCookie(user) {
  try {
    await fetch(`${API_URL}/api/jwt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(user),
    });
  } catch (error) {
    console.warn("Could not sync JWT cookie:", error);
  }
}

export async function clearJwtCookie() {
  try {
    await fetch(`${API_URL}/api/logout`, {
      method: "POST",
      credentials: "include",
    });
  } catch (error) {
    console.warn("Could not reach backend logout endpoint:", error);
  }
}