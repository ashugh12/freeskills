# The same question, turned into four kinds of training data.
question = "Can I get a refund after 40 days?"

demonstration = {"prompt": question,
                 "ideal_answer": "No. The refund window is 30 days."}

preference = {"prompt": question,
              "a": "No. The refund window is 30 days.",
              "b": "Great question! It depends on many things.",
              "better": "a", "reason": "A answers it and is correct."}

rubric = {"prompt": question,
          "criteria": [("Says no", 8), ("States the 30-day limit", 6),
                       ("Invents an exception", -8)]}

environment = {"task": "Reply to the ticket and set its status",
               "check": lambda ticket: ticket["status"] == "refund_denied"}

print(preference["better"], len(rubric["criteria"]),
      environment["check"]({"status": "refund_denied"}))      # a 3 True
