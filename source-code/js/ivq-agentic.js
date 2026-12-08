/* Interview questions with simple point-wise answers. Agentic AI topics 1–58. */
window.IVQ = Object.assign(window.IVQ || {}, {
'Introduction to Agentic AI using LangGraph': [
['What is LangGraph?', ['A framework for building AI agents as a <b>graph</b> of steps.', 'Supports loops, branches, saved state, streaming and human approval.']],
['Why LangGraph instead of a simple loop?', ['Clear control over each step.', 'Shared state, and resume after failures (checkpoints).', 'Human approval pauses and easy monitoring.']],
['What is durable execution?', ['State is saved after every step.', 'The agent can pause, crash or wait for a human, and continue from the same point.']]],
'Generative AI vs Agentic AI': [
['Generative AI vs Agentic AI?', ['<b>Generative AI</b>: creates content when asked (text, images, code).', '<b>Agentic AI</b>: works towards a goal — plans, uses tools, acts, checks results and repeats.']],
['AI agent vs agentic AI?', ['<b>AI agent</b>: one component that uses an LLM and tools to act.', '<b>Agentic AI</b>: the whole system — often several agents, memory, planning and control.']],
['Give a simple example of each.', ['<b>GenAI</b>: write a reply email.', '<b>Agentic AI</b>: read the request, look up data with tools, decide, draft the reply, and ask a human to approve.']]],
'What is Agentic AI?': [
['What are the main parts of an AI agent?', ['An <b>LLM</b> to think.', '<b>Tools</b> to take actions.', '<b>Memory / state</b> to remember.', '<b>Planning</b> and a <b>loop</b> that decides the next step until the goal is done.']],
['How much autonomy should an agent have?', ['Only as much as is safe.', 'Use limits, step caps and human approval for risky actions.']],
['What are the main risks of agents?', ['Wrong or unsafe actions, endless loops, high cost.', 'Prompt injection through tools, and hard debugging.', 'Need limits, monitoring and testing.']]],
'LangChain vs LangGraph': [
['LangChain vs LangGraph?', ['<b>LangChain</b> (LCEL): straight pipelines like prompt → model → parser.', '<b>LangGraph</b>: graphs with loops, branches, saved state and human approval — for agents.']],
['When is plain LangChain enough?', ['Simple, fixed flows such as basic RAG Q&A or summarising.']],
['Can you use both together?', ['Yes — LangChain models, prompts, tools and retrievers are used inside LangGraph nodes.']]],
'LangGraph Core Concepts': [
['Explain state, nodes and edges.', ['<b>State</b>: shared data passed through the graph.', '<b>Nodes</b>: functions that read the state and return updates.', '<b>Edges</b>: decide which node runs next (fixed or conditional).']],
['What is a StateGraph, and why compile it?', ['StateGraph is the builder where you add nodes and edges.', '<code>compile()</code> checks the graph and returns a runnable app (with options like a checkpointer).']],
['What are START and END?', ['Special nodes for where the graph begins and where it finishes.']]],
'State Management': [
['How do you define state in LangGraph?', ['Usually a TypedDict or Pydantic model.', 'It lists the fields nodes read and update (messages, documents, decision…).']],
['How do nodes update state?', ['A node returns only the changed fields.', 'LangGraph merges them using each field\'s reducer (default: replace).']],
['State vs memory vs persistence?', ['<b>State</b>: data during one run.', '<b>Memory</b>: what is remembered across turns or sessions.', '<b>Persistence</b>: saving state so it survives restarts.']],
['Why keep state small and clear?', ['Easier debugging, cheaper saves, fewer surprises between nodes.']]],
'Nodes, Edges, START & END': [
['Normal edge vs conditional edge?', ['<b>Normal edge</b>: always goes to the same next node.', '<b>Conditional edge</b>: a function looks at the state and picks the next node.']],
['What can a node be?', ['Any Python function that takes the state and returns updates.', 'Example: an LLM call, a tool call or a validation step.']],
['How do you create a loop?', ['Add an edge from a later node back to an earlier one.', 'Always include a stop condition or recursion limit.']]],
'Reducers': [
['What is a reducer?', ['A function that decides how a new update combines with the old value of a state field.']],
['What does Annotated[list, operator.add] do?', ['Updates are <b>appended</b> to the list instead of replacing it.']],
['What does add_messages do?', ['A built-in reducer for chat messages.', 'Adds new messages and updates existing ones by ID.']],
['Why are reducers important for parallel nodes?', ['Two nodes may update the same field at the same time.', 'The reducer defines how to merge both; without it you get an error.']]],
'Sequential Workflows': [
['What is a sequential workflow?', ['Nodes run one after another in a fixed order.', 'Example: extract → validate → score → report.']],
['Why use LangGraph even for a simple sequence?', ['You get shared state, checkpoints, streaming and tracing.', 'Easy to add branches later.']]],
'Parallel Workflows': [
['How do you run nodes in parallel?', ['Connect one node to several nodes (fan-out).', 'They run together; a later node waits for all of them (fan-in).']],
['What is the Send API?', ['Creates parallel tasks at run time.', 'Example: one task per document (map-reduce).']],
['What must you handle with parallel branches?', ['Merging results with reducers.', 'One branch failing.', 'API rate limits.']]],
'Conditional Workflows': [
['How does conditional routing work?', ['<code>add_conditional_edges</code> uses a router function.', 'It looks at the state and returns the next node\'s name.']],
['Should the LLM or code do the routing?', ['<b>Code</b> for clear rules (amount over a limit → manual review) — cheaper and predictable.', '<b>LLM</b> only when the decision needs understanding language.']],
['What is the Command object?', ['A node\'s return value that updates state <b>and</b> chooses the next node in one step.']]],
'Iterative Workflows': [
['What is an iterative (loop) workflow?', ['A cycle like: write → review → improve, repeated until the result is good enough.']],
['How do you prevent infinite loops?', ['A counter of attempts in the state.', 'A clear stop condition.', 'LangGraph\'s recursion limit.']],
['Give an example of a writer–reviewer loop.', ['A writer drafts a report.', 'A reviewer checks each claim has evidence.', 'The writer fixes it until approved or the limit is reached.']]],
'Tool Calling & Tool Integration': [
['How does tool calling work in an agent?', ['Tools are given to the model.', 'The model asks for a tool with arguments.', 'A ToolNode runs it and sends the result back.', 'Repeat until the model gives the final answer.']],
['What are ToolNode and tools_condition?', ['<b>ToolNode</b>: runs the tools the model asked for.', '<b>tools_condition</b>: goes to ToolNode if there are tool calls, otherwise ends.']],
['How do you keep tools safe?', ['Minimum permissions, input checks, timeouts and rate limits.', 'Logs for every call and human approval for actions with side effects.']]],
'Human-in-the-Loop': [
['How do you add human approval in LangGraph?', ['Call <code>interrupt()</code> in a node (needs a checkpointer).', 'The graph pauses; a person reviews.', 'Resume with <code>Command(resume=...)</code>.']],
['Why is a checkpointer needed?', ['The paused state must be saved.', 'Then the graph can continue later — even hours later or on another server.']],
['Where should you add human approval?', ['Before actions that cannot be undone or are high risk: payments, sending emails, deleting data, final decisions.']],
['What can the human do at the pause?', ['Approve, reject, edit the data, or give feedback for the agent to retry.']]],
'Memory in LangGraph': [
['Checkpointer vs store?', ['<b>Checkpointer</b>: saves the state of one conversation (short-term memory).', '<b>Store</b>: long-term memory shared across conversations, like user preferences.']],
['What is a thread_id?', ['The ID of one conversation.', 'The checkpointer uses it to load and save that conversation.']],
['Which checkpointers exist?', ['InMemorySaver for testing.', 'SQLite, Postgres or Redis savers for production.']]],
'Streaming in LangGraph': [
['Why stream responses?', ['Users see words or progress immediately instead of waiting for the full answer.']],
['Which stream modes does LangGraph have?', ['<b>values</b>: full state after each step.', '<b>updates</b>: only what changed.', '<b>messages</b>: LLM tokens as they are written.', '<b>custom</b>: your own progress events.']],
['How do you stream to a web page?', ['From a FastAPI endpoint using Server-Sent Events (SSE) or WebSockets.']],
['Token streaming vs step streaming?', ['<b>Token</b>: the answer appears word by word.', '<b>Step</b>: shows which step or tool is running now.']]],
'Subgraphs': [
['What is a subgraph?', ['A complete graph used as one node inside a bigger graph.']],
['How does state pass between them?', ['Through shared field names.', 'Or by mapping inputs and outputs in a wrapper node.']],
['Why use subgraphs?', ['Reuse, clean separation of work, and testing each part alone.']]],
'Error Handling & Retry Mechanisms': [
['How do you handle failures in agent workflows?', ['Retry with growing wait times for temporary errors.', 'Fall back to another model or tool.', 'Check outputs; route to a recovery step or a human.']],
['What is a RetryPolicy in LangGraph?', ['A setting on a node for automatic retries: how many tries, wait time, which errors.']],
['How do checkpoints help with errors?', ['You can continue from the last successful step instead of starting over.']]],
'Building a Chatbot using LangGraph': [
['How do you build a basic chatbot in LangGraph?', ['State with a messages list (add_messages reducer).', 'One chatbot node that calls the LLM.', 'START → chatbot → END, compiled with a checkpointer.']],
['How does the chatbot remember earlier messages?', ['Use a checkpointer and the same thread_id for each message.']],
['How do you add tools to the chatbot?', ['Give tools to the model, add a ToolNode, and loop with tools_condition.']]],
'Persistence in LangGraph / Time Travel': [
['What is persistence?', ['Saving the state after each step.', 'Conversations and runs survive restarts and can be continued.']],
['What is time travel?', ['Look at the history of saved states.', 'Go back to an earlier point, optionally change it, and run again from there.', 'Very useful for debugging.']],
['Which backend for production?', ['Postgres or Redis, so any server can continue the same conversation.']]],
'Building a Chatbot with UI using LangGraph & Streamlit': [
['How do you keep chat history in Streamlit?', ['Store messages in <code>st.session_state</code>.', 'Use one thread_id per user session for the checkpointer.']],
['How do you stream output in Streamlit?', ['Use <code>st.write_stream</code> (or update a placeholder) with the graph\'s token stream.']],
['Limits of Streamlit for production?', ['It reruns the script on every action.', 'Not ideal for many users — use FastAPI + a separate frontend for production.']]],
'Complete Multi-Agent AI System': [
['When do you need multiple agents?', ['When the task has separate skills, tools or permissions.', 'Example: research, scoring, writing and review.']],
['What are the downsides of multi-agent systems?', ['More LLM calls — more cost and delay.', 'Agents can miscommunicate; harder to debug.']],
['How do agents share information?', ['Through shared graph state, handoff messages or a shared store.']]],
'Asynchronous & Bidirectional Communication': [
['Why use async in agent systems?', ['Most time is spent waiting for APIs and tools.', 'Async runs many waits at once and serves more users.']],
['What is bidirectional communication?', ['Agents both send and receive.', 'Example: a reviewer sends corrections back to the writer.']],
['How do you run LangGraph asynchronously?', ['Write async node functions and use <code>ainvoke</code> / <code>astream</code>.']]],
'Supervisor Architecture': [
['What is the supervisor pattern?', ['One supervisor agent gets the task.', 'It picks which worker agent acts next, collects results, and decides when it is done.']],
['Pros and cons?', ['<b>Pros</b>: clear control, easy to add workers, one place to log.', '<b>Cons</b>: extra LLM call each step; the supervisor can become a bottleneck.']],
['Supervisor vs handoff (swarm)?', ['<b>Supervisor</b>: all routing goes through one agent.', '<b>Handoff</b>: agents pass control directly to each other.']]],
'Multi-Agent Collaboration': [
['Which collaboration patterns exist?', ['Pipeline, supervisor–worker, hierarchical teams, handoffs, debate/critic, parallel work + merge.']],
['How do you stop agents going in circles?', ['Clear roles and stop rules.', 'Maximum number of turns.', 'One agent owns the final decision.']],
['How do you evaluate a multi-agent system?', ['Overall task success, quality of each agent, number of steps and cost.', 'Review traces of the handoffs.']]],
'LangSmith Tracing & Observability': [
['What is LangSmith used for?', ['Tracing every LLM call, tool call and step.', 'Plus test datasets, evaluations, prompt versions and monitoring.']],
['What should you log for an agent?', ['Inputs and outputs of each step, tool calls and errors.', 'Tokens, speed, cost, model and prompt versions, user feedback.', 'Mask personal data.']],
['How does tracing help debugging?', ['You see exactly which step chose the wrong tool or got bad data.']]],
'Smart Loan Approval System — Complete End-to-End Flow': [
['Explain your end-to-end agent architecture.', ['Intake → read documents → identity and credit checks with tools.', 'Policy lookup with RAG → rule-based scoring → LLM explanation.', 'Human approval for edge cases → decision letter.', 'All in LangGraph with checkpoints and tracing.']],
['Which decisions are rules and which are the LLM?', ['<b>Rules (code)</b>: limits, thresholds, compliance — must be exact.', '<b>LLM</b>: reading documents, explaining decisions, writing messages.']],
['How do you keep it fair and auditable?', ['Log every input, rule result and decision with versions.', 'Avoid sensitive personal attributes; test with changed-only-one-field cases.', 'Human review for borderline cases.']]],
'Agents and ReAct': [
['What is the ReAct pattern?', ['Loop: <b>Thought</b> → <b>Action</b> (tool call) → <b>Observation</b>.', 'Repeat until the agent can give the final answer.']],
['How does an agent know when to stop?', ['When the model answers without calling a tool.', 'Or when the step limit is reached.']],
['Common ReAct failures?', ['Wrong tool, loops, made-up tool results, losing the goal.', 'Fix with clear tool descriptions, step limits and output checks.']]],
'Workflows vs Agents (When Not to Use Agents)': [
['Workflow vs agent?', ['<b>Workflow</b>: steps are fixed in code.', '<b>Agent</b>: the LLM decides the steps and tools.']],
['When should you NOT use an agent?', ['When the steps are known and fixed.', 'When results must be predictable (compliance).', 'When speed and cost must be low.']],
['What is the recommended approach?', ['Start simple: one LLM call, then a workflow.', 'Add agent freedom only when it clearly helps.']]],
'Tool Design and the Tool-Calling Loop': [
['What makes a good tool?', ['One clear job and a clear name.', 'A precise description and typed, checked inputs.', 'Short, structured results and helpful error messages.']],
['How many tools should an agent have?', ['As few as needed.', 'Too many similar tools confuse the model — group them or split into specialist agents.']],
['Explain the tool-calling loop.', ['Model → tool request → run tool → add result → model again.', 'Stops at the final answer or the step limit.']]],
'Agent Memory and Planning': [
['What types of agent memory exist?', ['<b>Short-term</b>: current conversation.', '<b>Long-term</b>: facts across sessions.', '<b>Episodic</b>: past events.', '<b>Semantic</b>: general knowledge and rules.']],
['What is planning in agents?', ['Breaking a goal into steps before or while working.', 'So the agent works in order instead of guessing each move.']],
['How is long-term memory stored?', ['In a database or vector store per user.', 'Retrieved when relevant; updated carefully to avoid wrong or private data.']]],
'Planning and Reflection (Plan-and-Execute, Self-Critique)': [
['What is plan-and-execute?', ['A planner makes a list of steps.', 'An executor does each step with tools.', 'The planner re-plans if results change.']],
['What is reflection (self-critique)?', ['The agent checks its own output against a checklist and fixes it.', 'Better quality, but more calls.']],
['Plan-and-execute vs ReAct?', ['<b>ReAct</b>: decides one step at a time — flexible but can wander.', '<b>Plan-and-execute</b>: plans first — more structured and easier to track.']]],
'Long-Term Memory and Context Compaction': [
['What is context compaction?', ['Summarising or trimming old messages and tool results.', 'Long tasks stay inside the context window without losing key facts.']],
['What should you keep when compacting?', ['The goal, decisions, open tasks and key facts.', 'Drop raw tool outputs and repeats; store details outside if needed later.']],
['Risks of long-term memory?', ['Saving wrong facts, privacy problems, outdated memories.', 'Needs checks, expiry and user control.']]],
'Multi-Agent Systems': [
['What is a multi-agent system?', ['Several specialist agents, each with its own role, prompt and tools, working together.']],
['Single agent or multi-agent — how do you decide?', ['Start with one agent.', 'Split when the prompt or tool list gets too big, skills or permissions differ, or parallel work helps.']],
['How do you control cost?', ['Cheaper models for simple agents.', 'Turn limits, caching, and fewer agent-to-agent messages.']]],
'Multi-Agent Patterns (Supervisor, Hierarchical, Handoffs)': [
['Explain supervisor, hierarchical and handoff patterns.', ['<b>Supervisor</b>: one manager routes work to workers.', '<b>Hierarchical</b>: managers of managers for large teams.', '<b>Handoff</b>: one agent passes control directly to another.']],
['When to use the hierarchical pattern?', ['Large systems with many agents grouped into teams.', 'Each manager only chooses among a few workers.']],
['What should a handoff include?', ['The task, the needed context and the reason — so the next agent does not start from zero.']]],
'CrewAI and AutoGen': [
['What is CrewAI?', ['Define agents with roles and goals, give them tasks, and run them as a "crew".', 'Quick for role-based teams.']],
['What is AutoGen?', ['Microsoft\'s framework where agents talk to each other in conversations to solve tasks.']],
['LangGraph vs CrewAI vs AutoGen?', ['<b>LangGraph</b>: detailed control, saved state and human approval — good for production.', '<b>CrewAI</b>: simple and fast to prototype.', '<b>AutoGen</b>: conversation-style multi-agent work.']]],
'Agent SDKs (OpenAI Agents SDK, Claude Agent SDK, Google ADK)': [
['What do agent SDKs give you?', ['A ready agent loop, tool definitions, handoffs, guardrails, tracing and sessions.']],
['What are handoffs and guardrails in the OpenAI Agents SDK?', ['<b>Handoffs</b>: one agent passes the task to another.', '<b>Guardrails</b>: checks on input/output that can stop a run.']],
['When pick a vendor SDK over LangGraph?', ['When you mostly use one provider and want something simple fast.', 'LangGraph when you need model-independence and fine control.']]],
'MCP (Model Context Protocol)': [
['What is MCP?', ['<b>Model Context Protocol</b>: an open standard (from Anthropic).', 'Connects AI apps to tools and data through MCP servers.', 'Build a tool once, use it in any MCP-compatible app.']],
['What do MCP servers provide?', ['<b>Tools</b> (actions), <b>resources</b> (data to read) and <b>prompts</b> (templates).']],
['MCP vs function calling?', ['<b>Function calling</b>: how a model asks for a tool inside one app.', '<b>MCP</b>: a standard way to share tools across many apps — like a USB-C port for AI.']],
['Which transports does MCP use?', ['<b>stdio</b> for local servers, <b>HTTP (streamable)</b> for remote servers.']],
['MCP security concerns?', ['Untrusted servers and hidden instructions in tool descriptions.', 'Too many permissions and weak credential handling.', 'Use trusted servers, authentication and minimum permissions.']]],
'A2A Protocol (Agent-to-Agent)': [
['What is A2A?', ['An open protocol (from Google) that lets agents from different companies and frameworks find each other and exchange tasks.']],
['MCP vs A2A?', ['<b>MCP</b>: agent ↔ tools and data.', '<b>A2A</b>: agent ↔ agent.', 'They work together.']],
['What is an Agent Card?', ['A JSON file describing an agent: name, skills, address and login method.', 'Used to discover agents.']]],
'Coding Agents': [
['How do coding agents work?', ['Read the code, plan changes, edit files.', 'Run commands and tests, read errors, and repeat until tests pass.']],
['How are coding agents evaluated?', ['Benchmarks like SWE-bench (fix real GitHub issues, checked by tests).', 'Plus your own tests and code review.']],
['What safety measures do they need?', ['Run in a sandbox; ask before risky commands.', 'Keep secrets out; a human reviews before merging.']]],
'AI-Assisted Coding Tools (Claude Code, Cursor)': [
['How do you use AI coding tools well?', ['Give clear tasks and context.', 'Work in small steps and ask for tests.', 'Review every change; keep project rules in a file (like CLAUDE.md).']],
['Risks of AI-generated code?', ['Hidden bugs and security issues.', 'Old APIs and licence concerns.', 'Using code you do not understand — always review and test.']],
['Autocomplete vs agent coding tools?', ['<b>Autocomplete</b>: suggests the next lines while you type.', '<b>Agent tools</b>: plan, edit many files, run commands and fix errors.']]],
'Voice Agents (Speech-to-Text, LLM, Text-to-Speech)': [
['What is the architecture of a voice agent?', ['Speech-to-text → LLM (with tools) → text-to-speech.', 'Or one real-time speech-to-speech model.', 'Plus detection of when the user is speaking, and streaming.']],
['Why is speed so important?', ['Talk feels natural only with replies under about a second.', 'Use streaming, fast models and short answers.']],
['What is barge-in?', ['The user interrupts while the agent is speaking.', 'The agent must stop talking and listen.']]],
'Agent Evaluation': [
['How do you evaluate an AI agent?', ['Task success rate on realistic scenarios.', 'Correct tools and arguments, number of steps.', 'Cost, speed and safety problems.']],
['What is trajectory evaluation?', ['Checking the <b>path</b> of steps and tools the agent took, not only the final answer.']],
['Why is agent evaluation harder than LLM evaluation?', ['Many random steps, external tools and many valid paths.', 'Needs scenario tests, mocked tools and repeated runs.']]],
'Red-Teaming and Adversarial Testing of Agents': [
['What is red-teaming?', ['Attacking your own system on purpose (prompt injection, jailbreaks, data leaks, harmful tool use).', 'To find weaknesses before real users do.']],
['Which attacks target agents specifically?', ['Hidden instructions in documents, web pages or tool outputs.', 'Misusing tools (too much power).', 'Leaking data through tool calls.']],
['How do you automate red-teaming?', ['Run attack prompt sets with tools like promptfoo, Garak or PyRIT in CI.', 'Track results across versions.']]],
'FastAPI for GenAI': [
['Why is FastAPI popular for GenAI backends?', ['Async support for slow LLM calls.', 'Pydantic input/output checks and automatic API docs.', 'Easy streaming and good speed.']],
['How do you stream LLM output from FastAPI?', ['Return a <code>StreamingResponse</code> (or SSE) from an async generator that yields tokens.']],
['How do you structure a GenAI API?', ['Pydantic request/response models.', 'Dependencies for clients and login.', 'Background tasks for long jobs; middleware for logs and rate limits.']]],
'Authentication and Security (JWT, API Keys, Role-Based Access)': [
['What is a JWT?', ['A signed token with user info (ID, roles, expiry).', 'The server can verify it without storing sessions.']],
['API key vs JWT/OAuth?', ['<b>API key</b>: identifies an app — simple, for server-to-server.', '<b>JWT/OAuth</b>: identifies users, with expiry and permissions.']],
['How do you apply role-based access in a RAG or agent app?', ['Check the user\'s role before any tool runs.', 'Filter retrieved documents by permission so users only see allowed data.']]],
'Streaming Responses ': [],
'Background Jobs and Queues (Celery, Redis)': [
['Why use a task queue for GenAI work?', ['Long jobs (document processing, bulk summaries) should not block the API.', 'Workers run them in the background with retries.']],
['How do Celery and Redis work together?', ['The API puts a task message in Redis (the broker).', 'Celery workers pick it up, run it and save the result.', 'The client checks the status later.']],
['How do you make background jobs reliable?', ['Safe to re-run (idempotent), retries with backoff, timeouts.', 'Failed-job handling and status tracking.']]],
'Streamlit and Gradio UIs': [
['Streamlit vs Gradio?', ['<b>Streamlit</b>: data apps and dashboards in Python.', '<b>Gradio</b>: quick ML demos with inputs and outputs, easy to share (Hugging Face Spaces).']],
['When are they not enough?', ['Large multi-user products with custom design and login.', 'Then use a real frontend (React) with an API backend.']]],
'Docker and Cloud Deployment': [
['Why put a GenAI app in Docker?', ['The same environment everywhere, easy scaling, repeatable deployments.']],
['How do you keep images small and secure?', ['Slim base image and multi-stage builds.', 'Fixed dependency versions and a non-root user.', 'Pass secrets at run time — never inside the image.']],
['How would you deploy an LLM app on the cloud?', ['Container on a managed service (Cloud Run, ECS, App Service or Kubernetes).', 'Load balancer, autoscaling, managed database, secret manager and monitoring.']]],
'MLOps Basics (CI/CD, Versioning, Logging)': [
['What is LLMOps?', ['MLOps for LLM apps.', 'Version prompts, models and data; test automatically; deploy; monitor quality, cost and drift; learn from feedback.']],
['What should be versioned?', ['Code, prompts, model names, embedding models, indexes and test datasets.']],
['What does CI/CD look like for an LLM app?', ['On every change: unit tests, prompt/agent tests on a fixed dataset, security checks.', 'Then staged release with monitoring and rollback.']]],
'Regression Testing of Prompts and Agents in CI': [
['How do you regression-test prompts?', ['Keep a fixed set of test inputs with expected behaviour.', 'Run it on every prompt or model change.', 'Fail the build if scores drop.']],
['How do you test answers that change each run?', ['Use temperature 0 where possible.', 'Check structure and key facts instead of exact text.', 'Use similarity scores or an LLM judge, and repeat runs.']],
['Which tools help?', ['promptfoo, DeepEval, LangSmith evaluations and pytest checks.']]],
'Scaling and Latency (Batching, Rate Limits, Load Handling)': [
['How do you reduce latency?', ['Stream the answer.', 'Smaller/faster models, shorter prompts and answers.', 'Caching and running tool calls in parallel.']],
['How do you handle provider rate limits?', ['Queues and retries with growing waits.', 'Token budgets, multiple keys or regions, backup providers.']],
['How would you scale a RAG app 1000×?', ['Stateless API copies with autoscaling.', 'Caching, a managed vector DB with replicas, async processing.', 'Monitor slow requests (p95) and cost.']]],
'Inference Engineering (vLLM, Batching, Serving Open Models)': [
['What is vLLM and why is it fast?', ['An open-source engine for serving LLMs.', '<b>PagedAttention</b> uses GPU memory for the KV cache efficiently.', '<b>Continuous batching</b> keeps the GPU busy.']],
['What is continuous batching?', ['New requests join the running batch as soon as others finish.', 'No waiting for a whole batch.']],
['Which serving metrics matter?', ['Time to first token, tokens per second, requests per second, p95/p99 latency, GPU memory.']],
['How do you fit a big model on limited GPUs?', ['Quantization, splitting the model across GPUs (tensor parallelism), and limiting context and batch size.']]],
'Production Evaluation and Monitoring (LangSmith)': [
['What do you monitor in production?', ['Speed, errors, tokens and cost.', 'User feedback and quality scores on samples (faithfulness, relevance).', 'Changes in the kind of questions asked.']],
['Offline vs online evaluation?', ['<b>Offline</b>: run test datasets before release.', '<b>Online</b>: score real traffic with sampling, feedback and A/B tests.']],
['How do you use user feedback?', ['Collect thumbs up/down with traces.', 'Study the bad cases, add them to tests, and fix prompts or retrieval.']]],
'Observability Tools (Langfuse, Helicone)': [
['What is Langfuse?', ['Open-source LLM monitoring: traces, prompt management, evaluations and cost; can be self-hosted.']],
['What is Helicone?', ['A proxy that logs LLM requests, cost and speed.', 'Adds caching and rate limits by changing one base URL.']],
['LangSmith vs Langfuse?', ['Both trace and evaluate LLM apps.', '<b>LangSmith</b>: deepest LangChain/LangGraph integration.', '<b>Langfuse</b>: open-source and works with any framework.']]],
'Chatbot Capstone': [
['How would you design a production chatbot?', ['Frontend → FastAPI → LangGraph agent with RAG and tools.', 'Checkpointer for memory, login, guardrails, streaming, tracing and a test set.']],
['How do you measure if the chatbot is good?', ['Resolved questions, answer accuracy and faithfulness.', 'Escalation rate, user satisfaction, speed and cost per chat.']],
['What if the bot cannot answer?', ['Detect low confidence or no search results.', 'Say so honestly and hand over to a human with the chat history.']]],
'Final Capstone: Smart Loan Approval System': [
['Explain your capstone project in 2 minutes.', ['The problem it solves.', 'The architecture: agents, tools, RAG, rules and human approval.', 'How data flows, how you tested and monitored it.', 'Results and what you would improve.']],
['What were the hardest problems?', ['Reliable document reading.', 'Consistent decisions — moved limits into code rules.', 'Made-up reasons — grounded explanations with sources.', 'Approval pauses — checkpointer + interrupt.']],
['How did you make it production-ready?', ['Login and role-based access, personal-data masking.', 'Retries and fallbacks, tracing, CI tests.', 'Docker deployment and monitoring dashboards.']],
['What would you improve next?', ['Better test data and fairness checks.', 'Lower cost with model routing.', 'More integrations through MCP.']]]
});
delete window.IVQ['Streaming Responses '];
