def chunk(text, size=40, overlap=10):
    words = text.split()
    step = size - overlap
    return [" ".join(words[i:i + size])
            for i in range(0, max(len(words) - overlap, 1), step)]

def build_prompt(question, passages):
    sources = "\n\n".join(f"[{i}] {p}" for i, p in enumerate(passages, 1))
    return (
        "Answer using only the sources. Cite them like [1]. "
        "If they do not contain the answer, say you do not know.\n\n"
        f"{sources}\n\nQuestion: {question}"
    )

pieces = chunk("word " * 100)
print(len(pieces), [len(p.split()) for p in pieces])   # 3 [40, 40, 40]
print(build_prompt("When do refunds arrive?", ["Refunds take 5 days."]))
