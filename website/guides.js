'use strict';

// Each step is an actionable exercise. Topic names match the catalog.
const fields = [
  {name:'Software engineering', icon:'code', topics:['Frontend Development','React','Backend Development','System Design','Distributed Systems','Databases','Algorithms and Data Structures','Git and Collaboration','Software Testing','Mobile Development','Containers and DevOps','Cloud Engineering','Cybersecurity']},
  {name:'Design & product', icon:'design', topics:['UI and UX Design','Figma','AI Product Design','Product Management']},
  {name:'Research', icon:'research', topics:['Research Skills','Research Methods','Research Proposals','Research Reproducibility','Research Fellowships']},
  {name:'AI tools', icon:'tools', topics:['Claude Code','AI IDEs','Hugging Face','Prompt Engineering','AI Content Workflows']},
  {name:'Agents', icon:'agents', topics:['Agentic AI','Agent Frameworks','Agent Harness Engineering','Agent Skills','Multi-Agent Systems','Context Engineering','Model Context Protocol','Tool Calling','Structured Outputs','Loop Engineering','Agent Evaluation']},
  {name:'ML & reinforcement learning', icon:'ml', topics:['ML Engineering','ML Foundations','Math for ML','Programming Foundations','Feature Engineering','Data Engineering','Data Versioning','MLOps','Reinforcement Learning','RL Environments','RL for Language Models']},
  {name:'LLMs & retrieval', icon:'rag', topics:['LLM Engineering','LLM Foundations','RAG Pipelines','RAG Evaluation','Retrieval and Reranking','Vector Search','Fine-Tuning','Inference and Serving','Model Optimization','Model Architecture','Multimodal AI','Synthetic Data']},
  {name:'Quality & safety', icon:'safety', topics:['Evaluation','Evaluation Harness','Observability','Responsible AI','AI Safety','AI Security']},
  {name:'Future research', icon:'future', topics:['AGI Research','Superintelligence Research','World Models','Embodied AI']}
];

const paths = [
  {id:'fullstack', title:'Full-stack developer', description:'Build and ship a tested web application.', steps:[
    ['Frontend Development','Build a responsive page using semantic HTML and CSS.'],
    ['React','Add interactive components and state.'],
    ['Backend Development','Expose a small API with validation.'],
    ['Databases','Persist records and write SQL queries.'],
    ['Software Testing','Test the main user flow.'],
    ['System Design','Sketch how the application would scale.']]},
  {id:'design', title:'UI / UX designer', description:'Move from research to a usable prototype.', steps:[
    ['UI and UX Design','Define a user goal and sketch the flow.'],
    ['Figma','Create components and use auto layout.'],
    ['AI Product Design','Prototype a feature and review its usability.']]},
  {id:'research', title:'Research fellowship prep', description:'Read papers, design experiments and prepare a proposal.', steps:[
    ['Research Skills','Read a paper and summarize its claim, evidence and limitations.'],
    ['Research Methods','Define a hypothesis and comparison.'],
    ['Research Reproducibility','Reproduce a result with a documented environment and seeds.'],
    ['Research Proposals','Write a concise proposal with methods and milestones.'],
    ['Research Fellowships','Review a fellowship’s current eligibility and prepare an application.']]},
  {id:'claude', title:'Claude Code & AI IDEs', description:'Use coding assistants with review and verification.', steps:[
    ['Claude Code','Explore a repository and ask for a plan before edits.'],
    ['AI IDEs','Configure project rules in your editor.'],
    ['Agent Harness Engineering','Separate independent tasks and review their changes.'],
    ['Software Testing','Run tests and inspect the diff.']]},
  {id:'agents', title:'Agent & harness engineer', description:'Build bounded agents with tools and feedback.', steps:[
    ['Agentic AI','Map the agent’s inputs, tools and stopping conditions.'],
    ['Model Context Protocol','Connect a trusted tool with limited permissions.'],
    ['Context Engineering','Keep relevant context small and explicit.'],
    ['Loop Engineering','Add a verification step and a retry limit.'],
    ['Agent Evaluation','Inspect trajectories against a test set.'],
    ['Observability','Trace tool calls and failures.']]},
  {id:'ml', title:'ML engineer', description:'Train, deploy and monitor a model.', steps:[
    ['Math for ML','Review the math used by your baseline.'],
    ['ML Engineering','Define a training and serving pipeline.'],
    ['Feature Engineering','Track feature definitions.'],
    ['MLOps','Deploy and monitor a model.'],
    ['Research Reproducibility','Record experiments and data versions.']]},
  {id:'rl', title:'RL engineer', description:'Create an environment and train a policy.', steps:[
    ['Reinforcement Learning','Understand states, actions and rewards.'],
    ['RL Environments','Implement and test an environment.'],
    ['RL for Language Models','Compare feedback-based training approaches.']]},
  {id:'rag', title:'RAG & inference engineer', description:'Build retrieval and evaluate serving quality.', steps:[
    ['RAG Pipelines','Build a document ingestion and retrieval pipeline.'],
    ['Retrieval and Reranking','Compare hybrid retrieval with reranking.'],
    ['RAG Evaluation','Create a labeled question set.'],
    ['Inference and Serving','Measure latency and throughput.'],
    ['Observability','Trace requests end to end.']]},
  {id:'hf', title:'Hugging Face practitioner', description:'Use the Hub, models and datasets in a project.', steps:[
    ['Hugging Face','Find a model card and check its license.'],
    ['LLM Foundations','Review tokenization and model architecture.'],
    ['Fine-Tuning','Fine-tune a small model on a permitted dataset.'],
    ['Inference and Serving','Evaluate inference speed and cost.']]},
  {id:'future', title:'Emerging AI research', description:'Explore open questions around advanced AI.', steps:[
    ['AGI Research','Compare definitions and proposed measures of generality.'],
    ['World Models','Summarize a world-model research claim.'],
    ['Embodied AI','Identify the limits of a robotics demonstration.'],
    ['Superintelligence Research','Compare assumptions behind competing risk arguments.'],
    ['Responsible AI','Assess evidence, uncertainty and potential harms.']]}
];

