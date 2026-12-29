"use client";
import Link from "@/components/Go";
import { useSay } from "@/lib/say";

/** One door, two ways in: a person learns the skill, or an AI app gets it. */
export function SkillSwitch({ on }: { on: "me" | "ai" }) {
  const say = useSay();
  return (
    <nav className="sw" aria-label={say("Two ways to use a skill")}>
      <Link href="/tech/" aria-current={on === "me" ? "page" : undefined}>{say("Learn it myself")}</Link>
      <Link href="/ai-skills/" aria-current={on === "ai" ? "page" : undefined}>{say("Give it to my AI")}</Link>
    </nav>
  );
}
