import type { FieldId } from "@/content/jobs";

const shapes: Record<FieldId, string> = {
  tech: "M9 8l-5 8 5 8M23 8l5 8-5 8M18 6l-4 20",
  business: "M5 26V16M13 26V9M21 26V13M29 26V5M3 29h28",
  humanities: "M16 9c-3-3-8-3-12-2v18c4-1 9-1 12 2 3-3 8-3 12-2V7c-4-1-9-1-12 2zM16 9v18",
  law: "M16 5v22M9 27h14M5 10h22M5 10l-3 9h7zM27 10l-4 9h7z",
  medicine: "M2 17h7l3-9 6 17 4-12 2 4h6",
};
export function FieldIcon({ id }: { id: FieldId }) {
  return <svg className="field-icon" viewBox="0 0 32 32" aria-hidden="true"><path d={shapes[id]} /></svg>;
}