const guides = [
  {id:'claude', title:'Claude Code', description:'Plan, edit and verify a coding task.', url:'https://code.claude.com/docs/en/overview', steps:[
    ['Start in a project','Open a terminal in a repository and run claude after installing it from the official guide.'],
    ['Give context','Describe the goal, relevant files and acceptance tests. Add project conventions to CLAUDE.md.'],
    ['Review the plan','Ask Claude to inspect the code and propose a plan before editing. Review permissions for commands.'],
    ['Verify changes','Run the project tests and review the diff before committing.']],
    prompt:'Inspect this repository and propose a small implementation plan. Identify the tests to run. Wait for my review before editing.'},
  {id:'parallel', title:'Multiple Claude agents', description:'Delegate independent tasks and review results.', url:'https://code.claude.com/docs/en/agent-teams', steps:[
    ['Split the work','Define independent tasks with separate files and clear outputs. Use subagents for focused reports.'],
    ['Choose a mode','For custom subagents, use .claude/agents/ and the subagent guide. Agent teams are experimental and require explicit enablement.'],
    ['Enable teams if needed','For an interactive session, set CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1 in the environment or settings as described in the official guide. Teams use more tokens.'],
    ['Coordinate and review','Assign distinct ownership, ask for findings, resolve conflicts and run the combined tests.']],
    prompt:'Use three independent agents to review accessibility, tests and architecture. Ask each for findings only. Summarize the results and flag conflicting recommendations.'},
  {id:'cursor', title:'Cursor & AI IDEs', description:'Work with editor agents and project rules.', url:'https://cursor.com/docs/context/rules', steps:[
    ['Open a repository','Open a small project in Cursor and inspect the files before starting an agent task.'],
    ['Set project rules','Add concise project instructions and test commands in Cursor rules.'],
    ['Delegate a change','Ask the agent to make one bounded change and list the files it expects to modify.'],
    ['Review and test','Inspect the diff, run tests and reject changes that do not meet the goal.']],
    prompt:'Implement the requested change in the smallest relevant set of files. Explain the plan, run the existing tests and summarize the diff.'},
  {id:'copilot', title:'VS Code agent mode', description:'Use Copilot for scoped editor tasks.', url:'https://code.visualstudio.com/docs/agents/quickstart', steps:[
    ['Set up access','Follow the official quickstart to sign in and check your available Copilot plan.'],
    ['Select a task','Open chat and choose an agent workflow for a small change.'],
    ['Control tools','Review tool approvals and avoid granting broad access to unfamiliar commands.'],
    ['Validate','Inspect edits and run the project tests.']],
    prompt:'Find the cause of this failing test. Propose a fix, apply it after review and rerun the relevant tests.'},
  {id:'hf', title:'Hugging Face', description:'Explore the Hub, run a model and review its card.', url:'https://huggingface.co/learn/llm-course/chapter1/1', steps:[
    ['Explore the Hub','Find a model and dataset. Read the model card, license and intended use.'],
    ['Run a baseline','Follow the Transformers quickstart to run a small model with a pipeline. Check hardware requirements first.'],
    ['Evaluate','Try representative examples and record failures. Use the Agents Course for tool-using workflows.'],
    ['Share responsibly','Document the model, data and limitations before publishing a Space. Check hosting costs.']],
    prompt:'Help me choose a small Hugging Face model for text classification. Compare licenses, hardware needs and evaluation options.'},
  {id:'figma', title:'Figma', description:'Build a responsive component and prototype.', url:'https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma', steps:[
    ['Map a flow','Sketch the user goal and create a frame for each key screen.'],
    ['Use auto layout','Apply auto layout to a button or card and adjust padding and resizing.'],
    ['Create components','Turn repeated elements into components with variants.'],
    ['Prototype','Connect screens and test the flow with a participant.']],
    prompt:'Review this prototype against the user goal. Identify accessibility and interaction issues to test.'},
  {id:'research', title:'Research workflow', description:'Prepare a reproducible fellowship proposal.', url:'https://stanforddatascience.github.io/best-practices/', steps:[
    ['Find evidence','Read recent papers and record the question, method and limitations.'],
    ['Design a study','Write a testable hypothesis, baseline, metrics and a comparison plan.'],
    ['Reproduce','Record data versions, random seeds, code and environment.'],
    ['Prepare an application','Check the fellowship’s current eligibility and deadlines. Draft your proposal and research statement.']],
    prompt:'Review my research proposal for unclear assumptions, missing baselines and threats to validity. Suggest experiments that could falsify the hypothesis.'}
];

