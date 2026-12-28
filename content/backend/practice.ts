/** The practice database: one small ticket shop. The same idea as the project in the teacher prompt. */
export const seed = `
CREATE TABLE people (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL);
CREATE TABLE events (id INTEGER PRIMARY KEY, title TEXT NOT NULL, city TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE bookings (id INTEGER PRIMARY KEY, person_id INTEGER NOT NULL REFERENCES people(id), event_id INTEGER NOT NULL REFERENCES events(id), seat INTEGER NOT NULL);
INSERT INTO people VALUES (1,'Asha','Indore'),(2,'Kenji','Osaka'),(3,'Lena','Berlin'),(4,'Omar','Cairo'),(5,'Priya','Indore'),(6,'Tom','Leeds');
INSERT INTO events VALUES (1,'Jazz night','Berlin',20),(2,'Street food fair','Indore',0),(3,'Robot show','Osaka',15),(4,'Poetry evening','Indore',5),(5,'Night run','Cairo',10);
INSERT INTO bookings VALUES (1,1,2,1),(2,5,2,2),(3,2,3,1),(4,3,1,1),(5,1,4,1),(6,4,2,3),(7,2,1,2),(8,1,1,3);`;
export const tables: [name: string, columns: string[]][] = [["people", ["id", "name", "city"]], ["events", ["id", "title", "city", "price"]], ["bookings", ["id", "person_id", "event_id", "seat"]]];

type Check =
  | { kind: "rows"; order?: true }
  /** Runs after the person's own lines. The answer must give the same. */
  | { kind: "after"; look: string }
  /** The database must refuse this. */
  | { kind: "refuse"; bad: string; still: string }
  | { kind: "plan"; of: string };
