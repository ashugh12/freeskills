/** Which pages of the documentation to read, in order, and what to leave. Titles and addresses were read from the sites on 26 December 2026. */
export type DocPart = { tool: string; home: string; read: [title: string, url: string | null, why: string][]; skip: string };
/** Open source projects a learner can add to. `label` had open issues when we looked. */
export type Give = { repo: string; name: string; what: string; first: string; label: string };
export const giveSeen = "26 December 2026";

const D = (tool: string, home: string, skip: string, ...read: [string, string | null, string][]): DocPart => ({ tool, home, skip, read: read.map(([t, u, w]) => [t, u && !u.startsWith("http") ? home + u : u, w]) });
const G = (repo: string, name: string, what: string, first: string, label = "good first issue"): Give => ({ repo, name, what, first, label });
const next = D("Next.js", "https://nextjs.org/learn/dashboard-app/", "Authentication, until a real user needs it", ["Creating layouts and pages", "creating-layouts-and-pages", "How a file becomes a page"], ["Navigating between pages", "navigating-between-pages", "Links that feel instant"], ["Fetching data", "fetching-data", "Asking for data on the server"], ["Static and dynamic rendering", "static-and-dynamic-rendering", "When the HTML is made"], ["Handling errors", "error-handling", "What people see when it fails"]);
const langfuse = D("Langfuse", "https://langfuse.com/docs/", "Hosting it yourself", ["Get started with tracing", "observability/get-started", "See each step of one run"], ["Evaluation overview", "evaluation/overview", "The ways to score"], ["Datasets", "evaluation/features/datasets", "Keep your test cases"]);
const k8s = D("Kubernetes", "https://kubernetes.io/docs/tutorials/kubernetes-basics/", "Building a cluster by hand", ["Create a cluster", "create-cluster/", "A small one on your laptop"], ["Deploy an app", "deploy-app/", "Say what should run"], ["Explore your app", "explore/", "Look inside when it fails"], ["Expose your app", "expose/", "Let others reach it"], ["Scale and update", "scale/", "More copies, then a new version"]);
const docker = D("Docker", "https://docs.docker.com/get-started/docker-concepts/", "Swarm, and every networking option", ["What is a container?", "the-basics/what-is-a-container/", "The idea in ten minutes"], ["What is an image?", "the-basics/what-is-an-image/", "What a container starts from"], ["Writing a Dockerfile", "building-images/writing-a-dockerfile/", "Your own recipe"], ["What is Docker Compose?", "the-basics/what-is-docker-compose/", "Several containers together"]);

