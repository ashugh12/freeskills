# 34 points, in 5 parts

## Safe

### Secrets stay on the server

- Without it: Anybody can open your website and read a key that is in its code.
- Task: Search the whole project, the built files and the git history for keys, passwords and tokens. List each one with its place. Do not print the secret itself. Then move every use to the server, read it from the environment, and add the file to .gitignore. Tell me which keys I must replace, because they were visible before.
- It works when: Open the site, press F12, and search all files for the first letters of your key. You find nothing.
- Leave it out when: Never. Do this one first.

### Each person sees only their own things

- Without it: Somebody changes a number in the address and reads another person's order.
- Task: Look at my code first and tell me in three lines how it works today. Then list every address of the API that reads or changes data of a person. For each, show the line that checks the owner. Add the check where it is missing, on the server and not only in the page. Write one test for each: person A asks for a thing of person B and gets 404.
- It works when: Log in as A, copy the address of something, log in as B and open it. You see nothing.
- Leave it out when: Your app has no accounts.

### Passwords are never stored

- Without it: One stolen database, and your users lose their accounts everywhere.
- Task: Check how passwords are handled. If I can use a ready login service or a well known library, recommend that first. If we keep our own, store only an Argon2id hash with the settings OWASP recommends, allow long passwords, and make the error the same for a wrong name and a wrong password.
- It works when: Look into the users table. You cannot read a single password.
- Leave it out when: People log in with Google or a link by email.

### Input is never part of a command

- Without it: A name such as ' OR 1=1 opens your whole database.
- Task: Find every place where text from a user becomes part of a SQL query, a shell command, a file path or HTML. Show me the list. Change SQL to parameters, avoid the shell, and let the framework escape HTML. Add a test for each with a nasty input.
- It works when: Use O'Brien <b>test</b> as a name. It is shown exactly like that.
- Leave it out when: Never, if anybody can type anything.

### Somebody knocks a thousand times

- Without it: A program tries passwords all night, or uses up your paid AI credit.
- Task: Look at my code first and tell me in three lines how it works today. Then add limits: login by account and by address, and every call that costs money by account and by day. Answer 429 with a Retry-After header. Keep the counters somewhere that all servers share. Write the numbers in one file, so that I can change them.
- It works when: Send 50 logins with a loop. After a few you get 429.
- Leave it out when: Only you use the app.

### The login cookie is locked

- Without it: A script on your page steals the login.
- Task: Check how the login is kept in the browser. Use a cookie with HttpOnly, Secure and SameSite=Lax, and not localStorage. Add protection against requests that come from other sites. Logging out must end the session on the server too.
- It works when: In the browser tools, document.cookie does not show the login.
- Leave it out when: There is no login.

### People can leave

- Without it: Somebody asks you to delete their data, and you do not know where it is.
- Task: List every place where we keep something about a person: tables, files, logs, emails, other services. Then build two functions: download my data, and delete my account. Tell me what must be kept by law, and ask me to check that with somebody who knows.
- It works when: Make a test account, delete it, and search the database for its email.
- Leave it out when: You keep nothing about anybody.

## Fast

### Measure before you repair

- Without it: You spend a week on the wrong part.
- Task: Do not change anything yet. Measure the slowest five pages and the slowest five API calls, on a slow phone and a slow network. Show a table with the time and the reason. Then tell me which single change would help most.
- It works when: You have numbers from before, written down.
- Leave it out when: Never. Without it, all others are guesses.

### One list, not a hundred queries

- Without it: A page with 50 orders asks the database 51 times.
- Task: Log every database query for one page view and count them. Where the same query runs once for each row, replace it with one join or one query for all ids. Show the count before and after.
- It works when: The number of queries stays the same when the list gets longer.
- Leave it out when: You have no database.

### The database finds it at once

- Without it: It was quick with ten rows, and takes four seconds with a million.
- Task: Take our five slowest queries. Run EXPLAIN for each and show me the important line. Suggest one index at a time, say what it costs when writing, and measure again. Do not add an index that no query uses.
- It works when: EXPLAIN shows that an index is used.
- Leave it out when: The table will never have more than a few thousand rows.

### Small pictures

