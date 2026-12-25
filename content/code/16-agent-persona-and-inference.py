from dataclasses import dataclass

@dataclass(frozen=True)
class Persona:
    role: str
    audience: str
    allowed_tools: frozenset
    must_escalate: tuple

    def system_prompt(self):
        return (f"You are {self.role}. You are helping {self.audience}. "
                f"Hand over to a human for: {', '.join(self.must_escalate)}.")

    def authorise(self, tool):             # enforced in code, not in the prompt
        if tool not in self.allowed_tools:
            raise PermissionError(f"{self.role} may not use {tool}")

support = Persona("a billing support agent", "small-business customers",
                  frozenset({"lookup_invoice"}), ("refunds over $100",))

print(support.system_prompt())
support.authorise("lookup_invoice")        # fine
try:
    support.authorise("issue_refund")
except PermissionError as error:
    print(error)      # a billing support agent may not use issue_refund
