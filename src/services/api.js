const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5235"
).replace(/\/+$/, "");

export const TOKEN_KEY = "capygames_token";
export const USER_KEY = "capygames_user";

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
}

export function clearAuthStorage() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
}

export async function apiRequest(path, options = {}) {
    const {
        method = "GET",
        body,
        headers = {},
        auth = true,
    } = options;

    const token = auth ? getToken() : null;

    const response = await fetch(`${API_URL}${path}`, {
        method,
        headers: {
            ...(body !== undefined
                ? { "Content-Type": "application/json" }
                : {}),
            ...(token
                ? { Authorization: `Bearer ${token}` }
                : {}),
            ...headers,
        },
        ...(body !== undefined
            ? { body: JSON.stringify(body) }
            : {}),
    });

    const responseText = await response.text();
    let data = null;

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            data = responseText;
        }
    }

    if (!response.ok) {
        const message =
            data?.mensaje ||
            data?.message ||
            data?.title ||
            (typeof data === "string" ? data : null) ||
            `Error HTTP ${response.status}`;

        const error = new Error(message);
        error.status = response.status;
        error.data = data;

        throw error;
    }

    return data;
}

export { API_URL };