export type Task = { id: string; title: string; ask: string; start: string; hint: string; answer: string; check: Check; so: string; read?: string };
export const tasks: Task[] = [
  { id: "see", title: "Look inside", ask: "Show everything in the events table.", start: "SELECT * FROM people;", hint: "The star means every column. Only the table name has to change.", answer: "SELECT * FROM events;", check: { kind: "rows" }, so: "SELECT asks. FROM says where. Nothing is changed by looking." },
  { id: "where", title: "Only some", ask: "Show the title and price of each event in Indore.", start: "SELECT title, price FROM events", hint: "Add WHERE city = 'Indore'. Text goes in single quotes.", answer: "SELECT title, price FROM events WHERE city = 'Indore';", check: { kind: "rows" }, so: "WHERE keeps the rows that fit. Ask only for the columns you need." },
  { id: "order", title: "The top two", ask: "Show the titles of the two most expensive events, the dearest first.", start: "SELECT title FROM events", hint: "ORDER BY price DESC sorts from high to low. LIMIT 2 stops after two.", answer: "SELECT title FROM events ORDER BY price DESC LIMIT 2;", check: { kind: "rows", order: true }, so: "Without ORDER BY, a database may give rows in any order.", read: "pages-of-data" },
  { id: "join", title: "Two tables at once", ask: "Who comes to the Street food fair? Show only the names. The fair is event 2.", start: "SELECT people.name\nFROM bookings", hint: "JOIN people ON people.id = bookings.person_id, then keep event_id = 2.", answer: "SELECT people.name FROM bookings JOIN people ON people.id = bookings.person_id WHERE bookings.event_id = 2;", check: { kind: "rows" }, so: "A booking keeps only ids. JOIN follows an id to the full row.", read: "model-data" },
  { id: "group", title: "Count per event", ask: "Show each event_id with its number of bookings.", start: "SELECT event_id FROM bookings", hint: "COUNT(*) counts rows. GROUP BY event_id makes one group for each event.", answer: "SELECT event_id, COUNT(*) FROM bookings GROUP BY event_id;", check: { kind: "rows" }, so: "One question for all events. Asking once per event is the N+1 problem.", read: "n-plus-one" },
  { id: "left", title: "Who is missing?", ask: "Show the titles of events that nobody has booked.", start: "SELECT events.title\nFROM events\nJOIN bookings ON bookings.event_id = events.id", hint: "LEFT JOIN keeps events without a booking. Then look WHERE bookings.id IS NULL.", answer: "SELECT events.title FROM events LEFT JOIN bookings ON bookings.event_id = events.id WHERE bookings.id IS NULL;", check: { kind: "rows" }, so: "JOIN drops rows without a partner. LEFT JOIN keeps them, with NULL in the gaps." },
  { id: "insert", title: "Book a seat", ask: "Tom, person 6, books seat 4 at event 2. Add the booking.", start: "INSERT INTO bookings (person_id, event_id, seat)\nVALUES ();", hint: "Give the values in the same order as the columns: 6, 2, 4.", answer: "INSERT INTO bookings (person_id, event_id, seat) VALUES (6, 2, 4);", check: { kind: "after", look: "SELECT person_id, event_id, seat FROM bookings ORDER BY id" }, so: "The database made the id by itself." },
  { id: "update", title: "Change one row", ask: "The Robot show, event 3, now costs 12. Change only that one.", start: "UPDATE events SET price = 12", hint: "Without WHERE, every event changes. Add WHERE id = 3.", answer: "UPDATE events SET price = 12 WHERE id = 3;", check: { kind: "after", look: "SELECT id, price FROM events ORDER BY id" }, so: "Write the WHERE first. It is the most expensive word to forget.", read: "backup-test" },
  { id: "unique", title: "Never the same seat", ask: "Make it impossible to book the same seat twice at one event.", start: "CREATE UNIQUE INDEX one_seat ON bookings ();", hint: "One event has many seats, and seat 1 exists at each event. Only the pair must be unique: event_id, seat.", answer: "CREATE UNIQUE INDEX one_seat ON bookings (event_id, seat);", check: { kind: "refuse", bad: "INSERT INTO bookings (person_id, event_id, seat) VALUES (6, 2, 1)", still: "INSERT INTO bookings (person_id, event_id, seat) VALUES (6, 5, 1)" }, so: "Now two requests in the same millisecond cannot both win. Your code alone cannot promise that.", read: "two-at-once" },
  { id: "index", title: "Do not read it all", ask: "Finding the bookings of one person reads the whole table. Give the database a shortcut on person_id.", start: "CREATE INDEX  ON bookings ();", hint: "An index needs a name and a column: CREATE INDEX by_person ON bookings (person_id).", answer: "CREATE INDEX by_person ON bookings (person_id);", check: { kind: "plan", of: "SELECT * FROM bookings WHERE person_id = 3" }, so: "SCAN reads each row. SEARCH goes straight there. With eight rows you feel nothing, with eight million you do.", read: "db-index" },
];

