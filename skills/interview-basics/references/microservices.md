# Microservices

## Microservice

A small program with one job and its own data.

- Question: When should you not use them?
- Answer: With a small team or a young product. You would pay for networks, releases and watching before you have the problem they solve.

## Service boundary

Where one ends and the next begins.

- Question: How do you find a good one?
- Answer: Along the business: orders, payments, stock. A bad cut shows itself when every change touches three services.

## API gateway

One front door for all services.

- Question: What does it do?
- Answer: It checks who is asking, limits how often, and sends the request to the right service.

## Service discovery

How services find each other.

- Question: Why not write down the address?
- Answer: Copies come and go all the time. A name is looked up, and the platform knows where the copies are now.

## Waiting or telling

Ask and wait, or leave a message.

- Question: When is a message better?
- Answer: When nobody needs the answer now, such as sending an invoice. The other service may even be down for a while.

## Message broker

The post office between services.

- Question: Kafka or RabbitMQ?
- Answer: Kafka keeps a log that many can read again. RabbitMQ hands out tasks. For a few jobs, a table in your database can be enough.

## Event

A note that something has happened.

- Question: How is it different from a command?
- Answer: "Order placed" is a fact, and anybody may react. "Send the invoice" is an order to one service.

## A database for each

No service reads the tables of another.

- Question: Why is a shared database a trap?
- Answer: Nobody can change a table without breaking the others. Then you have all the costs of services and none of the freedom.

## Saga

A long transaction in small steps, each with a way back.

- Question: The payment works, but the room is gone. What now?
- Answer: Run the steps back: return the money, tell the guest. Each step needs its own undo.

## Outbox

Save the change and the message together.

- Question: You saved the order, then crashed before sending the event. How do you avoid that?
- Answer: Write the event into a table in the same transaction. Another process sends it afterwards.

## Circuit breaker

Stops calling a service that keeps failing.

- Question: Why not simply keep trying?
- Answer: Everybody would wait, and the sick service would never recover. The breaker fails at once and tests again after a while.

## Retry with a pause

Try again, later and later.

- Question: What is a retry storm?
- Answer: All clients try again at the same moment and knock the service over again. Longer and uneven pauses prevent that.

## Timeout

The moment you stop waiting.

- Question: How long should it be?
- Answer: A little longer than nearly all normal answers need, and shorter than the patience of the one who asks you.

## Container

A program packed with everything it needs.

- Question: How is it different from a virtual machine?
- Answer: A container shares the core of the system with others, so it is small and starts quickly. A virtual machine brings a whole system.

## Kubernetes

Keeps the wanted number of containers running.

- Question: What is a pod?
- Answer: The smallest thing it runs: one container, or a few that belong together and share an address.

## Service mesh

A helper beside each service that handles its network.

- Question: What do you get from it?
- Answer: Encryption, retries and numbers without changing the code. It is also one more thing to understand at night.

## Distributed trace

One number that follows a request everywhere.

- Question: A page is slow and ten services are involved. Where do you look?
- Answer: Open the trace of one slow request. It shows how long each service took.

## Central logs

All logs in one place.

- Question: What must every line have?
- Answer: The time, the service, the level and the number of the request. No passwords and no private data.

## Canary release

A few people get the new version first.

- Question: What do you watch?
- Answer: Errors and speed of the new version beside the old one. If it is worse, go back by itself.

## Contract test

Checks that two services still understand each other.

- Question: Why not test everything together?
- Answer: Tests of the whole are slow and break often. A contract test needs only the agreed form of question and answer.

## Practice

Build one good program first. Then cut out one piece.

1. Write a small shop as one program, with orders and invoices as separate parts.
2. Move the invoices into a service of their own, and talk through a queue.
3. Switch the invoice service off and place an order. Nothing may be lost.
4. Write down what became harder. That list is your interview answer.

## Sources

- Microservice patterns, Chris Richardson: Each pattern with its problem and its price. https://microservices.io/patterns/index.html
- Microservices, James Lewis and Martin Fowler: The article that explained the idea. https://martinfowler.com/articles/microservices.html
- Monolith first, Martin Fowler: Two minutes that can save a year. https://martinfowler.com/bliki/MonolithFirst.html
