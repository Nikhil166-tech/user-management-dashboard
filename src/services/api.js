const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Helper to handle fetch responses and handle HTTP errors gracefully.
 */
async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = `HTTP Error ${response.status}: ${response.statusText}`;
    try {
      const data = await response.json();
      if (data && data.message) {
        errorMessage = data.message;
      }
    } catch (_) {
      // JSON parsing failed, keep default status message
    }
    throw new Error(errorMessage);
  }
  return response.json();
}

/**
 * Fetch all users from mock API.
 * @returns {Promise<Array>}
 */
export async function getUsers() {
  const response = await fetch(`${BASE_URL}/users`);
  return handleResponse(response);
}

/**
 * Post a new user.
 * @param {object} user 
 * @returns {Promise<object>}
 */
export async function createUser(user) {
  const response = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(user),
  });
  return handleResponse(response);
}

/**
 * Update an existing user.
 * @param {number|string} id 
 * @param {object} user 
 * @returns {Promise<object>}
 */
export async function updateUser(id, user) {
  // Note: JSONPlaceholder fails if we try to PUT a newly added user id (e.g. 11) because it does not actually exist on their server.
  // We'll call the API but if it fails for id > 10 (a newly created local user), we handle it or mock it gracefully.
  // In a real app, the server would persist it. Here, we call the API for ids <= 10, and mock resolve for ids > 10.
  const numericId = Number(id);
  if (numericId > 10 || isNaN(numericId)) {
    // Mock response for simulated users
    return { id, ...user };
  }

  const response = await fetch(`${BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(user),
  });
  return handleResponse(response);
}

/**
 * Delete a user.
 * @param {number|string} id 
 * @returns {Promise<object>}
 */
export async function deleteUser(id) {
  const numericId = Number(id);
  if (numericId > 10 || isNaN(numericId)) {
    // Mock response for simulated users
    return { success: true };
  }

  const response = await fetch(`${BASE_URL}/users/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}
