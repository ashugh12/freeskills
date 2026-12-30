import book from "@/content/dial.json";

/** The whole phone book, loaded only when somebody looks up a second word. */
export const dynamic = "force-static";
export const GET = () => Response.json(book.topics);
