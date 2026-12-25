import sqlite3

db = sqlite3.connect(":memory:")
db.execute("""CREATE TABLE facts (
    id INTEGER PRIMARY KEY, subject TEXT, fact TEXT,
    source TEXT, active INTEGER DEFAULT 1)""")

def remember(subject, fact, source):
    # A new fact retires the old one. History is kept.
    db.execute("UPDATE facts SET active = 0 WHERE subject = ?", (subject,))
    db.execute("INSERT INTO facts (subject, fact, source) VALUES (?, ?, ?)",
               (subject, fact, source))

def recall(subject):
    return db.execute("SELECT fact, source FROM facts "
                      "WHERE subject = ? AND active = 1", (subject,)).fetchone()

remember("refund window", "14 days", "policy-v1.pdf")
remember("refund window", "30 days", "policy-v2.pdf")
print(recall("refund window"))             # ('30 days', 'policy-v2.pdf')
