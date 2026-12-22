const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export async function api(path, { method = "GET", body } = {}) {
  let response;
  const isFormData = body instanceof FormData;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      credentials: "include",
      headers:
        body && !isFormData ? { "Content-Type": "application/json" } : undefined,
      body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Please make sure the backend is running.");
  }

  let data;
  try {
    data = await response.json();
  } catch {
    // Some responses may not include a JSON body.
  }

  if (!response.ok) {
    const error = new Error(data?.message || "Something went wrong");
    error.status = response.status;
    throw error;
  }

  return data;
}
