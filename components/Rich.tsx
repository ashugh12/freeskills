/** Turns **phrases** into highlights. */
export function Rich({ text }: { text: string }) {
  return <>{text.split("**").map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}</>;
}
