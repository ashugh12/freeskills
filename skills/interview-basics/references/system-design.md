# System design

## Scaling up and out

A bigger machine, or more machines.

- Question: Which one would you choose first?
- Answer: A bigger machine is simpler and often enough. More machines help when one is not enough, or when you must survive a crash.

## Load balancer

Shares the visitors between machines.

- Question: What happens when one machine dies?
- Answer: It asks each machine regularly if it is healthy, and sends nobody to the one that does not answer.

## Stateless server

A machine that remembers nobody.

- Question: Why is that useful?
- Answer: Then any machine can answer any visitor. Memory of the visit lives in a shared store.

## Cache

A quick copy of something slow.

- Question: What is the hard part?
- Answer: Knowing when the copy is too old. Give it an end date, or delete it when the original changes.

## CDN

Copies of your files close to the visitor.

- Question: What belongs on it, and what does not?
- Answer: Pictures, scripts and pages that are the same for everybody. Not private pages.

## SQL or NoSQL

Tables with fixed rules, or looser shapes.

- Question: How do you choose?
- Answer: Begin with SQL when data is connected and must be exact. Choose another one for a clear reason, such as a huge number of simple writes.

## Index

A sorted list that helps to find rows.

- Question: Why not put one on every column?
- Answer: Each index takes space and must be updated with every write, so writes become slower.

## Replication

The same data on several machines.

- Question: A person saves something and does not see it. Why?
- Answer: They read from a copy that is a moment behind. Read your own changes from the main one.

## Sharding

Each machine holds a part of the data.

- Question: What makes a bad key for splitting?
- Answer: One that sends most of the traffic to one part, such as the country when nearly all users live in one.

## Consistent hashing

A way to share keys so that few move.

- Question: What problem does it solve?
- Answer: When a machine is added or lost, only a small share of the keys must move, and not nearly all.

## CAP

When the network breaks, choose: right or available.

- Question: Give an example for each.
- Answer: A bank transfer should rather refuse than be wrong. A counter of likes may be a little wrong and still answer.

## Eventual consistency

All copies agree, but a little later.

- Question: Where is that fine?
- Answer: Likes, views and feeds. Not for the last ticket to a concert.

## Message queue

Work waits there until somebody takes it.

- Question: Why not do the work at once?
- Answer: The visitor need not wait, a rush is smoothed out, and a crash does not lose the work.

## Idempotency

Twice has the same effect as once.

- Question: A payment button is pressed twice. What now?
- Answer: The client sends the same key with both. The server sees that the key is known and returns the first result.

## Rate limiting

How often somebody may ask.

- Question: How would you build it?
- Answer: A counter for each person in a fast shared store. A token bucket allows short bursts and still keeps the average.

## Monolith or services

One program, or many small ones.

- Question: Which one would you start with?
- Answer: One program, with clear parts inside. Split it when teams block each other or one part needs much more power.

## Health check

A small question: are you well?

- Question: What should it test?
- Answer: That the program answers. Be careful with testing the database as well: one slow database could then remove all machines at once.

## Single point of failure

One part that takes all others down.

- Question: How do you find it?
- Answer: Point at each box and ask what happens when it is gone. Two of everything that hurts.

## Rough numbers

A sum on paper before you draw.

- Question: A million people a day, ten requests each. How many a second?
- Answer: Ten million divided by 86,400 seconds is about 115. Plan for several times that in the busiest hour.

## Bloom filter

A small list that says "surely not" or "maybe".

- Question: Where does it help?
- Answer: It answers "this name is surely not taken" without asking the database. It can be wrong only with "maybe".

## Practice

Talk while you draw. They listen more than they look.

1. Five minutes of questions: who, how many, what must never happen.
2. Do the rough numbers.
3. Draw the simplest version that works.
4. Find its weakest point yourself, and repair only that.
5. Practise with three: a link shortener, a chat, a ticket shop.

## Sources

- System design primer, Donne Martin, on GitHub: The best known free collection, with solved questions. https://github.com/donnemartin/system-design-primer
- Site reliability engineering, the book, Google: How large systems stay up. Read single chapters. https://sre.google/sre-book/table-of-contents/
- AI system design, FreeSkills: When there is a model inside. Our own map. https://thefreeskills.com/picks/ai-system-design/
