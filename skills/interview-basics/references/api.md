# API development

## API

A fixed way to ask a program for something.

- Question: Explain it to your grandmother.
- Answer: A waiter. You order from the menu and get your food. You never walk into the kitchen.

## REST

Things have addresses, and verbs act on them.

- Question: What makes an API RESTful?
- Answer: Each thing has its own address, normal HTTP verbs are used, and the server need not remember the last request.

## HTTP methods

GET reads, POST creates, PUT and PATCH change, DELETE removes.

- Question: What is the difference between PUT and PATCH?
- Answer: PUT replaces the whole thing. PATCH changes only the parts you send.

## Status codes

A number that says how it went.

- Question: Is it 401 or 403?
- Answer: 401: I do not know who you are. 403: I know you, and you may not do this.

## Headers

Notes beside the content.

- Question: Name two that you use.
- Answer: Content-Type says what the body is. Authorization says who is asking.

## JSON

Text that both people and programs can read.

- Question: Why should money not be a decimal number in it?
- Answer: Many programs read decimals with tiny errors. Send the smallest unit as a whole number, such as 1999 cents.

## Path and query

The path names the thing. The query filters.

- Question: Where does a search word go?
- Answer: In the query: /books?author=tagore. The path is for one thing: /books/42.

## Validation

Checking what comes in.

- Question: The website checks the form already. Why again?
- Answer: Anybody can call your API without your website. Never trust what comes from outside.

## Error messages

What went wrong, and what to do.

- Question: What belongs into one?
- Answer: A fixed code for programs, a sentence for people, and the field that is wrong. No inner details of your server.

## Authentication

Who are you?

- Question: How is it different from authorization?
- Answer: Authentication checks who you are. Authorization checks what you may do.

## JWT

A signed note that says who you are.

- Question: Can the user read it?
- Answer: Yes. It is signed, not secret, so nobody can change it unseen. Never put a secret in it, and let it end soon.

## OAuth

Lets an app in without giving it your password.

- Question: What happens when you press "Sign in with Google"?
- Answer: Google asks you, then gives the app a limited token. The app never sees your password.

## API key

A secret that names an app.

- Question: Why must it never be in the code of a website?
- Answer: Everybody can read the code of a page. Keep the key on your server.

## Rate limit

How many requests are allowed.

- Question: Which answer do you send when it is too much?
- Answer: 429, with a Retry-After header that says when to come back.

## Pagination

Long lists in pieces.

- Question: Why can a page number skip or repeat things?
- Answer: New rows push the others along while somebody reads. A cursor remembers the last item and goes on from there.

## Versioning

Old apps keep working when you change something.

- Question: When do you need a new version?
- Answer: When you remove or rename something, or change its meaning. Adding a new optional field is usually safe.

## Idempotency key

A mark that makes a repeated request harmless.

- Question: The network broke after "pay". May the app try again?
- Answer: Yes, with the same key. The server returns the first result and does not take the money twice.

## CORS

A browser rule about which sites may ask.

- Question: It works in the terminal and fails in the browser. Why?
- Answer: Only browsers enforce it. The server must say which sites are allowed. It is no protection for the API itself.

## GraphQL and gRPC

Ask for exact fields, or call very quickly.

- Question: When would you not choose REST?
- Answer: GraphQL helps when many screens need different parts. gRPC fits quick calls between your own services.

## Webhook

The other side calls you when something happens.

- Question: How do you know that the call is real?
- Answer: Check the signature with a shared secret, answer quickly, and expect the same message twice.

## Practice

Use three good ones before you build your own.

1. Call the GitHub API with curl, and read the headers.
2. Build a small API for a list of books: read, add, change, delete.
3. Send it nonsense: no name, a huge number, the same request twice.
4. Write one page that lets a stranger use it in five minutes.

## Sources

- HTTP, guides and reference, MDN: The place to look things up. https://developer.mozilla.org/en-US/docs/Web/HTTP
- Idempotent requests, Stripe: How a payment company makes a second try safe. https://docs.stripe.com/api/idempotent_requests
- Top ten API risks, OWASP: What goes wrong most often. https://api-security.owasp.org/