export const docs: Record<string, DocPart[]> = {
  frontend: [
    D("CSS, by Google", "https://web.dev/learn/css/", "Blend modes, counters and clipping", ["Box model", "box-model", "Why things have the size they have"], ["The cascade", "the-cascade", "Why your rule did not win"], ["Flexbox", "flexbox", "A row or a column"], ["Grid", "grid", "Rows and columns together"], ["Container queries", "container-queries", "Parts that fit their place"]),
    D("JavaScript", "https://javascript.info/", "Prototypes in depth, Proxy, BigInt", ["Functions", "function-basics", "The first tool"], ["Array methods", "array-methods", "Map, filter, reduce"], ["Closure", "closure", "A favourite in interviews"], ["Event delegation", "event-delegation", "One listener for many"], ["Async and await", "async-await", "Waiting without freezing"], ["Event loop", "event-loop", "Who runs first"]),
    D("React", "https://react.dev/learn/", "Reducers and refs, until your state hurts", ["Your first component", "your-first-component", "A piece of the screen"], ["State: a component's memory", "state-a-components-memory", "What the screen remembers"], ["Rendering lists", "rendering-lists", "And why keys matter"], ["Sharing state between components", "sharing-state-between-components", "Move it up"], ["You might not need an effect", "you-might-not-need-an-effect", "Read it before useEffect becomes a habit"]),
    D("Tailwind CSS", "https://tailwindcss.com/docs/", "The list of every class. Search it when you need one", ["Styling with utility classes", "styling-with-utility-classes", "The idea"], ["Hover, focus and other states", "hover-focus-and-other-states", "Style each state"], ["Responsive design", "responsive-design", "Start with the phone"], ["Theme variables", "theme", "Your own colours and type"]),
    next,
  ],
  backend: [
    D("FastAPI", "https://fastapi.tiangolo.com/tutorial/", "Extra data types and settings of the docs page", ["First steps", "first-steps/", "One route that answers"], ["Request body", "body/", "Checked input"], ["SQL databases", "sql-databases/", "Data that stays"], ["OAuth2 with JWT", "security/oauth2-jwt/", "Login, done properly"], ["Testing", "testing/", "Prove it works"]),
    D("PostgreSQL", "https://www.postgresql.org/docs/current/", "Table inheritance", ["Querying a table", "tutorial-select.html", "Ask for rows"], ["Joins", "tutorial-join.html", "Two tables together"], ["Aggregate functions", "tutorial-agg.html", "One number from many rows"], ["Foreign keys", "tutorial-fk.html", "Links that cannot break"], ["Transactions", "tutorial-transactions.html", "All or nothing"], ["Window functions", "tutorial-window.html", "Asked in interviews"]),
    D("Redis", "https://redis.io/docs/latest/develop/", "Clusters and modules", ["Get started", "setup/", "Run it on your laptop"], ["Data types", "data-types/", "Strings, hashes, lists and sorted sets are enough"]),
  ],
  "full-stack": [
    next,
    D("Supabase", "https://supabase.com/docs/guides/", "Edge functions and vectors, for now", ["Next.js quickstart", "getting-started/quickstarts/nextjs", "Data on the screen in minutes"], ["Database", "database/overview", "It is PostgreSQL. Learn row level security here"], ["Auth", "auth", "Let the service do the login"], ["Storage", "storage", "Photos and files"]),
    D("Playwright", "https://playwright.dev/docs/", "Every setting", ["Writing tests", "writing-tests", "Click through like a person"], ["Locators", "locators", "Find things the way people do"], ["Trace viewer", "trace-viewer-intro", "See why a test failed"], ["Best practices", "best-practices", "Tests that do not break for no reason"]),
  ],
  "agentic-engineer": [
    D("Model Context Protocol", "https://modelcontextprotocol.io/docs/2026-07-28/", "The full specification", ["Architecture", "learn/architecture", "Who talks to whom"], ["Build a server", "develop/build-server", "Offer one tool of your own"], ["Security best practices", "tutorials/security/security_best_practices", "Before anybody else uses it"]),
    D("LangGraph", "https://docs.langchain.com/oss/python/langgraph/", "Hosting", ["Quickstart", "quickstart", "One small graph"], ["Persistence", "persistence", "Continue after a crash"], ["Interrupts", "interrupts", "Ask a person first"]),
    D("OpenAI Agents SDK", "https://openai.github.io/openai-agents-python/", "Voice", ["Quickstart", "quickstart/", "Your first agent"], ["Tools", "tools/", "Give it hands"], ["Handoffs", "handoffs/", "Pass the work on"], ["Guardrails", "guardrails/", "Stop bad input and output"], ["Tracing", "tracing/", "See each step"]),
  ],
  "harness-engineer": [
    langfuse,
    docker,
    D("mini-swe-agent", "https://github.com/SWE-agent/mini-swe-agent", "The batch scripts, on the first day", ["The README", "https://github.com/SWE-agent/mini-swe-agent", "What it leaves out, and why"], ["The agent loop in the source", null, "It is short. Read all of it"], ["One finished run", null, "Follow each command and its result"]),
  ],
  "eval-engineer": [
    D("Inspect", "https://inspect.aisi.org.uk/", "Writing extensions", ["Tutorial", "tutorial.html", "Five small evals"], ["Datasets", "datasets.html", "Where cases come from"], ["Scorers", "scorers.html", "How an answer is judged"], ["Log viewer", "log-viewer.html", "Read the failures"], ["Sandboxing", "sandboxing.html", "Let agents run safely"]),
    D("promptfoo", "https://www.promptfoo.dev/docs/", "The long list of providers", ["Getting started", "getting-started/", "A table of results today"], ["Assertions and metrics", "configuration/expected-outputs/", "Say what good means"], ["Red team quickstart", "red-team/quickstart/", "Attack your own prompt"]),
    langfuse,
  ],
  "rl-engineer": [
    D("Gymnasium", "https://gymnasium.farama.org/introduction/", "The migration guide", ["Basic usage", "basic_usage/", "Reset and step"], ["Training an agent", "train_agent/", "Q-learning you can see"], ["Create a custom environment", "create_custom_env/", "Your own small world"], ["Speeding up training", "speed_up_env/", "Many copies at once"]),
    D("TRL", "https://huggingface.co/docs/trl/", "Every trainer. One is enough", ["Quickstart", "quickstart", "Train something small"], ["Dataset formats", "dataset_formats", "Most errors start here"], ["Reward functions", "rewards", "Say what good means, in code"], ["GRPO", "grpo_trainer", "Reward the better answers"]),
    docker,
  ],
  "ai-inference": [
    D("vLLM", "https://docs.vllm.ai/en/latest/", "Developer pages about adding a model", ["Quickstart", "getting_started/quickstart/", "Serve one model"], ["Architecture overview", "design/arch_overview/", "What happens to a request"], ["Optimisation and tuning", "configuration/optimization/", "The settings that matter"], ["Quantization", "features/quantization/", "Less memory"], ["Benchmarking", "benchmarking/", "Measure before you change"]),
    D("SGLang", "https://docs.sglang.ai/", "Settings for hundreds of GPUs", ["Install, then send one request", null, "See it work first"], ["Prefix reuse", null, "Its best idea: finished beginnings are used again"], ["Structured outputs", null, "Answers in a fixed shape"]),
    D("llama.cpp", "https://github.com/ggml-org/llama.cpp", "Building for rare chips", ["The quick start in the README", "https://github.com/ggml-org/llama.cpp", "A model on your laptop"], ["The server example", null, "An API of your own"], ["Quantization notes", null, "What you give up for size"]),
  ],
  "ai-infra": [
    k8s,
    D("PyTorch Distributed", "https://docs.pytorch.org/tutorials/", "Remote procedure calls", ["Overview", "beginner/dist_overview.html", "Which way fits your model"], ["Distributed data parallel", "intermediate/ddp_tutorial.html", "Same model, more data"], ["Fully sharded data parallel", "intermediate/FSDP_tutorial.html", "When the model does not fit"]),
    D("Ray", "https://docs.ray.io/en/latest/", "The reinforcement learning library", ["A gentle walkthrough", "core/examples/gentle_walkthrough.html", "Functions on many machines"], ["Key concepts", "core/key-concepts.html", "Tasks, actors and objects"], ["Ray Train overview", "train/overview.html", "Training across machines"]),
  ],
  cloud: [
    docker,
    D("Terraform", "https://developer.hashicorp.com/terraform/tutorials/aws-get-started/", "The paid cloud service", ["Infrastructure as code", "infrastructure-as-code", "The idea"], ["Create", "aws-create", "One machine from a file"], ["Manage", "aws-manage", "Change it safely"], ["Destroy", "aws-destroy", "So that you pay nothing"]),
    k8s,
    D("Prometheus", "https://prometheus.io/docs/", "Running it for years", ["First steps", "introduction/first_steps/", "Your first graph"], ["Metric types", "concepts/metric_types/", "Four kinds of number"], ["Querying basics", "prometheus/latest/querying/basics/", "Ask a question"], ["Alerting rules", "prometheus/latest/configuration/alerting_rules/", "Wake somebody only when needed"]),
  ],
  "data-engineer": [
    D("PostgreSQL, for SQL", "https://www.postgresql.org/docs/current/", "Table inheritance", ["Joins", "tutorial-join.html", "Two tables together"], ["Aggregate functions", "tutorial-agg.html", "One number from many rows"], ["Window functions", "tutorial-window.html", "A favourite in interviews"]),
    D("dbt", "https://docs.getdbt.com/", "The paid platform", ["What is a dbt project?", "docs/build/projects", "Folders and files"], ["Data tests", "docs/build/data-tests", "Rules your data must follow"], ["Incremental models", "docs/build/incremental-models", "Only the new rows"], ["Idempotence", "best-practices/idempotence", "Safe to run twice"]),
    D("Apache Airflow", "https://airflow.apache.org/docs/apache-airflow/stable/", "Writing your own operators", ["Your first workflow", "tutorial/fundamentals.html", "Steps and arrows"], ["The TaskFlow API", "tutorial/taskflow.html", "The modern way to write it"], ["A simple data pipeline", "tutorial/pipeline.html", "From file to table"], ["Best practices", "best-practices.html", "What goes wrong at night"]),
    D("DuckDB", "https://duckdb.org/docs/stable/", "Extensions", ["Reading CSV and Parquet files", null, "Ask questions of a file directly"], ["The Python page", null, "Use it in a notebook"]),
  ],
  security: [
    D("Burp Suite", "https://portswigger.net/burp/documentation/desktop/getting-started/", "Scanning, which needs the paid version", ["Intercepting HTTP traffic", "intercepting-http-traffic", "See what the browser sends"], ["Modifying requests", "modifying-http-requests", "Change it on the way"], ["Setting the target scope", "setting-target-scope", "Stay inside what is allowed"], ["Reissuing requests", "reissuing-http-requests", "Try again, a little differently"]),
    D("Semgrep", "https://semgrep.dev/docs/getting-started/quickstart", "Company dashboards", ["Quickstart", "https://semgrep.dev/docs/getting-started/quickstart", "Scan your own project"], ["Writing rules", null, "Teach it one mistake you made"]),
    D("Wireshark", "https://www.wireshark.org/docs/", "Rare protocols", ["User's guide, the first capture", "wsug_html_chunked", "Record your own traffic"], ["Display filters", "dfref/", "Find one talk in the noise"], ["Sample captures", "https://www.wireshark.org/resources#sample-captures", "Safe files to practise on"]),
  ],
  quant: [
    D("pandas", "https://pandas.pydata.org/docs/", "Every function. Search when you need one", ["10 minutes to pandas", "user_guide/10min.html", "The whole idea"], ["Selecting data", "getting_started/intro_tutorials/03_subset_data.html", "Rows and columns"], ["Combining tables", "getting_started/intro_tutorials/08_combine_dataframes.html", "Prices with events"], ["Time series", "getting_started/intro_tutorials/09_timeseries.html", "Dates, windows and gaps"]),
    D("statsmodels", "https://www.statsmodels.org/stable/", "Mixed models", ["Getting started", "gettingstarted.html", "A regression you can read"], ["User guide: linear regression", "user-guide.html", "What each number in the table means"], ["User guide: time series", "user-guide.html", "Is it stationary?"]),
    D("QuantConnect", "https://www.quantconnect.com/learning", "The paid Udemy courses it links to", ["The first lessons on the site", "https://www.quantconnect.com/learning", "Test a rule on old data. No real money"]),
  ],
  embedded: [
    D("Wokwi", "https://docs.wokwi.com/", "Custom chips", ["Welcome", "", "Blink a light with no hardware"], ["Diagram format", "diagram-format", "Wires as text"], ["Logic analyzer", "guides/logic-analyzer", "See the signals"], ["ESP32 Wi-Fi", "guides/esp32-wifi", "Go online"]),
    D("ESP-IDF", "https://docs.espressif.com/projects/esp-idf/en/latest/esp32/get-started/", "Every peripheral. Read one when you use it", ["Workflow overview", "workflow-overview.html", "Build, flash, watch"], ["Start on Linux or macOS", "linux-macos-start-project.html", "Your first program on the chip"], ["Start on Windows", "windows-start-project.html", "The same, for Windows"]),
    D("Zephyr", "https://docs.zephyrproject.org/latest/", "Porting it to a new board", ["Getting started", "develop/getting_started/index.html", "Set it up once"], ["Blinky", "samples/basic/blinky/README.html", "Hello, in light"], ["Application development", "develop/application/index.html", "Where files live"]),
  ],
};

