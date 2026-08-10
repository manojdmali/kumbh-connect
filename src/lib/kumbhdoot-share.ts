/** Helpers to talk to the global KumbhDoot assistant from anywhere in the portal. */

const handled = new Set<string>();

export type AskDetail = { id: string; text: string };

/** Opens the floating KumbhDoot chat and sends a message on the user's behalf. */
export function askKumbhDoot(text: string) {
  if (typeof window === "undefined") return;
  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  window.dispatchEvent(new CustomEvent("kumbhdoot:open"));
  // let the panel mount before the message is delivered
  setTimeout(() => {
    window.dispatchEvent(new CustomEvent<AskDetail>("kumbhdoot:ask", { detail: { id, text } }));
  }, 120);
}

/** Ensures a single chat instance handles an ask event when several are mounted. */
export function claimAsk(id: string) {
  if (handled.has(id)) return false;
  handled.add(id);
  if (handled.size > 50) handled.clear();
  return true;
}

/** Great-circle distance in metres. */
export function distanceMeters(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371000;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function formatDistance(m: number) {
  return m < 950 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`;
}

/** Rough walking ETA at 4.5 km/h (crowd-adjusted). */
export function walkEta(m: number) {
  const mins = Math.max(1, Math.round(m / 75));
  return mins < 60 ? `${mins} min` : `${Math.floor(mins / 60)} h ${mins % 60} min`;
}
