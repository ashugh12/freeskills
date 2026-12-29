# Backend engineer: interview

## Interview questions

Ask one at a time. Wait for the answer, then compare it with the points.

- What happens after I type an address and press Enter?
  A good answer has: DNS turns the name into an address; A connection opens, and TLS makes it private; The browser sends an HTTP request, and the server checks it; The server asks its database and sends a status and a body. Then ask: Where would you look first if this takes three seconds?
- What does safe to repeat mean, and why does it matter?
  A good answer has: Doing it twice has the same effect as once; GET and PUT should be. POST usually is not; Networks lose answers, so clients send again; A key for each action, saved with a UNIQUE rule. Then ask: How long do you keep that key?
- Sessions or tokens: how do you keep somebody signed in?
  A good answer has: A session lives on the server, and the browser holds its id; A signed token carries the facts itself; A session is easy to end. A token works until it expires; Cookies need HttpOnly, Secure and SameSite. Then ask: How do you sign a person out on all devices?
- How does an index help, and what does it cost?
  A good answer has: It is a sorted shortcut to the rows; Without it, the database reads the whole table; Each write has to update it, and it takes space; Prove it with EXPLAIN before and after. Then ask: Why might the database ignore your index?
- Two people want the last seat at the same moment. What do you do?
  A good answer has: Name the race: both check, both see it free, both write; Let the database decide, with a UNIQUE rule or a lock on the row; Check and write inside one transaction; The loser gets a clear answer, such as 409. Then ask: What if payment takes ten minutes?
- A page with 50 orders makes 51 queries. Why?
  A good answer has: One query for the list, then one for each row; It is called N+1, and an ORM hides it well; Fetch the related rows together, with a join or one IN query; Count the queries in a test, so it stays fixed. Then ask: When is a join the slower choice?
- Design a link shortener.
  A good answer has: Ask first: how many links, how many clicks, for how long?; Do the sum: clicks are far more than new links; A table with a unique code, and a short random code; A cache for popular links, and clicks counted later. Then ask: One link gets a million clicks in a minute. What breaks?
- How do you stop one caller from using up your API?
  A good answer has: Decide who is counted: a key, a person or an address; Count in a shared place, such as Redis, because you have many servers; Answer 429, and say when to come back; Choose what happens if the counter itself is down. Then ask: Fixed window or token bucket, and why?
- A sale ends and 200,000 emails must go out. How?
  A good answer has: Do not send them inside the request; Put jobs in a queue, and let workers take them; Try again with growing waits, and park the ones that always fail; Safe to repeat, so nobody gets two. Then ask: How do you show progress to the person who pressed send?
- The site is slow since this morning. What do you do?
  A good answer has: Ask what is slow, for whom and since when; Ask what changed: a release, traffic or data; Look at the numbers, then follow one slow request; Help users first, for example by going back a version. Then find the cause. Then ask: The numbers look normal, but users still complain. Now what?
- A partner service stops answering. How do you stay up?
  A good answer has: A timeout on each call; A few retries, with growing and random waits; A circuit breaker, so you stop asking for a while; A plan B, such as an older answer or a clear message. Then ask: Why can retries make it worse?
- Tell me about a bug you were proud to find.
  A good answer has: What users saw, in one sentence; Your guess, and how you tested it; The real cause, not only the fix; What you changed so that it cannot come back. Then ask: What would you do differently today?

Practise SQL in the browser: https://thefreeskills.com/tech/backend/#ideas
