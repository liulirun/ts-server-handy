export type CountResponse = { count: number };
export async function fetchVisitCount(): Promise<CountResponse> {
  const response = await fetch("/api/count");
  if (!response.ok) throw new Error("Could not fetch visit count");
  return response.json() as Promise<CountResponse>;
}
