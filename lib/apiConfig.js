const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const API_KEY = process.env.NEXT_PUBLIC_STORE_API_KEY;

export const apiRequest = async (endpoint, options = {}) => {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: options.method || "GET",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": API_KEY, // ✅ correct
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    const data = await res.json();

    if (!res.ok) {
      console.log("❌ BACKEND ERROR:", data);
      throw new Error(data?.message || "API Error");
    }

    return data;
  } catch (err) {
    console.log("❌ FETCH ERROR:", err);
    throw err;
  }
};