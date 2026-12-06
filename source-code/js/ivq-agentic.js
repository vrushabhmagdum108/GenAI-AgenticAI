/* Real interview questions with interview-ready answers. Agentic AI topics 1–58. Keys are lesson titles (shared titles get combined questions). */
window.IVQ = Object.assign(window.IVQ || {}, {
'Introduction to Agentic AI using LangGraph': [
['What is LangGraph?', 'A low-level framework from the LangChain team for building stateful, multi-step agent workflows as graphs, with loops, branching, persistence, streaming and human-in-the-loop.'],
['Why use LangGraph for agents instead of a simple loop?', 'It gives explicit control flow, shared typed state, checkpointing (resume after failure), human approval pauses, and observability — needed for production agents.'],
['What is durable execution?', 'State is saved after every step (checkpointer), so a long-running agent can pause, crash or wait for a human and resume exactly where it stopped.']],
'Generative AI vs Agentic AI': [
['What is the difference between Generative AI and Agentic AI?', 'Generative AI produces content in response to a prompt. Agentic AI pursues a goal: it plans, uses tools, takes actions, observes results and iterates with some autonomy.'],
['What is the difference between an AI agent and agentic AI?', 'An AI agent is one component that perceives and acts using an LLM and tools; agentic AI is the broader system/approach — often several agents, memory, planning and orchestration working towards goals.'],
['Give an example of each in banking.', 'GenAI: write a loan rejection letter. Agentic AI: collect documents, check credit and KYC via tools, apply policy, draft a decision and ask a human to approve.']],
'What is Agentic AI?': [
['What are the core components of an AI agent?', 'An LLM (reasoning), tools (actions), memory/state, planning, and a control loop that decides the next step until the goal is met.'],
['What does "autonomy" mean for agents, and how much is safe?', 'The ability to choose steps without a human each time. In production, autonomy is limited with guardrails, step limits and human approval for risky actions.'],
['What are the main risks of agentic systems?', 'Wrong or unsafe actions, infinite loops, high cost, prompt injection through tools, and hard debugging — so they need limits, monitoring and evaluation.']],
'LangChain vs LangGraph': [
['What is the difference between LangChain and LangGraph?', 'LangChain (LCEL) is for composing linear/DAG pipelines like prompt → model → parser. LangGraph is for stateful graphs with cycles, branching, persistence and human-in-the-loop — for agents.'],
['When would you use plain LangChain instead of LangGraph?', 'For simple, fixed pipelines (RAG Q&A, summarisation) where no loops or complex state are needed.'],
['Can you use them together?', 'Yes — LangChain models, prompts, tools and retrievers are commonly used inside LangGraph nodes.']],
'LangGraph Core Concepts': [
['Explain State, Nodes and Edges in LangGraph.', 'State is the shared data passed through the graph; nodes are functions that read state and return updates; edges define which node runs next (fixed or conditional).'],
['What is a StateGraph and why must you compile it?', 'StateGraph is the builder where you add nodes and edges; compile() validates the graph and returns a runnable app with options like a checkpointer and interrupts.'],
['What are START and END?', 'Special nodes marking where execution begins and where it finishes.']],
'State Management': [
['How do you define state in LangGraph?', 'Usually as a TypedDict or Pydantic model listing the fields (messages, documents, decision…) that nodes read and update.'],
['How do nodes update state?', 'A node returns a partial dictionary of updates; LangGraph merges it into the state using each field\'s reducer (default: overwrite).'],
['State vs memory vs persistence?', 'State is the data during one run; memory is what is remembered across turns or sessions; persistence (checkpointer) saves state so it survives restarts.'],
['Why keep state small and explicit?', 'Easier debugging, cheaper checkpoints, and fewer accidental side effects between nodes.']],
'Nodes, Edges, START & END': [
['What is the difference between a normal edge and a conditional edge?', 'A normal edge always goes to the same next node; a conditional edge calls a routing function on the state to choose the next node.'],
['What can a node be?', 'Any Python function (or runnable) that takes state and returns updates — e.g. an LLM call, a tool call, or validation logic.'],
['How do you create a loop in LangGraph?', 'Add an edge (often conditional) from a later node back to an earlier one, with a stop condition or recursion limit.']],
'Reducers': [
['What is a reducer in LangGraph?', 'A function that decides how a node\'s update is combined with the existing value of a state field.'],
['How do you use Annotated with operator.add?', '<code>items: Annotated[list, operator.add]</code> makes updates append to the list instead of replacing it.'],
['What does add_messages do?', 'A built-in reducer for chat messages that appends new messages and updates existing ones by ID.'],
['Why are reducers important for parallel nodes?', 'When two nodes update the same field in parallel, a reducer defines how to merge both updates; without it you get a conflict error.']],
'Sequential Workflows': [
['What is a sequential workflow?', 'Nodes run one after another in a fixed order, e.g. extract → validate → score → report.'],
['Why use LangGraph for a simple sequence?', 'You get shared state, checkpointing, streaming and tracing, and it is easy to extend later with branches.']],
'Parallel Workflows': [
['How do you run nodes in parallel in LangGraph?', 'Add edges from one node to several nodes (fan-out); they run in the same super-step and a later node waits for all of them (fan-in).'],
['What is the Send API?', 'A way to dynamically create parallel tasks at runtime (map-reduce), e.g. one task per document.'],
['What must you handle with parallel branches?', 'Merging their outputs with reducers, partial failures, and rate limits on APIs.']],
'Conditional Workflows': [
['How does conditional routing work?', 'add_conditional_edges takes a router function that inspects state and returns the name of the next node.'],
['Should routing be done by the LLM or by code?', 'Use code for clear rules (amount > limit → manual review) and the LLM only when the decision needs language understanding; code is cheaper and more predictable.'],
['What is the Command object?', 'A return value that updates state and chooses the next node (goto) in one step, used for dynamic routing and handoffs.']],
'Iterative Workflows': [
['What is an iterative (loop) workflow?', 'A cycle such as generate → critique → improve, repeated until a quality condition is met.'],
['How do you prevent infinite loops?', 'A max-iteration counter in state, a clear stop condition, and LangGraph\'s recursion_limit.'],
['Give an example of an evaluator-optimizer loop.', 'A writer drafts a SAR report, a reviewer checks every claim has evidence, and the writer revises until the reviewer approves or the limit is hit.']],
'Tool Calling & Tool Integration': [
['How does tool calling work in an agent?', 'Tools are bound to the model; the model returns tool calls with arguments; a ToolNode executes them; results go back as tool messages; the loop continues until the model answers.'],
['What is ToolNode and tools_condition?', 'ToolNode runs the requested tools; tools_condition routes to the ToolNode if the last message has tool calls, otherwise to END.'],
['How do you secure tools?', 'Least privilege, input validation, timeouts, rate limits, audit logs, and human approval for actions with side effects.']],
'Human-in-the-Loop': [
['How do you implement human-in-the-loop in LangGraph?', 'Use interrupt() inside a node (or interrupt_before/after at compile) with a checkpointer; the graph pauses, a human reviews, and you resume with Command(resume=...).'],
['Why is a checkpointer required for HITL?', 'The paused state must be saved so the graph can continue later, possibly from another server or after hours.'],
['Where should you put human approval?', 'Before irreversible or high-risk actions: sending money, approving a loan, emailing customers, deleting data.'],
['What can a human do at an interrupt?', 'Approve, reject, edit the state (e.g. change the proposed amount), or give feedback for the agent to retry.']],
'Memory in LangGraph': [
['What is the difference between a checkpointer and a store?', 'A checkpointer saves the state of one thread (short-term memory of a conversation). A store keeps long-term memory shared across threads, e.g. user preferences.'],
['What is a thread_id?', 'The ID of a conversation; the checkpointer uses it to load and save that conversation\'s state.'],
['Which checkpointers exist?', 'InMemorySaver for development, and SQLite/Postgres/Redis savers for production.']],
'Streaming Responses': [
['What stream modes does LangGraph support?', '"values" (full state after each step), "updates" (only changes), "messages" (LLM tokens), and "custom" events from nodes.'],
['Why stream in agent apps?', 'Users see progress and tokens immediately instead of waiting for the whole multi-step run.'],
['How do you stream to a web client?', 'Server-Sent Events or WebSockets from a FastAPI endpoint that iterates over the graph stream.'],
['What is the difference between streaming tokens and streaming steps?', 'Token streaming shows the answer as it is written; step streaming shows which node/tool is running — both improve user experience.']],
'Subgraphs': [
['What is a subgraph?', 'A compiled graph used as a node inside another graph, to modularise complex workflows or give each agent its own graph.'],
['How does state pass between parent and subgraph?', 'Through shared keys, or by mapping inputs/outputs in a wrapper node when schemas differ.'],
['Why use subgraphs?', 'Reuse, separation of responsibility between teams/agents, and independent testing.']],
'Error Handling & Retry Mechanisms': [
['How do you handle failures in agent workflows?', 'Retry with backoff for transient errors, fallbacks to another model/tool, validation of outputs, error state fields and routing to a recovery or human node.'],
['What is a RetryPolicy in LangGraph?', 'A per-node setting for automatic retries (max attempts, backoff, which exceptions) on transient failures.'],
['How do checkpoints help with errors?', 'You can resume from the last successful step instead of restarting the whole run.']],
'Building a Chatbot using LangGraph': [
['How do you build a basic chatbot with LangGraph?', 'State with a messages list (add_messages reducer), a chatbot node that calls the LLM, START → chatbot → END, compiled with a checkpointer for memory.'],
['How do you give the chatbot memory across turns?', 'Compile with a checkpointer and pass the same thread_id in config for each turn.'],
['How do you add tools to the chatbot?', 'Bind tools to the model, add a ToolNode, and use tools_condition to loop between the chatbot and tools.']],
'Persistence in LangGraph / Time Travel': [
['What is persistence in LangGraph?', 'Saving checkpoints of state after each step so conversations and runs survive restarts and can be resumed.'],
['What is time travel?', 'Viewing state history, going back to an earlier checkpoint, optionally editing state, and replaying or forking the run from there — useful for debugging.'],
['Which persistence backend for production?', 'Postgres (or Redis) checkpointer so any server instance can load the same thread.']],
'Building a Chatbot with UI using LangGraph & Streamlit': [
['How do you keep chat history in Streamlit?', 'Store messages in st.session_state and re-render them on each rerun; use a thread_id per session for the LangGraph checkpointer.'],
['How do you stream LLM output in Streamlit?', 'Use st.write_stream (or an empty placeholder updated in a loop) with the graph\'s message stream.'],
['What are Streamlit\'s limits for production?', 'It reruns the script on each interaction and is not ideal for many concurrent users; production often uses FastAPI + a separate frontend.']],
'Complete Multi-Agent AI System': [
['When do you need multiple agents?', 'When a task has distinct skills, tools or contexts (research, scoring, writing, review) that are easier to build, test and secure separately.'],
['What are the downsides of multi-agent systems?', 'More LLM calls (cost, latency), coordination failures, harder debugging and evaluation.'],
['How do agents share information?', 'Through shared graph state, messages/handoffs, or a shared store.']],
'Asynchronous & Bidirectional Communication': [
['Why use async in agent systems?', 'Many steps wait on I/O (LLM APIs, tools); async lets them run concurrently and handle more users with fewer resources.'],
['What is bidirectional communication between agents?', 'Agents can both send requests and receive replies or feedback, e.g. a reviewer sending corrections back to a writer.'],
['How do you run LangGraph asynchronously?', 'Use async node functions and ainvoke/astream on the compiled graph.']],
'Supervisor Architecture': [
['What is the supervisor pattern?', 'A supervisor agent receives the task, decides which worker agent acts next, gathers results and decides when the task is complete.'],
['What are its pros and cons?', 'Pros: clear control, easy to add workers, central logging. Cons: the supervisor is a bottleneck and an extra LLM call per step.'],
['Supervisor vs swarm/handoff?', 'In a supervisor design all routing goes through one agent; in a swarm/handoff design agents pass control directly to each other.']],
'Multi-Agent Collaboration': [
['What collaboration patterns exist?', 'Sequential pipeline, supervisor/worker, hierarchical teams, peer handoffs, debate/critic, and parallel fan-out with aggregation.'],
['How do you avoid agents going in circles?', 'Clear roles and stop conditions, max turns, a final decision owner and shared state of what is done.'],
['How do you evaluate a multi-agent system?', 'End-to-end task success, per-agent quality, number of steps/cost, and trace review of handoffs.']],
'LangSmith & Observability': [
['What is LangSmith used for?', 'Tracing every LLM call, tool call and node in a run, plus datasets, evaluations, prompt versioning and monitoring.'],
['What should you log for an agent?', 'Inputs/outputs of each step, tool calls and errors, tokens, latency, cost, model/prompt versions and user feedback — with PII masked.'],
['How does tracing help debug agents?', 'You can see exactly which step chose the wrong tool or got bad context instead of guessing from the final answer.']],
'Smart Loan Approval System — Complete End-to-End Flow': [
['Walk me through your loan approval agent architecture.', 'Intake → document extraction → KYC and credit checks via tools → policy retrieval (RAG) → rule-based scoring → LLM explanation → human approval for edge cases → decision letter, all as a LangGraph with checkpoints and LangSmith tracing.'],
['Which decisions should be rules and which the LLM?', 'Eligibility thresholds, limits and compliance must be deterministic rules; the LLM extracts data, explains decisions and drafts communication.'],
['How do you ensure fairness and auditability?', 'Log every input, rule result and decision with versions, avoid protected attributes, test with counterfactual cases, and keep human review for rejections near the threshold.']],
'Agents and ReAct': [
['What is the ReAct pattern?', 'The agent loops Thought → Action (tool call) → Observation until it can give the final answer, combining reasoning with tool use.'],
['How does an agent decide when to stop?', 'When the model returns a final answer without tool calls, or when a max-iteration limit is hit.'],
['What are common failure modes of ReAct agents?', 'Choosing the wrong tool, looping, hallucinating tool results, and drifting from the goal — handled with good tool descriptions, limits and validation.']],
'Workflows vs Agents (When Not to Use Agents)': [
['What is the difference between a workflow and an agent?', 'A workflow follows predefined code paths; an agent lets the LLM dynamically decide its steps and tools.'],
['When should you NOT use an agent?', 'When the steps are known and fixed, when strict predictability/compliance is needed, or when latency and cost must be low — use a workflow or a single LLM call.'],
['What is the recommended approach from Anthropic\'s "Building effective agents"?', 'Start with the simplest solution (single call, then workflows like chaining/routing) and add agent autonomy only when it clearly improves results.']],
'Tool Design and the Tool-Calling Loop': [
['What makes a good tool for an LLM?', 'One clear purpose, a descriptive name, precise description, typed and validated parameters, and concise, structured results with helpful error messages.'],
['How many tools should you give an agent?', 'As few as needed — too many similar tools confuse selection; group them or route to specialised agents.'],
['Explain the tool-calling loop.', 'Model → tool call → execute → append result → model again, until the model answers or a limit is reached.']],
'Agent Memory and Planning': [
['What types of agent memory exist?', 'Short-term (current conversation/state), long-term (facts and preferences across sessions), episodic (past experiences) and semantic (knowledge).'],
['What is planning in agents?', 'Breaking a goal into steps before or during execution, so the agent works systematically instead of acting greedily.'],
['How do you store long-term memory?', 'In a database or vector store with keys per user, retrieved when relevant and updated carefully to avoid storing wrong or sensitive data.']],
'Planning and Reflection (Plan-and-Execute, Self-Critique)': [
['What is the plan-and-execute pattern?', 'A planner LLM creates a step list, an executor runs each step (with tools), and the planner can re-plan based on results.'],
['What is reflection / self-critique?', 'The agent reviews its own output against criteria and revises it, improving quality at the cost of extra calls.'],
['Plan-and-execute vs ReAct?', 'ReAct decides one step at a time (flexible, can wander); plan-and-execute plans upfront (more structured, cheaper executor models, easier to track).']],
'Long-Term Memory and Context Compaction': [
['What is context compaction?', 'Summarising or trimming old messages and tool results so long-running agents stay within the context window without losing key facts.'],
['How do you decide what to keep?', 'Keep the goal, decisions, open tasks and key facts; drop raw tool outputs and repeated content; store details externally to retrieve if needed.'],
['What are the risks of long-term memory?', 'Storing wrong facts, privacy issues, and outdated memories affecting answers — memories need validation, expiry and user control.']],
'Multi-Agent Systems': [
['What is a multi-agent system?', 'Several specialised agents, each with its own role, prompt and tools, working together on a task under some coordination pattern.'],
['Single agent vs multi-agent — how do you decide?', 'Start with one agent; split when prompts/tools become too large, tasks need different expertise or permissions, or parallel work helps.'],
['How do you control cost in multi-agent systems?', 'Cheaper models for simple agents, limits on turns, caching, and avoiding unnecessary agent-to-agent chatter.']],
'Multi-Agent Patterns (Supervisor, Hierarchical, Handoffs)': [
['Explain supervisor, hierarchical and handoff patterns.', 'Supervisor: one coordinator routes to workers. Hierarchical: supervisors of supervisors for large teams. Handoffs: an agent transfers control directly to another agent with context.'],
['When would you use a hierarchical pattern?', 'For large systems with many agents grouped into teams (e.g. a research team and a compliance team), keeping each supervisor\'s choices small.'],
['What must a handoff include?', 'The task, relevant context/state and the reason, so the next agent does not start from zero.']],
'CrewAI and AutoGen': [
['What is CrewAI?', 'A framework where you define agents with roles, goals and backstories, tasks, and a crew process (sequential or hierarchical) — quick for role-based teams.'],
['What is AutoGen?', 'Microsoft\'s framework for multi-agent conversations where agents (including a user proxy that can run code) message each other to solve tasks.'],
['LangGraph vs CrewAI vs AutoGen?', 'LangGraph gives low-level explicit control, persistence and HITL for production; CrewAI is high-level and fast to prototype role-based crews; AutoGen focuses on conversational multi-agent patterns.']],
'Agent SDKs (OpenAI Agents SDK, Claude Agent SDK, Google ADK)': [
['What do agent SDKs provide?', 'Built-in agent loop, tool definitions, handoffs between agents, guardrails, tracing and session/memory handling.'],
['What are handoffs and guardrails in the OpenAI Agents SDK?', 'Handoffs let one agent delegate to another; guardrails validate inputs/outputs in parallel and can stop a run.'],
['When would you pick a vendor SDK over LangGraph?', 'When you are mainly on one provider and want a simple, supported loop quickly; LangGraph when you need model-agnostic, fine-grained control and persistence.']],
'MCP (Model Context Protocol)': [
['What is MCP?', 'Model Context Protocol, an open standard (introduced by Anthropic) for connecting AI applications to tools and data through MCP servers, so one integration works with any MCP-compatible client.'],
['What do MCP servers expose?', 'Tools (actions), resources (data to read) and prompts (templates).'],
['What is the difference between MCP and function calling?', 'Function calling is how a model requests a tool in one app; MCP standardises how tools are discovered and served across apps, like a USB-C port for AI tools.'],
['What transports does MCP use?', 'stdio for local servers and streamable HTTP for remote servers.'],
['What are MCP security concerns?', 'Untrusted servers, tool poisoning/prompt injection in tool descriptions, over-broad permissions and credential handling — use trusted servers, auth and least privilege.']],
'A2A Protocol (Agent-to-Agent)': [
['What is the A2A protocol?', 'An open protocol (introduced by Google) that lets agents built by different vendors and frameworks discover each other and exchange tasks and messages.'],
['MCP vs A2A?', 'MCP connects an agent to tools and data (vertical); A2A connects agents to other agents (horizontal). They complement each other.'],
['What is an Agent Card?', 'A JSON description of an agent\'s identity, skills, endpoint and auth, used for discovery in A2A.']],
'Coding Agents': [
['How do coding agents work?', 'They read the codebase, plan changes, edit files, run commands and tests, read errors and iterate in a loop until tests pass.'],
['How do you evaluate coding agents?', 'Benchmarks like SWE-bench (fix real GitHub issues verified by tests), plus pass rates on your own test suites and code review quality.'],
['What safety measures do coding agents need?', 'Sandboxed execution, permission prompts for risky commands, no secrets in context, and human review before merging.']],
'AI-Assisted Coding Tools (Claude Code, Cursor)': [
['How do you use AI coding tools effectively?', 'Give clear tasks and context (files, conventions), work in small steps, ask for tests, review every diff and keep project instructions in files like CLAUDE.md or rules.'],
['What are the risks of AI-generated code?', 'Subtle bugs, security issues, outdated APIs, license concerns and over-reliance without understanding — always review and test.'],
['Copilot-style autocomplete vs agentic coding tools?', 'Autocomplete suggests lines as you type; agentic tools (Claude Code, Cursor agent) can plan and edit multiple files, run commands and fix failures.']],
'Voice Agents (Speech-to-Text, LLM, Text-to-Speech)': [
['What is the architecture of a voice agent?', 'Speech-to-text → LLM (with tools) → text-to-speech, or a speech-to-speech realtime model, with voice activity detection and streaming.'],
['Why is latency critical for voice agents?', 'Conversations feel natural only with sub-second responses; use streaming STT/TTS, small fast models and short answers.'],
['What is barge-in?', 'Letting the user interrupt the agent while it is speaking; the agent must stop TTS and listen.']],
'Agent Evaluation': [
['How do you evaluate an AI agent?', 'Task success rate on realistic scenarios, correctness of tool calls and arguments, number of steps, cost, latency, safety violations, and trajectory review.'],
['What is trajectory evaluation?', 'Checking the sequence of steps/tools the agent took, not just the final answer, against an expected or acceptable path.'],
['Why is agent evaluation harder than LLM evaluation?', 'Multiple non-deterministic steps, external tools and many valid paths — you need scenario test sets, mocks and repeated runs.']],
'Red-Teaming and Adversarial Testing of Agents': [
['What is red-teaming for LLM agents?', 'Deliberately attacking the system (prompt injection, jailbreaks, data exfiltration, harmful tool use) to find weaknesses before real users do.'],
['What attacks are specific to agents?', 'Indirect prompt injection via documents/web pages/tool outputs, tool misuse (excessive agency), and leaking data through tool calls.'],
['How do you automate red-teaming?', 'Attack prompt libraries and tools (e.g. promptfoo, Garak, PyRIT) run in CI, with results tracked over versions.']],
'FastAPI for GenAI': [
['Why is FastAPI popular for GenAI backends?', 'Async support for I/O-heavy LLM calls, Pydantic validation, automatic OpenAPI docs, streaming responses and high performance.'],
['How do you stream LLM output from FastAPI?', 'Return a StreamingResponse (or SSE) from an async generator that yields tokens.'],
['How do you structure a GenAI API?', 'Pydantic request/response models, dependency injection for clients and auth, background tasks for long jobs, and middleware for logging and rate limits.']],
'Authentication and Security (JWT, API Keys, Role-Based Access)': [
['What is a JWT?', 'A signed token containing claims (user id, roles, expiry) that the server verifies without storing sessions.'],
['API key vs JWT/OAuth?', 'API keys identify an application (simple, server-to-server); JWT/OAuth authenticate users with expiry and scopes.'],
['How do you apply role-based access in a RAG or agent app?', 'Check the user\'s role before tools run and filter retrieval by document permissions, so users only see data they are allowed to see.']],
'Background Jobs and Queues (Celery, Redis)': [
['Why use a task queue for GenAI workloads?', 'Long jobs (document ingestion, batch summarisation) should not block API requests; workers process them asynchronously with retries.'],
['How does Celery with Redis work?', 'The API pushes a task message to Redis (broker); Celery workers pick it up, run it and store the result; the client polls or gets notified.'],
['How do you make background jobs reliable?', 'Idempotent tasks, retries with backoff, timeouts, dead-letter handling and job status tracking.']],
'Streamlit and Gradio UIs': [
['Streamlit vs Gradio?', 'Streamlit builds data apps and dashboards with Python scripts; Gradio builds quick ML demos with input/output components and easy sharing (Hugging Face Spaces).'],
['When are they not enough?', 'For complex, multi-user production apps with custom UX and auth — use a proper frontend (React) with an API backend.']],
'Docker and Cloud Deployment': [
['Why containerise a GenAI app?', 'Same environment everywhere, easy scaling, and reproducible deployments.'],
['How do you keep Docker images small and secure?', 'Slim base images, multi-stage builds, pinned dependencies, non-root user, and secrets passed via environment/secret manager, never baked in.'],
['How would you deploy an LLM app on the cloud?', 'Container on a managed service (Cloud Run, ECS, App Service, Kubernetes) behind a load balancer, with autoscaling, managed DB/vector DB, secrets manager and monitoring.']],
'MLOps Basics (CI/CD, Versioning, Logging)': [
['What is LLMOps?', 'MLOps for LLM apps: versioning prompts, models and data, automated evaluation in CI/CD, deployment, monitoring of quality, cost and drift, and feedback loops.'],
['What should be versioned in an LLM app?', 'Code, prompts, model names/versions, embedding models, indexes/datasets and evaluation sets.'],
['What does CI/CD look like for an LLM app?', 'On each change: unit tests, prompt/agent evaluations against a golden set, security checks, then staged deployment with monitoring and rollback.']],
'Regression Testing of Prompts and Agents in CI': [
['How do you regression-test prompts?', 'Keep a golden dataset of inputs and expected behaviours, run it in CI on every prompt/model change, and fail the build if scores drop below thresholds.'],
['How do you test non-deterministic outputs?', 'Use temperature 0 where possible, assertions on structure and key facts, semantic similarity or LLM-as-judge scoring, and repeated runs.'],
['Which tools help?', 'promptfoo, DeepEval, LangSmith datasets/evaluations, and pytest-based custom checks.']],
'Scaling and Latency (Batching, Rate Limits, Load Handling)': [
['How do you reduce latency in LLM apps?', 'Streaming, smaller/faster models, shorter prompts and outputs, caching, parallel tool calls, and keeping retrieval fast.'],
['How do you handle provider rate limits?', 'Queues, retries with exponential backoff, token budgeting, multiple keys/regions or fallback providers.'],
['How would you scale a RAG system from 100 to 100K queries per day?', 'Stateless API replicas with autoscaling, caching, managed vector DB with replicas, async processing, monitoring of p95 latency and cost.']],
'Inference Engineering (vLLM, Batching, Serving Open Models)': [
['What is vLLM and why is it fast?', 'An open-source LLM serving engine using PagedAttention (efficient KV-cache memory) and continuous batching for high throughput.'],
['What is continuous batching?', 'New requests join the running batch as others finish, instead of waiting for a whole batch, keeping the GPU busy.'],
['What are key serving metrics?', 'Time to first token (TTFT), tokens per second, throughput (requests/sec) and p95/p99 latency, plus GPU memory use.'],
['How do you fit a large model on limited GPUs?', 'Quantization, tensor parallelism across GPUs, and limiting max context and batch size.']],
'Evaluation and Monitoring (LangSmith)': [
['What do you monitor in production for an LLM app?', 'Latency, errors, token usage and cost, user feedback, quality scores on sampled traffic (faithfulness, relevance), and drift in question types.'],
['Offline vs online evaluation?', 'Offline: run test datasets before release. Online: score live traffic with sampling, feedback and A/B tests.'],
['How do you use user feedback?', 'Collect thumbs up/down with traces, review bad cases, add them to the evaluation dataset and fix prompts or retrieval.']],
'Observability Tools (Langfuse, Helicone)': [
['What is Langfuse?', 'An open-source LLM observability platform for traces, prompt management, evaluations and cost tracking; it can be self-hosted.'],
['What is Helicone?', 'An LLM proxy/gateway that logs requests, cost and latency and adds caching and rate limiting with a one-line base URL change.'],
['LangSmith vs Langfuse?', 'Both trace and evaluate LLM apps; LangSmith integrates deeply with LangChain/LangGraph, Langfuse is open-source and framework-agnostic with self-hosting.']],
'Chatbot Capstone': [
['How would you design a production chatbot?', 'Frontend → FastAPI → LangGraph agent with RAG and tools → checkpointer for memory, with auth, guardrails, streaming, tracing and an evaluation set.'],
['How do you measure if the chatbot is good?', 'Resolution rate, answer accuracy/faithfulness, escalation rate, user satisfaction, latency and cost per conversation.'],
['How do you handle questions the bot cannot answer?', 'Detect low confidence or no retrieval results, say so honestly, and escalate to a human with the conversation context.']],
'Final Capstone: Smart Loan Approval System': [
['Explain your capstone project end to end in 2 minutes.', 'Problem → architecture (LangGraph agents, tools, RAG on policies, rules engine, human approval) → data flow → evaluation and monitoring → results and what you would improve.'],
['What were the hardest problems and how did you solve them?', 'Typical answers: reliable document extraction, consistent decisions (moved thresholds into rules), hallucinated reasons (grounded explanations with citations), and approval pauses (checkpointer + interrupt).'],
['How did you make it production-ready?', 'Auth and role-based access, PII masking, retries and fallbacks, tracing, regression tests in CI, Docker deployment and monitoring dashboards.'],
['What would you improve next?', 'Better evaluation data, fairness testing, cost optimisation with model routing, and more integrations via MCP.']]
});
