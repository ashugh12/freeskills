const key = (id: string) => `freeskills-note:${id}`;
export const readNote = (id: string) => { try { return localStorage.getItem(key(id)) ?? ""; } catch { return ""; } };
export const saveNote = (id: string, text: string) => {
  try { if (text) localStorage.setItem(key(id), text); else localStorage.removeItem(key(id)); } catch { /* storage is blocked */ }
};
