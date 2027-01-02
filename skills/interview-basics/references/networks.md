# Computer networks

## Layers

Each layer has one job and trusts the one below.

- Question: Which layers does an engineer really use?
- Answer: HTTP on top, TCP or UDP below it, then IP, then the cable or the radio. The seven layers of OSI are mostly a way to talk.

## IP address

The number of a device in a network.

- Question: Why do we need IPv6?
- Answer: IPv4 has about 4.3 billion addresses, which is not enough. IPv6 has more than we can use.

## Subnet

A part of a network.

- Question: How many addresses are in a /24?
- Answer: 256. The first 24 bits name the network, and 8 bits are left. Two are usually reserved, so 254 devices.

## MAC address

The name of a network card, used only nearby.

- Question: How does a device find the MAC for an IP?
- Answer: It asks everybody in the local network with ARP: who has this IP?

## DNS

Turns a name into an IP address.

- Question: You changed the address and some people still see the old site. Why?
- Answer: The answer is kept until its time to live is over. Lower that time a day before you move.

## DHCP

Gives your device an address when it joins.

- Question: What else does it hand out?
- Answer: The size of the network, the way out to the internet, and which DNS server to ask.

## TCP

Everything arrives, and in order.

- Question: How does a connection begin?
- Answer: With three messages: SYN, SYN-ACK, ACK. Both sides now know that the other one hears them.

## UDP

Send and forget. Quick, without promises.

- Question: Why do calls use it?
- Answer: A late sound is useless. It is better to lose a small piece than to wait for it.

## Port

The number of a door on a machine.

- Question: Which ones should you know?
- Answer: 22 for SSH, 53 for DNS, 80 for HTTP, 443 for HTTPS, 5432 for PostgreSQL.

## HTTP

The language of the web: ask and answer.

- Question: What did HTTP/2 improve?
- Answer: Many answers share one connection at the same time. HTTP/3 goes on with QUIC over UDP, so one lost packet does not stop all.

## TLS

Makes the talk secret and proves who is there.

- Question: What does the lock in the browser not promise?
- Answer: That the site is honest. It says only that nobody can listen, and that the name belongs to this server.

## Certificate

A signed card that says: this key belongs to this name.

- Question: Who signs it?
- Answer: An authority that your device already trusts. If the card is too old or for another name, the browser warns you.

## Router and switch

A switch joins devices. A router joins networks.

- Question: Which one is your box at home?
- Answer: Both, and a radio and a firewall as well.

## NAT

Many devices share one public address.

- Question: Why can nobody call your laptop from outside?
- Answer: The router knows only connections that began inside. You must open a port, or use a tunnel.

## Firewall

Decides which traffic may pass.

- Question: What is a good first rule?
- Answer: Block everything from outside, then open only what you need.

## Proxy

Somebody in the middle who asks for you.

- Question: What is a reverse proxy?
- Answer: It stands in front of the servers and not in front of the users. It can handle TLS, caching and sharing the load.

## Latency

How long a message travels.

- Question: Can more bandwidth repair it?
- Answer: No. Distance and light set the limit. Come closer with a CDN, or make fewer trips.

## Bandwidth

How much fits through in a second.

- Question: A large file is slow, and ping is fine. Why?
- Answer: The line is narrow, or a lost packet made TCP slow down. Look at the loss before you buy a bigger line.

## WebSocket

A line that stays open in both directions.

- Question: When do you need it?
- Answer: For chats, games and live screens. If only the server talks, server-sent events are simpler.

## ping, traceroute, dig, curl

Four tools that find most faults.

- Question: The site does not open. What do you do?
- Answer: dig: is there an address? ping or traceroute: can I reach it? curl -v: what does the server answer? Go from below to the top.

## Practice

Watch your own traffic. It makes the words real.

1. Run dig, traceroute and curl -v on three websites.
2. Open Wireshark, load one page, and find the three messages of TCP.
3. Explain aloud what happens from Enter to the finished page. Five minutes, without notes.
4. Switch off your DNS, and describe what still works.

## Sources

- High performance browser networking, Ilya Grigorik: The whole book is online. Begin with the chapter on latency. https://hpbn.co/
- Learning center, Cloudflare: Short, clear pages on DNS, TLS and attacks. https://www.cloudflare.com/learning/
- Wireshark user guide, Wireshark: See every packet on your own machine. https://www.wireshark.org/docs/wsug_html_chunked/