paths.push(
  {id:'effective-ai', title:'Effective AI user', description:'Write useful prompts and verify AI-assisted work.', steps:[
    ['Prompt Engineering','Specify the task, context, constraints and output format.'],
    ['Context Engineering','Select relevant sources and remove unnecessary context.'],
    ['AI Content Workflows','Draft, fact-check and edit a piece for a real audience.'],
    ['Evaluation','Compare outputs against a small set of examples.']]},
  {id:'loops', title:'Loop engineer', description:'Design agents that verify their own work.', steps:[
    ['Loop Engineering','Define an objective, feedback signal and stopping rule.'],
    ['Agent Harness Engineering','Limit tools, retries and execution budgets.'],
    ['Software Testing','Add an independent test for the output.'],
    ['Agent Evaluation','Inspect failure cases and adjust the loop.']]},
  {id:'serving', title:'Inference engineer', description:'Measure and optimize model serving.', steps:[
    ['Model Architecture','Review model structure and memory requirements.'],
    ['Inference and Serving','Serve a small model and measure latency.'],
    ['Model Optimization','Compare a quantized model against the baseline.'],
    ['Observability','Track throughput, errors and resource use.']]},
  {id:'safety', title:'Responsible AI practitioner', description:'Evaluate risks and document model limitations.', steps:[
    ['Responsible AI','Identify affected users and possible failure modes.'],
    ['Evaluation','Choose representative test cases and metrics.'],
    ['AI Safety','Review safety failures with human oversight.'],
    ['AI Security','Document access controls and security tests.']]}
);

guides.push(
  {id:'prompt', title:'Effective prompting', description:'Turn a vague request into a verifiable task.', url:'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview', steps:[
    ['Define the outcome','Write the audience, goal and constraints.'],
    ['Provide context','Include relevant source material and examples.'],
    ['Specify the format','Ask for a structure that is easy to check.'],
    ['Evaluate','Verify claims against sources and compare revisions.']],
    prompt:'Help me draft a concise explanation for [audience]. Use only the provided sources, flag uncertainty and return a summary followed by three actionable points.'},
  {id:'loops', title:'Agent loops & harnesses', description:'Build a bounded feedback loop with verification.', url:'https://www.anthropic.com/engineering/building-effective-agents', steps:[
    ['Define the task','Describe a measurable outcome and the allowed tools.'],
    ['Add feedback','Use tests or an independent evaluator to check each result.'],
    ['Bound the loop','Set a retry limit, time budget and a human review point.'],
    ['Inspect traces','Record tool calls and review failures before widening permissions.']],
    prompt:'Design a bounded agent loop for this task. Include allowed tools, a verification step, a retry limit and conditions for asking a human.'},
  {id:'content', title:'AI content workflow', description:'Draft and review content with source checks.', url:'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview', steps:[
    ['Set the brief','Choose the audience, purpose and tone.'],
    ['Gather sources','Collect reliable references and note what each supports.'],
    ['Draft and edit','Generate an outline, draft in sections and edit for clarity.'],
    ['Check before publishing','Verify claims, attribution and the final wording.']],
    prompt:'Create an outline for [audience] using the sources below. Mark unsupported claims and suggest what needs verification before publication.'}
);

guides.find(g=>g.id==='parallel').example = {
  label:'Start an experimental team session in a Unix shell',
  code:'CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1 claude'
};
guides.find(g=>g.id==='hf').example = {
  label:'Run a small local text-classification baseline',
  code:"python3 -m pip install transformers torch\npython3 -c \"from transformers import pipeline; print(pipeline('sentiment-analysis')('FreeSkills is useful.'))\""
};
