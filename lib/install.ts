/** Installed skills start with "learn-", so that "backend" the teacher is never mixed up with a skill that builds a backend. */
export const installName = (slug: string) => `learn-${slug.replace(/^hu-/, "")}`;
export const installLine = (slug: string) => `npx skills add ashugh12/freeskills --skill ${installName(slug)}`;