const kube = G("kubernetes/website", "Kubernetes docs", "The pages thousands of engineers learn from", "Repair one page that confused you"), inspect = G("UKGovernmentBEIS/inspect_ai", "Inspect", "A framework for testing AI, by the UK's AI Security Institute", "Run the tutorial, then take one small issue"), airflow = G("apache/airflow", "Apache Airflow", "Runs data pipelines in thousands of companies", "Set up its developer container and repair one operator"), sgl = G("sgl-project/sglang", "SGLang", "Fast serving for language models", "Improve one example or test"), hands = G("OpenHands/OpenHands", "OpenHands", "An open coding agent", "Run it on a small issue and fix what annoyed you"), pytorch = G("pytorch/pytorch", "PyTorch", "The library behind most AI research", "Better error messages and docs are welcome"), oppia = G("oppia/oppia", "Oppia", "Free lessons for children who have few teachers", "Follow its guide for new contributors");
export const give: Record<string, Give[]> = {
  frontend: [G("excalidraw/excalidraw", "Excalidraw", "A whiteboard that looks hand-drawn. React and canvas", "Run it, draw, and repair one small thing"), G("mdn/content", "MDN Web Docs", "The reference every web developer opens", "Improve an explanation you had to read twice", "help wanted"), G("processing/p5.js", "p5.js", "Creative coding for artists and beginners", "Kind to first-timers. Read its contributor guide", "Help Wanted"), G("WordPress/gutenberg", "Gutenberg", "The React editor inside WordPress", "A small interface or accessibility issue")],
  backend: [airflow, G("nextcloud/server", "Nextcloud", "Files and calendars on your own server", "Hundreds of labelled issues, many small"), oppia],
  "full-stack": [oppia, G("excalidraw/excalidraw", "Excalidraw", "A whiteboard that looks hand-drawn", "Run it, draw, and repair one small thing"), G("freeCodeCamp/freeCodeCamp", "freeCodeCamp", "The school where millions learn to code", "Repair one lesson or test", "help wanted")],
  "agentic-engineer": [hands, G("modelcontextprotocol/python-sdk", "MCP Python SDK", "The library behind many MCP servers", "Build one server first, then report what was hard"), inspect],
  "harness-engineer": [hands, inspect, G("ggml-org/llama.cpp", "llama.cpp", "Models on ordinary computers", "Its server is a good place to start")],
  "eval-engineer": [inspect, G("huggingface/lighteval", "Lighteval", "Tests for language models", "Add or repair one test"), G("EleutherAI/lm-evaluation-harness", "LM Evaluation Harness", "Used in many research papers", "Check one task against its paper")],
  "rl-engineer": [G("Farama-Foundation/Gymnasium", "Gymnasium", "The standard shape of an RL environment", "Improve one tutorial"), G("DLR-RM/stable-baselines3", "Stable-Baselines3", "Clear, tested RL algorithms", "Read PPO, then a small issue", "help wanted"), pytorch],
  "ai-inference": [sgl, G("vllm-project/vllm", "vLLM", "Serves open models to many people", "Reproduce one report and add a test"), G("ggml-org/llama.cpp", "llama.cpp", "Models on ordinary computers", "Measure one setting on your laptop")],
  "ai-infra": [pytorch, G("kubernetes/kubernetes", "Kubernetes", "Runs containers for most of the internet", "Start with the contributor guide, then a test"), sgl],
  cloud: [kube, G("grafana/grafana", "Grafana", "Draws the numbers of running systems", "A small panel or docs issue"), G("prometheus/prometheus", "Prometheus", "Collects those numbers", "Read one closed issue before you take an open one")],
  "data-engineer": [airflow, G("apache/arrow", "Apache Arrow", "The shared way to hold tables in memory", "A Python or docs issue", "good-first-issue"), G("pandas-dev/pandas", "pandas", "Tables in Python", "Improve one docs example", "Docs")],
  security: [G("semgrep/semgrep", "Semgrep", "Finds risky code", "Write a rule first, then look at the parser issues"), G("zaproxy/zaproxy", "ZAP", "A free tool for testing web apps", "Improve one alert's explanation"), G("DefectDojo/django-DefectDojo", "DefectDojo", "Keeps track of weak places", "Python and Django. Try one importer")],
  quant: [G("statsmodels/statsmodels", "statsmodels", "Statistics in Python", "Check one example against a textbook"), G("lballabio/QuantLib", "QuantLib", "Prices of bonds and options, in C++", "Read one pricing engine you understand", "help wanted"), G("pandas-dev/pandas", "pandas", "Tables in Python", "Improve one docs example", "Docs")],
  embedded: [G("meshtastic/firmware", "Meshtastic", "Messages over radio, with no phone network", "Needs a cheap board. Test, then repair"), G("zephyrproject-rtos/zephyr", "Zephyr", "A real-time system for small devices", "Improve one sample")],
};
