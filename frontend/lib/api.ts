import { AuthResponse, GenerationTask } from "./types";
import { apiUrl, getToken } from "./utils";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getToken();
  const headers = new Headers(init?.headers);

  if (!(init?.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(apiUrl(path), {
    ...init,
    headers,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(payload.message || "Request failed");
  }

  return response.json();
}

export const api = {
  register(email: string, password: string) {
    return request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },
  login(email: string, password: string) {
    return request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },
  me() {
    return request<{ id: string; email: string }>("/auth/me");
  },
  createTask(formData: FormData) {
    return request<GenerationTask>("/tasks", {
      method: "POST",
      body: formData,
    });
  },
  listTasks() {
    return request<GenerationTask[]>("/tasks");
  },
  getTask(id: string) {
    return request<GenerationTask>(`/tasks/${id}`);
  },
  retryTask(id: string) {
    return request<GenerationTask>(`/tasks/${id}/retry`, {
      method: "POST",
    });
  },
};
