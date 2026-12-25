import type { Stage } from "./types";

const c = "2026-12-25";

export const models: Stage = {
  id: "models",
  title: "Language models",
  summary: "What is inside an LLM, how to adapt one, and how to call one from code.",
  modules: [
    {
      slug: "transformers-and-beyond",
      title: "Transformers and beyond",
      hours: 8,
      outcome: "Implement attention, and explain what newer architectures trade away.",
      keys: [
        { term: "Attention", def: "Each token decides which other tokens matter to it." },
        { term: "Query, key, value", def: "What I want, what I offer, what I pass on." },
        { term: "Causal mask", def: "Stops a token from seeing the future." },
        { term: "KV cache", def: "Saved keys and values, so they are not worked out again." },
        { term: "Mixture of experts", def: "Only part of the network runs for each token." },
      ],
      lesson: [
        { title: "Tokens look at each other", text: "In a transformer, **every token looks at other tokens and decides which ones matter to it**. Each token produces a query (what am I looking for), a key (what do I offer) and a value (what I pass on). Comparing queries with keys gives scores, softmax turns the scores into weights, and the output is a weighted mix of values." },
        { title: "No peeking ahead", text: "Text generators add a causal mask, so **a token can only look backwards**. Several attention heads run side by side, each free to follow a different kind of relationship. Attention has no sense of order by itself, so position information is added separately." },
        { title: "The price of attention", text: "The cost is the catch. Comparing every token with every other means **doubling the text quadruples the comparisons**. During generation, keys and values are cached so they are not recomputed. That cache is a big part of why long contexts use so much memory." },
        { title: "What comes after", text: "'Beyond' covers attempts to ease this. State space models such as Mamba compress history into a fixed-size state, so cost grows in line with length. Mixture-of-experts models keep attention but switch on only part of the network for each token. Neither is free: **a compressed state can lose detail, and experts still have to sit in memory**." },
      ],
      mistake: "Treating attention weights as an explanation of why the model answered as it did. They show where information flowed, not the reasoning.",
      watch: { title: "Neural networks series: the GPT and attention chapters", by: "3Blue1Brown", url: "https://3blue1brown.com/neural-networks", checked: c, why: "Chapters 5 and 6 draw the query, key and value steps one at a time." },
      read: [{ title: "How do Transformers work?", by: "Hugging Face", url: "https://huggingface.co/learn/llm-course/chapter1/4", checked: c, why: "Encoders, decoders and pretraining in plain terms." }, { title: "A visual guide to Mamba and state space models", by: "Maarten Grootendorst", url: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-mamba-and-state", checked: c, why: "The clearest route into the 'beyond' part. Free to read in full." }],
      build: { task: "Extend the attention sample to four heads and plot the weights for one sentence.", done: ["The output shape matches the input shape", "No token gives any weight to a later token", "You timed 500 and 1,000 tokens and explained the difference"] },
      quiz: [
        { q: "What is the causal mask for?", options: ["Hiding rude words", "Stopping a token from seeing later tokens", "Reducing the vocabulary"], answer: 1, why: "The model must predict the next token without being shown it." },
        { q: "Input length doubles. What happens to full attention comparisons?", options: ["They stay the same", "They double", "They go up about four times"], answer: 2, why: "Each token is compared with every other, so the work grows with the square of the length." },
        { q: "What does Mamba give up to scale better with length?", options: ["Direct access to every earlier token", "The ability to generate text", "Training on GPUs"], answer: 0, why: "It keeps a compressed summary of the past, so some detail can be lost." },
      ],
    },
    {
      slug: "peft",
      title: "Parameter-efficient fine-tuning (PEFT)",
      hours: 7,
      outcome: "Fine-tune a small model with LoRA, and judge whether you should have.",
      keys: [
        { term: "Fine-tuning", def: "More training on your own examples." },
        { term: "LoRA", def: "Freeze the model and train two small matrices beside it." },
        { term: "Rank", def: "How large those matrices are, and so how much they can learn." },
        { term: "QLoRA", def: "LoRA on a model stored in 4-bit form, to save memory." },
      ],
      lesson: [
        { title: "Train a small add-on", text: "Full fine-tuning updates every weight, which needs a lot of memory and leaves you with a full copy of the model per task. **PEFT methods freeze the model and train a small add-on instead.**" },
        { title: "Two thin matrices", text: "LoRA is the common choice. It represents the change to a weight matrix as the product of two thin matrices. In the sample, **a layer with about a million weights gets 16,384 trainable ones, or 1.6%**. One of the thin matrices starts at zero, so the model behaves exactly as before until training begins." },
        { title: "Start with a low rank", text: "Rank controls how much the add-on can learn, and it controls memory too. Start small and **only increase it if held-out results improve**. QLoRA goes further by storing the frozen weights in 4-bit form, which lets larger models fit on a single GPU." },
        { title: "Do you need it at all?", text: "Ask first whether you need this at all. Fine-tuning is good for a consistent format, tone or narrow skill. It is a poor way to add facts that change, because you must retrain to update them and cannot cite a source. **For facts, use retrieval.**" },
      ],
      mistake: "Fine-tuning before trying a better prompt with a few examples. Measure the prompt first, on the same test set.",
      watch: { title: "LLM fine-tuning crash course", by: "codebasics", url: "https://www.youtube.com/watch?v=IIvORO248Zs", why: "A complete fine-tuning run from data to result." },
      read: [{ title: "LoRA conceptual guide", by: "Hugging Face PEFT", url: "https://huggingface.co/docs/peft/main/conceptual_guides/lora", checked: c, why: "Explains the method and what each LoraConfig setting does." }],
      build: { task: "Fine-tune a model under 2 billion parameters with LoRA to produce one strict output format. A free notebook GPU is enough.", done: ["You compared prompt-only and fine-tuned results on the same 50 held-out examples", "You recorded the trainable parameter count and training time", "You wrote a two-line verdict on whether it was worth it"] },
      quiz: [
        { q: "What does LoRA train?", options: ["All the weights, more slowly", "Two small matrices added to frozen weights", "Only the tokenizer"], answer: 1, why: "The original weights stay frozen, so memory use and file size drop sharply." },
        { q: "Your prices change weekly. What should you do?", options: ["Fine-tune every week", "Increase the LoRA rank", "Retrieve prices at question time"], answer: 2, why: "Changing facts belong in a data source the system can look up and cite." },
        { q: "Why does one LoRA matrix start at zero?", options: ["So the model is unchanged when training starts", "To save disk space", "Because gradients cannot be negative"], answer: 0, why: "The product of the two matrices is zero, so you begin from the original model's behaviour." },
      ],
    },
    {
      slug: "generative-ai-with-langchain",
      title: "Generative AI essentials with LangChain",
      hours: 6,
      outcome: "Call a model from code and get back validated, structured data.",
      keys: [
        { term: "Messages", def: "System sets the rules, user gives the task." },
        { term: "Chain", def: "Steps joined together, each feeding the next." },
        { term: "Structured output", def: "A reply that fits a schema your code can use." },
        { term: "Validation", def: "Checking the reply before you trust it." },
      ],
      lesson: [
        { title: "It is only a request", text: "An LLM call is an HTTP request. You send a list of messages and get one back. System messages set the rules, user messages carry the task, and **nothing is remembered between calls unless you send it again**." },
        { title: "Join steps together", text: "LangChain wraps this so you can swap providers and join steps together. In the sample, a prompt template, a model and a parser are chained with the | operator, and data flows left to right. The model there is a stand-in, so **you can test the wiring without a key or a bill**." },
        { title: "Ask for a shape", text: "Structured output is what makes a model useful inside software. Ask for a schema, then validate what comes back. **Valid JSON is not the same as correct content**: a well-formed date can still be the wrong date." },
        { title: "Plan for failure", text: "Plan for failure from the first day. Calls time out, hit rate limits and return nonsense. Set a timeout, retry a limited number of times, log token usage, and **decide what the user sees when it all fails**. Learn the plain API too, so you know what the framework is doing for you." },
      ],
      mistake: "Copying old tutorials. LangChain's interface has changed a lot, so check that examples match the version you installed.",
      watch: { title: "Generative AI using LangChain", by: "CampusX", url: "https://www.youtube.com/playlist?list=PLKnIA16_RmvaTbihpo4MtzVm4XOQa0ER0", why: "A patient, step-by-step playlist. Compare its code with the current docs as you go." },
      read: [{ title: "LangChain quickstart", by: "LangChain docs", url: "https://docs.langchain.com/oss/python/langchain/quickstart.md", checked: c, why: "The current way to create an agent. Trust it over any video when they disagree." }],
      build: { task: "Turn 20 messy support emails into validated records with product, urgency and summary.", done: ["Every record passes schema validation or is reported as failed", "The provider can be changed in one place", "You logged the tokens and cost for the whole run"] },
      quiz: [
        { q: "Does a chat model remember your previous API call?", options: ["Yes, for an hour", "Only if you use LangChain", "No, you send the history again"], answer: 2, why: "Each call stands alone. Memory is something your application adds." },
        { q: "The model returns valid JSON. What do you know?", options: ["The values are correct", "Only that the format is right", "The model used a tool"], answer: 1, why: "Format and truth are separate checks." },
        { q: "Why test a chain with a fake model?", options: ["It checks your wiring quickly, for free, with the same result each time", "It measures real answer quality", "It trains the real model"], answer: 0, why: "Quality still has to be measured against the real model." },
      ],
    },
  ],
};
