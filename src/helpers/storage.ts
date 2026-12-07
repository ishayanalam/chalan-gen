import type { Organization } from "../model/types";

// Bump v1 to v2 if the Organization type ever changes shape
const KEY = "chalan-gen:organization:v1";

// Saved data can be old, edited or broken, so check it before trusting it
function isOrganization(value: unknown): value is Organization {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "details" in value &&
    typeof value.details === "string" &&
    "logo" in value &&
    (value.logo === null || typeof value.logo === "string")
  );
}

export function loadOrganization(): Organization | null {
  try {
    const text = localStorage.getItem(KEY);
    if (text === null) return null;
    const data: unknown = JSON.parse(text);
    return isOrganization(data) ? data : null;
  } catch {
    return null; // broken JSON or storage blocked
  }
}

export function saveOrganization(organization: Organization): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(organization));
  } catch {
    // Storage full or blocked: ignore it, the app still works
  }
}
