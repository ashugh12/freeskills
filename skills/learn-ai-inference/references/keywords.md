# AI inference engineer: keywords

## Keywords

A star marks a word that is often asked in interviews.

### Need to know
- Benchmark: A fair, repeatable speed test.
- Cache: Small, very fast memory.
- Concurrent users: People asking at the same moment.
- Container: The server and all it needs in one box.
- Core: One worker inside a chip.
- Cost per million tokens: The usual price unit.
- CPU: The general chip. It feeds the GPU.
- CUDA: NVIDIA's way to program its GPUs.
- FLOPS: Sums per second.
- GPU *: A chip that does many small sums at once.
- Inference *: Running a trained model to get an answer.
- Latency *: How long one request takes.
- Layer: One stage of the model.
- Memory bandwidth: How fast numbers reach the chip. Often the real limit.
- Model server: A program that keeps a model ready and answers requests.
- NVLink: A fast road between GPUs.
- p50 and p99: The middle user's wait, and the wait that 99 of 100 stay under.
- Parameter: One of those numbers. "7B" means seven billion.
- PCIe: The road between CPU and GPU.
- Prompt: The text that goes in.
- PyTorch: The usual library for models.
- Queue: Requests that wait for a place.
- Streaming *: Sending words as they are made.
- Tensor: A table of numbers with any number of sides.
- Throughput *: How much work is finished each second.
- Time per output token *: The pace of the words after that.
- Time to first token *: How long until the first word appears.
- Timeout: When you stop waiting.
- Token *: A piece of a word.
- Training: Teaching the model before that.
- Uptime: How much of the time it works.
- VRAM *: The memory on the GPU. Often the first limit.
- Weights: The learned numbers in the model.

### Technical
- All-reduce: GPUs share their numbers and all get the sum.
- Attention *: Each word looks at the earlier words that matter.
- Autoregressive *: Each new token depends on all before it.
- Autoscaling: Adding and removing copies with demand.
- Cache-aware routing: Sending a request to the copy that already knows its beginning.
- Chunked prefill *: Cutting a long prompt into parts, so others keep moving.
- Compilation: Turning the model into code for one chip.
- Continuous batching *: New requests join as soon as others finish.
- Data parallelism *: Each GPU has the whole model and its own requests.
- Decode *: Writing the answer, one token at a time. Limited by memory speed.
- Disaggregated serving *: Prefill and decode on different machines.
- Distillation *: Teaching a small model to copy a large one.
- Feed-forward network *: The part of each layer that works on one token alone.
- Flash attention *: The same attention, arranged to move less data.
- Grouped-query attention *: Heads share keys and values, so the KV cache is smaller.
- INT8, INT4 and FP16 *: Common number sizes, from 4 to 16 bits.
- Interconnect: The roads between GPUs.
- Kernel fusion *: Joining several GPU steps into one.
- KV cache *: Saved attention results, so old tokens are not worked out again.
- KV cache transfer: Sending the cache between machines.
- Load balancing: Sending each request to a good copy.
- Logits *: Raw scores for each possible next token.
- Mixture of experts *: Only a few parts of the model work on each token.
- Multi-head attention *: Several attentions side by side.
- Offloading: Moving parts to slower memory.
- PagedAttention *: Stores the KV cache in small pages, so little memory is wasted.
- Pipeline parallelism *: Each GPU has some of the layers.
- Positional encoding *: Tells the model the order of words. RoPE is common.
- Prefill *: Reading the prompt, all tokens together. Limited by sums.
- Prefix caching *: Reusing the work for a repeated beginning.
- Pruning *: Removing parts that matter little.
- Quantization *: Fewer bits per number, for less memory and more speed.
- Replica: One full copy of the server.
- Softmax *: Turns scores into chances.
- Speculative decoding *: A small model guesses, the large one checks several tokens at once.
- Static batching *: Everybody waits for the longest answer.
- Tensor parallelism *: Each layer is split over several GPUs.
- Transformer *: The design behind today's language models.

### For building
- Admission control: Refuse early instead of failing late.
- Amdahl's law *: The part you cannot speed up sets the limit.
- Batch size trade-off: Bigger batches finish more, and make each user wait longer.
- Bottleneck: The slowest part. Only that one matters now.
- Canary release: A few users get the new version first.
- Cold start: The wait while a model loads.
- Compute-bound and memory-bound *: Waiting for sums, or waiting for data.
- Fallback model: A smaller one when the large one is full.
- GGUF: A file format for models in llama.cpp.
- Goodput: Work finished within the promised time.
- KV cache size *: Layers, heads, length and users multiplied. It grows with each token.
- Little's law: People inside equals arrivals per second times seconds each stays.
- LoRA serving: One base model with many small add-ons.
- Model memory *: Parameters times bytes. 7 billion at 2 bytes is 14 GB.
- Observability: Numbers and traces that let you ask why.
- On-device: Running on a phone or laptop.
- OpenAI-compatible API: The common shape of requests that most tools accept.
- Profiling: Measuring where the time goes, before changing anything.
- Quality check: Making sure a faster version still answers well.
- Rate limit: A cap per user.
- Roofline model *: A drawing that shows which of the two limits you.
- Sampling *: How the next token is chosen: greedy, top-k or top-p.
- SLO *: The speed and quality you promise yourself.
- Structured decoding: Allowing only tokens that fit a fixed shape.
- Tokens per watt: How much work you get from the power.
- Utilization: How busy the GPU is. High can still be wasteful.
- Warm-up: Running a few requests before real ones.
