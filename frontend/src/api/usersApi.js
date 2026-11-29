async function parseResponse(response) {
  if (!response.ok) {
    let message = "Could not complete the request.";
    try {
      const data = await response.json();
      message = data.details?.join(" ") || data.message || message;
    } catch {
      // The server did not return JSON, so use the friendly fallback above.
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export async function getUsers() {
  const response = await fetch("/api/users");
  return parseResponse(response);
}

export async function registerUser(user) {
  const response = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
  return parseResponse(response);
}

export async function updateUser(id, user) {
  const response = await fetch(`/api/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
  return parseResponse(response);
}

export async function deleteUser(id) {
  const response = await fetch(`/api/users/${id}`, { method: "DELETE" });
  return parseResponse(response);
}

export async function deleteAllUsers() {
  const response = await fetch("/api/users", { method: "DELETE" });
  return parseResponse(response);
}
