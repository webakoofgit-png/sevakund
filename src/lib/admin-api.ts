export type Activity = { title: string; description: string; image: string; alt: string };
export type ActivityRecord = { id: number; slug: string; content: Activity };

export class AdminApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export async function adminApi<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const response = await fetch("/sevakund-api/" + path, {
    method,
    ...(body === undefined
      ? {}
      : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new AdminApiError(result?.error ?? "Activities service is unavailable.", response.status);
  }
  return response.json();
}
