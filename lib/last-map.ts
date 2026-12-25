const KEY = "freeskills-last-map";
/** Remembers which map the learner opened last, so the home page can offer to continue it. */
export const saveLastMap = (id: string) => { try { localStorage.setItem(KEY, id); } catch { /* storage is blocked */ } };
export const readLastMap = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