- Without it: A photo of 6 MB for a space as large as a stamp.
- Task: Find all images. Make WebP or AVIF in the sizes that are really shown, and set width and height. Pictures below the first screen load later. The large picture at the top must load first, not later.
- It works when: Load the page with the network tools open. All pictures together are below 500 KB.
- Leave it out when: There are no photos.

### Long lists in pieces

- Without it: The app loads all 20,000 customers and freezes.
- Task: Find every call that returns a whole list. Return 50 at a time with a cursor, sorted in a fixed order, and a limit that the client cannot raise. Change the page so that it loads more when needed.
- It works when: Ask for limit=1000000. You still get 50.
- Leave it out when: The list can never grow.

### Search waits for you

- Without it: Eight letters, eight requests, and the answers come in the wrong order.
- Task: In the search box, wait 250 milliseconds after the last letter, cancel the request before, and ignore answers that arrive late. Keep the old results visible while new ones load.
- It works when: Type quickly with the network tools open. You see one request.
- Leave it out when: The search runs inside the browser.

### Do not work twice

- Without it: The same heavy sum for every visitor.
- Task: Look at my code first and tell me in three lines how it works today. Then find what is slow and the same for many people. Suggest a cache for it: where, for how long, and what makes it old. Never cache anything private for everybody. Do not add a new service if the database or the CDN can do it.
- It works when: The second visit is much quicker, and a change is visible within the time you chose.
- Leave it out when: Nothing is slow yet. A cache brings its own faults.

## Pleasant

### Four faces of every screen

- Without it: An empty white page, and nobody knows why.
- Task: Go through every screen and list what it shows while loading, when it is empty, when something fails, and when all is well. Build the missing ones. The empty one says what to do next. The failed one says what happened and has a button to try again.
- It works when: Switch the network off and open each page.
- Leave it out when: Never.

### Nothing jumps

- Without it: You want to press Cancel, a picture loads, and you press Buy.
- Task: Find what moves while the page loads. Reserve the space for pictures, fonts, messages and lists. Do not push content down when something arrives late.
- It works when: Lighthouse shows a layout shift below 0.1.
- Leave it out when: Never, it is cheap.

### It works on a cheap phone

- Without it: Half of your visitors cannot reach the button.
- Task: Check every page at 360 pixels wide, with large text, and with the keyboard open. List what overlaps, is cut off or is smaller than 44 pixels to touch. Repair it without a separate mobile version.
- It works when: Use your own app for one day on the oldest phone you can find.
- Leave it out when: It is a tool for your own desk.

### It works without a mouse

- Without it: People who cannot use a mouse, or cannot see, are locked out.
- Task: Go through the three most important tasks with the keyboard only. Use real buttons, links and labels. Show where the focus is. Give pictures a text. Check the contrast. List what I must test with a screen reader myself.
- It works when: Put the mouse away and finish one task.
- Leave it out when: Never.

### It answers at once

- Without it: You press Like, and nothing happens for a second. So you press again.
- Task: For small actions that nearly always work, show the result at once and take it back with a message if the server says no. Do not do this for payments or for deleting. Switch a button off while it is working.
- It works when: Press twice, quickly. It happens once.
- Leave it out when: The action must be certain first.

### Errors in plain language

- Without it: "Error 500: undefined" and a visitor who never comes back.
- Task: Collect every message that a user can see. Rewrite each: what happened, and what they can do now. No codes alone, no blame. Keep the technical part in the log, with a number that the user can send us.
- It works when: Show three messages to a friend who does not code.
- Leave it out when: Never.

### Forms forgive

- Without it: Ten fields filled in, one mistake, and everything is gone.
- Task: Check all forms: keep what was typed after an error, show the mistake beside the field, use the right keyboard for numbers and email, and let the browser fill in names and addresses.
- It works when: Make a mistake on purpose in the last field.
- Leave it out when: You have no forms.

## Ready to grow

### The server remembers nobody

- Without it: You start a second server, and half of the people are logged out.
- Task: Find everything that lives only in the memory or on the disk of one server: sessions, uploads, counters, timers. Move each to a shared place. Then run two copies side by side and test the login, an upload and a timer.
- It works when: Stop one copy while you use the app. You notice nothing.
- Leave it out when: One server is enough, and a short break is fine.

