import { LEAD_API_URL } from "@/config/site";

/**
 * Send a lead form (multipart FormData) to the Digital Frog lead API.
 * Resolves to { data } on success; throws with the server message on failure.
 */
export interface LeadResponse {
  data: { message?: string };
}

export async function submitLead(formData: FormData): Promise<LeadResponse> {
  const res = await fetch(`${LEAD_API_URL}/form/submit`, { method: "POST", body: formData });
  let data: { message?: string } = {};
  try {
    data = await res.json();
  } catch {
    // non-JSON response
  }
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return { data };
}
