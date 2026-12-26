/** Where a skill lives. The humanities have a page among the fields, all others among the skills. */
export const homeOf = (slug: string) => (slug === "humanities" ? "/fields/humanities/" : slug.startsWith("hu-") ? `/fields/humanities/${slug.slice(3)}/` : `/tech/${slug}/`);
