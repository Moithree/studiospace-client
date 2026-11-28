const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function syncJwtCookie(email) {
  await fetch(`${API_URL}/api/jwt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email }),
  });
}

export async function clearJwtCookie() {
  await fetch(`${API_URL}/api/logout`, {
    method: "POST",
    credentials: "include",
  });
}