# AI inference engineer: reading

## What to read in the documentation

### vLLM
- Quickstart (https://docs.vllm.ai/en/latest/getting_started/quickstart/): Serve one model
- Architecture overview (https://docs.vllm.ai/en/latest/design/arch_overview/): What happens to a request
- Optimisation and tuning (https://docs.vllm.ai/en/latest/configuration/optimization/): The settings that matter
- Quantization (https://docs.vllm.ai/en/latest/features/quantization/): Less memory
- Benchmarking (https://docs.vllm.ai/en/latest/benchmarking/): Measure before you change
- Skip for now: Developer pages about adding a model

### SGLang
- Install, then send one request: See it work first
- Prefix reuse: Its best idea: finished beginnings are used again
- Structured outputs: Answers in a fixed shape
- Skip for now: Settings for hundreds of GPUs

### llama.cpp
- The quick start in the README (https://github.com/ggml-org/llama.cpp): A model on your laptop
- The server example: An API of your own
- Quantization notes: What you give up for size
- Skip for now: Building for rare chips
