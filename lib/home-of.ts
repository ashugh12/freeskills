/** Where a skill lives. The humanities have a page among the fields, all others among the skills. */
export const homeOf = (slug: string) => (slug === "humanities" ? "/fields/humanities/" : `/tech/${slug}/`);
