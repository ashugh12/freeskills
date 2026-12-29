---
name: learn-cloud
description: Teaches the skills of the job "cloud and devops engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# Cloud and DevOps engineer

Ship often and sleep well. A normal day: Automate a release, watch the system and make the next failure smaller.

From FreeSkills, free and open source: https://thefreeskills.com/tech/cloud/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. Cloud computing and AWS, freeCodeCamp, YouTube: https://www.youtube.com/watch?v=jWdEM6XLKqI
   About 2 days, two hours a day. Must take: Regions, networks and storage; Paying only for what you use; Access rules. Leave for later: Memorising product names.
2. Introduction to Linux, LFS101, Linux Foundation: https://training.linuxfoundation.org/training/introduction-to-linux/
   About 5 days, two hours a day. Must take: Files, users and permissions; Processes and logs; Text tools and scripts. Leave for later: Desktop chapters.
3. The SRE books, Google: https://sre.google/books/
   About 4 days, two hours a day. Must take: Service level goals; Monitoring; Learning from incidents. Leave for later: Chapters about Google's own tools.

## What to read in the documentation

### Docker
- What is a container? (https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/): The idea in ten minutes
- What is an image? (https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/): What a container starts from
- Writing a Dockerfile (https://docs.docker.com/get-started/docker-concepts/building-images/writing-a-dockerfile/): Your own recipe
- What is Docker Compose? (https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-docker-compose/): Several containers together
- Skip for now: Swarm, and every networking option

### Terraform
- Infrastructure as code (https://developer.hashicorp.com/terraform/tutorials/aws-get-started/infrastructure-as-code): The idea
- Create (https://developer.hashicorp.com/terraform/tutorials/aws-get-started/aws-create): One machine from a file
- Manage (https://developer.hashicorp.com/terraform/tutorials/aws-get-started/aws-manage): Change it safely
- Destroy (https://developer.hashicorp.com/terraform/tutorials/aws-get-started/aws-destroy): So that you pay nothing
- Skip for now: The paid cloud service

### Kubernetes
- Create a cluster (https://kubernetes.io/docs/tutorials/kubernetes-basics/create-cluster/): A small one on your laptop
- Deploy an app (https://kubernetes.io/docs/tutorials/kubernetes-basics/deploy-app/): Say what should run
- Explore your app (https://kubernetes.io/docs/tutorials/kubernetes-basics/explore/): Look inside when it fails
- Expose your app (https://kubernetes.io/docs/tutorials/kubernetes-basics/expose/): Let others reach it
- Scale and update (https://kubernetes.io/docs/tutorials/kubernetes-basics/scale/): More copies, then a new version
- Skip for now: Building a cluster by hand

### Prometheus
- First steps (https://prometheus.io/docs/introduction/first_steps/): Your first graph
- Metric types (https://prometheus.io/docs/concepts/metric_types/): Four kinds of number
- Querying basics (https://prometheus.io/docs/prometheus/latest/querying/basics/): Ask a question
- Alerting rules (https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/): Wake somebody only when needed
- Skip for now: Running it for years

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [what will you run], for [who depends on it]. The main thing it does: [what is the one path]. It works with: [what does it need]. The hardest moment: [what is the hardest hour]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks.

Check: Can you say what will not be built?

### 2. Choose a design
Using our page, design [what will you run] with Docker, GitHub Actions, Terraform and one cloud inside its free limits.

Give me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how [what would be a disaster] is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision.

Check: Can you say what the simple one gives up?

### 3. Build one thin path
Build only this path: [what is the one path]. Use Docker, GitHub Actions, Terraform and one cloud inside its free limits.

Write the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test.

Check: Did you see the test fail before it passed?

### 4. Attack it
Be a strict reviewer of [what will you run]. Look at the work itself, not at my description. Do not praise it.

Look for: ways to reach [what would be a disaster], wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.

For each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose.

Check: Is there a check for each problem you repaired?

### 5. Prove it with numbers
Plan a test of [what will you run] at its hardest moment: [what is the hardest hour]. Load it with k6 at ten times the normal traffic, then switch one server off in the middle.

Write the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.

Check: What is the first limit, and at what number?

### 6. Run it for real
Prepare [what will you run] for real use by [who depends on it].

1. Automatic checks on each change.
2. Watch errors, slowness, traffic and how full it is. One alert wakes a person, with the first steps in it.
3. A way back in one command, and a test that it works.
4. A README: what it does, how to run it, the design, its limits and the numbers from our test.

Then break one thing on purpose without telling me what, and let me find it.

Check: Could a stranger run it from the README?

## Open source to add to

- Kubernetes docs (https://github.com/kubernetes/website): The pages thousands of engineers learn from. Repair one page that confused you.
- Grafana (https://github.com/grafana/grafana): Draws the numbers of running systems. A small panel or docs issue.
- Prometheus (https://github.com/prometheus/prometheus): Collects those numbers. Read one closed issue before you take an open one.

## Practice, 15 minutes a day

- Automate one thing that you did by hand yesterday.
- Fix one broken server on SadServers.
- Read one outage report and find the missing alarm.
- Delete one cloud resource or permission nobody needs.
- Explain what happens when you type a web address.