### Slow work waits outside

- Without it: Somebody waits 20 seconds because an email is being sent.
- Task: Find work that a visitor need not wait for: emails, pictures, reports. Put it into a queue. Use the database as the queue if we have only a few jobs. Each job may run twice without harm, and a job that fails five times goes to a list that I can read.
- It works when: Stop the worker and use the app. Start it again, and the work gets done.
- Leave it out when: Everything takes less than a second.

### Twice is the same as once

- Without it: The network breaks, the app tries again, and the customer pays twice.
- Task: List all actions that cost money or send something. Give each a key that the client makes. Store the key with the result, in the same transaction. The same key returns the first result.
- It works when: Send the same order twice with curl. There is one order.
- Leave it out when: Nothing costs money or sends anything.

### Do not wait for ever

- Without it: A payment service is slow, and your whole app stands still.
- Task: List every call to another service. Give each a time limit, a few retries with growing and uneven pauses, and a plan for when it stays silent. Retry only what may safely run twice. Stop asking for a while when it keeps failing.
- It works when: Let one service answer after 60 seconds in a test. The app stays usable.
- Leave it out when: You call nobody else.

### The database has a door

- Without it: Too many connections, and nobody gets in.
- Task: Find out how many database connections one copy of the app may open, how many copies can run, and what the database allows. Set a pool that fits. Tell me if our host needs a special pooler.
- It works when: Send 200 requests at once. There are no connection errors.
- Leave it out when: You have no database.

### Try the crowd before it comes

- Without it: Your post goes viral and the site is gone in ten minutes.
- Task: Write a small load test for our three most used pages. Start with today's traffic, then 10 times that. Run it on a copy, never on the live site. Show me what breaks first and at which number.
- It works when: You know the number.
- Leave it out when: You are glad about every single visitor.

## Reliable

### A backup that you have tested

- Without it: You have backups. Nobody ever tried to open one.
- Task: Set up a daily backup of the database and the uploads, in another account or place, kept for 30 days. Then write the steps to restore it, and do them once into an empty copy. Write down how long it took and how much data was lost.
- It works when: You restored it yourself, and the app runs on the copy.
- Leave it out when: Everything can be made again in an hour.

### One command back

- Without it: A bad release on Friday evening.
- Task: Make going back to the version before one command, and test it. Check if our database changes still work with the old code. If not, split them: first add, then use, and remove in a later release.
- It works when: Release something silly, and go back in under five minutes.
- Leave it out when: Never.

### Three tests that matter

- Without it: You repair the basket and break the login.
- Task: Write tests only for the three things that would hurt most: log in, the main task, and paying. They run against a real test database, on every change, in under five minutes. Show me each test failing once before it passes.
- It works when: Break the login on purpose. The release stops.
- Leave it out when: It is a demo for this week.

### Logs you can search

- Without it: A customer writes "it did not work yesterday", and you have nothing.
- Task: Write logs as JSON with time, level, a number for the request, and the user's id. Give the same number to the user when there is an error. Never log passwords, tokens, card numbers or whole messages.
- It works when: Take a number from an error and find the whole story in a minute.
- Leave it out when: Never, once strangers use it.

### You hear it before they tell you

- Without it: The site is down all night, and you learn it from a comment.
- Task: Set up two things: a check from outside every minute, and an alarm when errors or the slowest 5 percent of answers go above a limit. Send it to one place that I really read. No alarm without something I can do about it.
- It works when: Switch the app off. Your phone rings.
- Leave it out when: Nobody would notice.

### Old packages are open doors

- Without it: A known hole, repaired six months ago, but not in your app.
- Task: List packages with known holes and packages that nobody looks after any more. Update one group at a time and run the tests after each. Turn on automatic pull requests for security updates.
- It works when: npm audit, or the tool for your language, shows nothing serious.
- Leave it out when: Never.

### A limit on the bill

- Without it: A loop runs all weekend, and Monday brings a bill of 3,000 dollars.
- Task: List every service that can cost more when it is used more. For each, tell me where to set a hard limit or at least an alarm, and what happens to users when it is reached. Show me the worst case for one month.
- It works when: You found the page with the limit and set it.
- Leave it out when: Everything is on a free plan that simply stops.