export type Question = { group: string; q: string; good: string[]; more: string; read: string };
/** Asked often, in many forms. We give what a good answer holds, not a text to learn by heart. */
export const interview: Question[] = [
  { group: "Explain", q: "What happens after I type an address and press Enter?", good: ["DNS turns the name into an address", "A connection opens, and TLS makes it private", "The browser sends an HTTP request, and the server checks it", "The server asks its database and sends a status and a body"], more: "Where would you look first if this takes three seconds?", read: "find-the-server" },
  { group: "Explain", q: "What does safe to repeat mean, and why does it matter?", good: ["Doing it twice has the same effect as once", "GET and PUT should be. POST usually is not", "Networks lose answers, so clients send again", "A key for each action, saved with a UNIQUE rule"], more: "How long do you keep that key?", read: "same-twice" },
  { group: "Explain", q: "Sessions or tokens: how do you keep somebody signed in?", good: ["A session lives on the server, and the browser holds its id", "A signed token carries the facts itself", "A session is easy to end. A token works until it expires", "Cookies need HttpOnly, Secure and SameSite"], more: "How do you sign a person out on all devices?", read: "session-or-token" },
  { group: "Data", q: "How does an index help, and what does it cost?", good: ["It is a sorted shortcut to the rows", "Without it, the database reads the whole table", "Each write has to update it, and it takes space", "Prove it with EXPLAIN before and after"], more: "Why might the database ignore your index?", read: "db-index" },
  { group: "Data", q: "Two people want the last seat at the same moment. What do you do?", good: ["Name the race: both check, both see it free, both write", "Let the database decide, with a UNIQUE rule or a lock on the row", "Check and write inside one transaction", "The loser gets a clear answer, such as 409"], more: "What if payment takes ten minutes?", read: "two-at-once" },
  { group: "Data", q: "A page with 50 orders makes 51 queries. Why?", good: ["One query for the list, then one for each row", "It is called N+1, and an ORM hides it well", "Fetch the related rows together, with a join or one IN query", "Count the queries in a test, so it stays fixed"], more: "When is a join the slower choice?", read: "n-plus-one" },
  { group: "Design", q: "Design a link shortener.", good: ["Ask first: how many links, how many clicks, for how long?", "Do the sum: clicks are far more than new links", "A table with a unique code, and a short random code", "A cache for popular links, and clicks counted later"], more: "One link gets a million clicks in a minute. What breaks?", read: "napkin" },
  { group: "Design", q: "How do you stop one caller from using up your API?", good: ["Decide who is counted: a key, a person or an address", "Count in a shared place, such as Redis, because you have many servers", "Answer 429, and say when to come back", "Choose what happens if the counter itself is down"], more: "Fixed window or token bucket, and why?", read: "rate-limit" },
  { group: "Design", q: "A sale ends and 200,000 emails must go out. How?", good: ["Do not send them inside the request", "Put jobs in a queue, and let workers take them", "Try again with growing waits, and park the ones that always fail", "Safe to repeat, so nobody gets two"], more: "How do you show progress to the person who pressed send?", read: "job-queue" },
  { group: "Trouble", q: "The site is slow since this morning. What do you do?", good: ["Ask what is slow, for whom and since when", "Ask what changed: a release, traffic or data", "Look at the numbers, then follow one slow request", "Help users first, for example by going back a version. Then find the cause"], more: "The numbers look normal, but users still complain. Now what?", read: "debug-method" },
  { group: "Trouble", q: "A partner service stops answering. How do you stay up?", good: ["A timeout on each call", "A few retries, with growing and random waits", "A circuit breaker, so you stop asking for a while", "A plan B, such as an older answer or a clear message"], more: "Why can retries make it worse?", read: "circuit-breaker" },
  { group: "Trouble", q: "Tell me about a bug you were proud to find.", good: ["What users saw, in one sentence", "Your guess, and how you tested it", "The real cause, not only the fix", "What you changed so that it cannot come back"], more: "What would you do differently today?", read: "after-outage" },
];
export const mock = `Interview me for a junior backend engineer job. Be friendly, but do not help.

Ask me one question at a time, six in all: two where I explain an idea, two about data, one small design and one about trouble in production. After each answer, ask one question that goes deeper. If I say "I do not know", note it and go on.

At the end, give me an honest result: what was strong, what was wrong, what I left out, and the two things to study first. Quote my own words. Do not praise a weak answer. If you are not sure about a fact, say so.

Start with the first question now.`;

export type Small = { title: string; url: string; days: string; learn: string[]; done: string };
/** From roadmap.sh, free to read, in the order that helps. The days are our own estimate. */
export const ladder: Small[] = [
  { title: "Todo list API", url: "https://roadmap.sh/projects/todo-list-api", days: "3 days", learn: ["Routes and tables", "Sign up and sign in", "Pages of results"], done: "One person can never see the list of another" },
  { title: "Link shortener", url: "https://roadmap.sh/projects/url-shortening-service", days: "3 days", learn: ["A unique rule", "Redirects", "Counting clicks"], done: "The same code can never be given out twice" },
  { title: "Caching proxy", url: "https://roadmap.sh/projects/caching-server", days: "2 days", learn: ["HTTP headers", "What a cache may keep", "Clearing it"], done: "You can show which answers came from the cache" },
  { title: "Movie reservations", url: "https://roadmap.sh/projects/movie-reservation-system", days: "2 weeks", learn: ["Transactions", "Roles, such as admin", "Reports"], done: "Fifty requests for one seat, and only one wins" },
];
