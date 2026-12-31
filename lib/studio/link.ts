/** A film fits into a web address. The part after the # stays in the browser, so no server ever sees it. */
const b64 = (a: Uint8Array) => { let s = ""; for (const x of a) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const un = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const through = async (a: Uint8Array, t: CompressionStream | DecompressionStream) => new Uint8Array(await new Response(new Blob([a as BlobPart]).stream().pipeThrough(t as unknown as TransformStream<Uint8Array, Uint8Array>)).arrayBuffer());
export const pack = async (plan: unknown) => b64(await through(new TextEncoder().encode(JSON.stringify(plan)), new CompressionStream("deflate-raw")));
export const unpack = async (s: string): Promise<unknown> => JSON.parse(new TextDecoder().decode(await through(un(s), new DecompressionStream("deflate-raw"))));
