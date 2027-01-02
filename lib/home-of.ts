/** The skills that live among the picks. A short list of names, so that a page need not load their texts. */
export const pickIds = ["ai-system-design", "ai-training", "forward-deployed-engineer", "accessibility"];
/** Where a skill lives. The humanities have a page among the fields, the picks have their own place, all others are among the skills. */
export const homeOf = (slug: string) => (pickIds.includes(slug) ? `/picks/${slug}/` : slug.startsWith("basics-") ? `/basics/${slug.slice(7)}/` : slug === "humanities" ? "/fields/humanities/" : slug.startsWith("hu-") ? `/fields/humanities/${slug.slice(3)}/` : `/tech/${slug}/`);
