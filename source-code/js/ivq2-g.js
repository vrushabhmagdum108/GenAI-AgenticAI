/* Interview answers, full-sentence explanations. Agentic AI. */
window.IVQ = Object.assign(window.IVQ || {}, {
'Introduction to Agentic AI using LangGraph': [
['What is LangGraph?', ['LangGraph is a framework for building AI agents and workflows as a graph of steps.', 'It supports shared state, loops, branches, streaming, saved progress and human approval.', 'It is made by the LangChain team and is widely used for production agents.']],
['Why use LangGraph instead of a simple loop around an LLM?', ['A simple loop gives little control and is hard to debug or resume after a failure.', 'LangGraph makes each step and decision explicit, and saves the state after every step.', 'It also supports human approval pauses and works well with tracing tools.']],
['What is durable execution?', ['Durable execution means the state is saved after every step of the workflow.', 'If the agent crashes or waits for a human, it can continue later from the same point.', 'This is important for long-running and approval-based workflows.']]],
'Generative AI vs Agentic AI': [
['What is the difference between Generative AI and Agentic AI?', ['Generative AI creates content, such as text or images, when given a prompt.', 'Agentic AI works towards a goal by planning steps, using tools and taking actions.', 'It checks the results and repeats until the goal is reached.']],
['What is the difference between an AI agent and agentic AI?', ['An AI agent is a single component that uses an LLM and tools to act.', 'Agentic AI is the overall approach or system, which may include several agents, memory, planning and coordination.']],
['Give a simple example of each.', ['Generative AI: writing a reply to a customer email.', 'Agentic AI: reading the email, looking up the customer\'s order with a tool, deciding on a refund and drafting the reply for approval.']]],
'What is Agentic AI?': [
['What are the main components of an AI agent?', ['An LLM acts as the brain that reasons and decides.', 'Tools let the agent take actions, and memory or state stores information.', 'Planning and a control loop decide the next step until the goal is reached.']],
['How much autonomy should an agent have?', ['An agent should have only as much freedom as is safe for the task.', 'Production agents use step limits, minimum tool permissions and clear rules.', 'Risky actions, such as payments, should need human approval.']],
['What are the main risks of agentic systems?', ['Agents can take wrong or unsafe actions and get stuck in loops.', 'They can be expensive and can be tricked by prompt injection through tools.', 'They are also harder to debug, so they need limits, monitoring and testing.']]],
'LangChain vs LangGraph': [
['What is the difference between LangChain and LangGraph?', ['LangChain, through LCEL, builds straight pipelines such as prompt → model → parser.', 'LangGraph builds graphs that can loop, branch, save state and pause for human approval.', 'LangChain suits fixed flows, while LangGraph suits agents.']],
['When is plain LangChain enough?', ['LangChain is enough for simple, fixed flows such as basic RAG question answering or summarisation.', 'If the workflow needs loops, decisions or approvals, LangGraph is the better choice.']],
['Can LangChain and LangGraph be used together?', ['Yes, they are designed to work together.', 'LangChain models, prompts, tools and retrievers are commonly used inside LangGraph nodes.']]],
'LangGraph Core Concepts': [
['Explain state, nodes and edges in LangGraph.', ['State is the shared data that moves through the graph.', 'Nodes are functions that read the state and return updates.', 'Edges decide which node runs next, either always the same node or based on a condition.']],
['What is a StateGraph, and why do you compile it?', ['A StateGraph is the builder where you add nodes and edges.', 'Calling compile() checks the graph and turns it into a runnable application.', 'Options such as a checkpointer and interrupts are added at this step.']],
['What are START and END?', ['START is a special node that marks where the graph begins.', 'END is a special node that marks where the graph finishes.', 'Every graph needs a path from START to END.']]],
'State Management': [
['How do you define state in LangGraph?', ['State is usually defined as a TypedDict or a Pydantic model.', 'It lists every field that nodes will read or update, such as messages, documents or a decision.', 'Clear types make the workflow easier to understand and debug.']],
['How do nodes update the state?', ['A node returns only the fields it has changed.', 'LangGraph merges these updates into the existing state.', 'Each field\'s reducer decides how the merge happens, and the default is to replace the old value.']],
['What is the difference between state, memory and persistence?', ['State is the data used during one run of the graph.', 'Memory is information kept across turns or sessions.', 'Persistence means saving the state, so it survives restarts and can be resumed.']]],
'Nodes, Edges, START & END': [
['What is the difference between a normal edge and a conditional edge?', ['A normal edge always goes from one node to the same next node.', 'A conditional edge calls a routing function that looks at the state.', 'The routing function then chooses which node runs next.']],
['What can a node be in LangGraph?', ['A node can be any Python function that takes the state and returns updates.', 'Common examples are an LLM call, a tool call, a validation step or a whole subgraph.']],
['How do you create a loop in LangGraph, and how do you stop it?', ['You add an edge from a later node back to an earlier node.', 'To stop it, include a clear stop condition, such as a maximum number of attempts in the state.', 'LangGraph\'s recursion limit also stops runaway loops.']]],
'Reducers': [
['What is a reducer in LangGraph?', ['A reducer is a function that decides how a new update combines with the existing value of a state field.', 'Without a reducer, the new value simply replaces the old one.']],
['What does Annotated[list, operator.add] do?', ['It tells LangGraph to append new items to the list instead of replacing it.', 'This is useful when several nodes add results to the same list.']],
['What does add_messages do?', ['add_messages is a built-in reducer for chat messages.', 'It adds new messages to the conversation.', 'It also updates existing messages that have the same ID.']],
['Why are reducers important for parallel nodes?', ['When two nodes run in parallel, they may update the same field at the same time.', 'The reducer defines how to combine both updates.', 'Without a reducer, LangGraph raises an error because it does not know which value to keep.']]],
'Sequential Workflows': [
['What is a sequential workflow?', ['A sequential workflow runs nodes one after another in a fixed order.', 'Each node uses the output of the previous node.', 'For example: extract details → validate → score → write report.']],
['Why use LangGraph even for a simple sequence?', ['You still get shared state, saved progress, streaming and tracing.', 'It is also easy to add branches, loops or approval steps later.']]],
'Parallel Workflows': [
['How do you run nodes in parallel in LangGraph?', ['You connect one node to several nodes, which is called fan-out.', 'These nodes run at the same time.', 'A later node waits until all of them finish, which is called fan-in.']],
['What is the Send API?', ['The Send API creates parallel tasks while the graph is running.', 'For example, it can create one task for each document in a list.', 'This is used for map-reduce workflows.']],
['What must you handle in parallel workflows?', ['You must merge the results correctly using reducers.', 'You must handle the case where one branch fails.', 'You must also respect API rate limits, because many calls happen at once.']]],
'Conditional Workflows': [
['How does conditional routing work in LangGraph?', ['You use add_conditional_edges with a router function.', 'The router looks at the current state and returns the name of the next node.', 'This works like an if-else statement in the graph.']],
['Should routing decisions be made by the LLM or by code?', ['Clear rules, such as "amount above the limit goes to manual review", should be written in code.', 'Code is cheaper, faster and fully predictable.', 'The LLM should route only when understanding language is required.']],
['What is the Command object?', ['Command is a return value from a node.', 'It updates the state and chooses the next node in one step.', 'It is useful for dynamic routing and handing work to another agent.']]],
'Iterative Workflows': [
['What is an iterative workflow?', ['An iterative workflow repeats steps in a loop until the result is good enough.', 'A common example is generate → review → improve.']],
['How do you prevent infinite loops?', ['Keep a counter of attempts in the state and stop after a maximum number.', 'Define a clear stop condition, such as "reviewer approved".', 'Set LangGraph\'s recursion limit as a final safety net.']],
['Give an example of an evaluator-optimizer loop.', ['A writer agent drafts a report.', 'A reviewer agent checks that every claim has evidence and lists the problems.', 'The writer fixes the draft, and the loop repeats until it is approved or the limit is reached.']]],
'Tool Calling & Tool Integration': [
['How does tool calling work in a LangGraph agent?', ['The tools are bound to the model, so it knows which tools exist.', 'The model returns tool calls, and a ToolNode runs them and adds the results as tool messages.', 'The loop continues until the model gives a final answer without any tool calls.']],
['What are ToolNode and tools_condition?', ['ToolNode is a prebuilt node that runs the tools the model asked for.', 'tools_condition is a routing function.', 'It sends the flow to the ToolNode if there are tool calls, and to END if there are none.']],
['How do you make tools safe?', ['Give each tool only the minimum permissions it needs.', 'Validate inputs and add timeouts and rate limits.', 'Log every call, and require human approval for actions such as payments or deletions.']]],
'Human-in-the-Loop': [
['How do you add human approval in LangGraph?', ['Call interrupt() inside a node, which pauses the graph.', 'A checkpointer saves the state while it waits.', 'After the person reviews it, the graph is resumed with Command(resume=...).']],
['Why is a checkpointer needed for human-in-the-loop?', ['The paused state must be saved somewhere.', 'Without saved state, the graph could not continue later, perhaps hours later or on another server.']],
['Where should human approval be added?', ['Before actions that cannot be undone or carry high risk.', 'Examples include making payments, approving loans, sending emails to customers and deleting data.']],
['What can a human do when the graph is paused?', ['The person can approve the proposed action or reject it.', 'They can edit the data, such as changing an amount.', 'They can also give feedback so the agent tries again.']]],
'Memory in LangGraph': [
['What is the difference between a checkpointer and a store?', ['A checkpointer saves the state of one conversation, which acts as short-term memory.', 'A store holds long-term memory that is shared across conversations.', 'User preferences are a typical example of long-term memory.']],
['What is a thread_id?', ['A thread_id identifies one conversation.', 'The checkpointer uses it to load and save that conversation\'s state.', 'Using the same thread_id continues the same conversation.']],
['Which checkpointers are available?', ['InMemorySaver is used for testing and development.', 'SQLite, Postgres and Redis savers are used in production.', 'They keep the data safe across restarts and multiple servers.']]],
'Streaming in LangGraph': [
['Why should agent applications stream their responses?', ['Agents can take many seconds to finish all their steps.', 'Streaming shows progress or words immediately, so users are not left waiting.', 'This makes the application feel much faster.']],
['What stream modes does LangGraph support?', ['"values" streams the full state after each step, and "updates" streams only what changed.', '"messages" streams the LLM\'s tokens as they are generated.', '"custom" streams your own progress events from inside nodes.']],
['How do you stream to a web page?', ['Create a FastAPI endpoint that loops over the graph\'s stream.', 'Send the data to the browser using Server-Sent Events or WebSockets.', 'The page then shows the progress and words as they arrive.']]],
'Subgraphs': [
['What is a subgraph?', ['A subgraph is a complete compiled graph used as a single node inside a larger graph.', 'It helps split a big workflow into smaller, reusable parts.']],
['How is data passed between a parent graph and a subgraph?', ['Data can pass through state fields that both graphs share.', 'If the schemas are different, a wrapper node maps the inputs and outputs.']],
['Why use subgraphs?', ['They make workflows modular and reusable.', 'Different teams can own different parts.', 'Each part can be tested on its own, and each agent can have its own subgraph.']]],
'Error Handling & Retry Mechanisms': [
['How do you handle failures in agent workflows?', ['Retry temporary errors, such as timeouts, with increasing wait times.', 'Fall back to another model or tool when one keeps failing.', 'Validate outputs and send unresolved cases to a recovery step or a human.']],
['What is a RetryPolicy in LangGraph?', ['A RetryPolicy is a setting on a node that retries it automatically when it fails.', 'You can set the number of attempts, the wait time between them and which errors to retry.']],
['How do checkpoints help with errors?', ['Checkpoints save the state after each successful step.', 'After a failure, the workflow can continue from the last saved step.', 'This saves time and cost compared with starting again.']]],
'Building a Chatbot using LangGraph': [
['How do you build a basic chatbot in LangGraph?', ['Define a state with a messages list that uses the add_messages reducer.', 'Add one chatbot node that calls the LLM.', 'Connect START → chatbot → END and compile the graph with a checkpointer.']],
['How does the chatbot remember earlier messages?', ['It uses a checkpointer to save the conversation.', 'The same thread_id is passed with every message.', 'This loads the previous messages automatically.']],
['How do you add tools to the chatbot?', ['Bind the tools to the model and add a ToolNode.', 'Use tools_condition to route between the chatbot node and the ToolNode.', 'The chatbot then loops until it has the final answer.']]],
'Persistence in LangGraph / Time Travel': [
['What is persistence in LangGraph?', ['Persistence means saving the state of the graph after every step.', 'This lets conversations and long workflows survive restarts.', 'It also allows them to be continued later.']],
['What is time travel in LangGraph?', ['Time travel lets you look at the history of saved states.', 'You can go back to an earlier step, optionally change the state, and run the graph again from there.', 'It is very useful for debugging agent decisions.']],
['Which persistence backend should be used in production?', ['A database-backed checkpointer, such as Postgres or Redis, should be used.', 'This allows any server in a cluster to continue the same conversation.', 'It also keeps data safe if a server restarts.']]],
'Building a Chatbot with UI using LangGraph & Streamlit': [
['How do you keep chat history in a Streamlit app?', ['Store the list of messages in st.session_state.', 'Display them again each time the script reruns.', 'Use one thread_id per user session for the LangGraph checkpointer.']],
['How do you stream LLM output in Streamlit?', ['Use st.write_stream with the graph\'s token stream.', 'Alternatively, update an empty placeholder in a loop.', 'The answer then appears word by word.']],
['What are the limitations of Streamlit for production?', ['Streamlit reruns the whole script on every user action.', 'It is not designed for many users at the same time.', 'Production apps usually use FastAPI with a separate frontend such as React.']]],
'Complete Multi-Agent AI System': [
['When do you need more than one agent?', ['Use multiple agents when a task needs clearly different skills, tools or permissions.', 'An example is research, scoring, writing and review.', 'Separate agents are easier to build, test and secure.']],
['What are the downsides of multi-agent systems?', ['They make more LLM calls, which increases cost and delay.', 'Agents can misunderstand each other or repeat work.', 'They are also harder to debug and evaluate.']],
['How do agents share information?', ['They share information through the graph\'s shared state.', 'They can also pass handoff messages to each other.', 'A shared long-term store can hold information they all need.']]],
'Asynchronous & Bidirectional Communication': [
['Why use async in agent systems?', ['Agents spend most of their time waiting for LLMs, APIs and tools.', 'Async code lets many of these waits happen at the same time.', 'This makes the system faster and able to serve more users.']],
['What is bidirectional communication between agents?', ['It means agents can both send work and receive feedback.', 'For example, a reviewer agent can send corrections back to a writer agent.', 'This back-and-forth improves the quality of the result.']],
['How do you run a LangGraph graph asynchronously?', ['Write the node functions as async functions.', 'Call the graph with ainvoke or astream instead of invoke or stream.']]],
'Supervisor Architecture': [
['What is the supervisor pattern?', ['A supervisor agent receives the task and decides which worker agent should act next.', 'It collects each worker\'s result.', 'It decides when the task is complete.']],
['What are the pros and cons of a supervisor?', ['The supervisor gives clear control, central logging and makes it easy to add new workers.', 'However, it adds an extra LLM call at every step.', 'It can also become a bottleneck.']],
['What is the difference between the supervisor and handoff patterns?', ['In the supervisor pattern, all routing goes through one central agent.', 'In the handoff, or swarm, pattern, agents pass control directly to each other.', 'Handoffs use fewer calls but spread control across agents.']]],
'Multi-Agent Collaboration': [
['What collaboration patterns are used between agents?', ['Agents can work as a pipeline, one after another.', 'They can work under a supervisor, in hierarchical teams or by handing off to each other.', 'They can also debate and critique each other, or work in parallel and merge results.']],
['How do you stop agents from going in circles?', ['Give each agent a clear role and set clear stop rules.', 'Limit the maximum number of turns.', 'Make one agent responsible for the final decision.']],
['How do you evaluate a multi-agent system?', ['Measure the overall task success rate.', 'Check the quality of each agent\'s work and the number of steps and cost.', 'Review traces of the handoffs to find problems.']]],
'LangSmith Tracing & Observability': [
['What is LangSmith used for?', ['LangSmith records traces of every LLM call, tool call and step in an application.', 'It also manages test datasets, evaluations and prompt versions.', 'It is used to monitor apps in production.']],
['What should you log for an AI agent?', ['Log the inputs and outputs of each step, tool calls and errors.', 'Log tokens, response time, cost, and the model and prompt versions used.', 'Log user feedback, and always mask personal data.']],
['How does tracing help debugging?', ['Tracing shows every step the agent took and its inputs and outputs.', 'You can see exactly where it chose the wrong tool or received bad data.', 'Without traces, you could only guess from the final answer.']]],
'Smart Loan Approval System — Complete End-to-End Flow': [
['Walk through the architecture of an end-to-end loan approval agent.', ['The application is received, and documents are read and checked.', 'Identity and credit are checked with tools, and policy rules are applied in code.', 'The LLM explains the decision, borderline cases go to a human, and a decision letter is written, with every step traced.']],
['Which decisions should be made by rules and which by the LLM?', ['Eligibility limits, thresholds and compliance rules must be written in code, because they must be exact and auditable.', 'The LLM should read documents, explain decisions and write messages to customers.']],
['How do you make such a system fair and auditable?', ['Log every input, rule result and decision with the version of the rules and model.', 'Avoid using sensitive personal attributes, and test with cases where only one field changes.', 'Send borderline rejections to a human for review.']]],
'Agents and ReAct': [
['What is the ReAct pattern?', ['ReAct stands for Reason + Act.', 'The agent writes a thought, takes an action by calling a tool and reads the observation.', 'It repeats this loop until it can give the final answer.']],
['How does an agent know when to stop?', ['It stops when the model returns a final answer without calling any tool.', 'It also stops when it reaches the maximum number of steps.', 'The step limit prevents endless loops.']],
['What are common failures of ReAct agents?', ['The agent may choose the wrong tool or loop without making progress.', 'It may invent tool results or lose track of the goal.', 'Clear tool descriptions, step limits and output checks reduce these problems.']]],
'Workflows vs Agents (When Not to Use Agents)': [
['What is the difference between a workflow and an agent?', ['In a workflow, the steps are fixed in code.', 'In an agent, the LLM decides the steps and which tools to use.', 'Workflows are predictable, while agents are flexible.']],
['When should you not use an agent?', ['Do not use an agent when the steps are already known and fixed.', 'Avoid agents when results must be fully predictable, such as for compliance.', 'Avoid them when speed and cost must be very low.']],
['What is the recommended approach to building LLM systems?', ['Start with the simplest solution, such as a single LLM call.', 'Move to a workflow with chaining or routing if needed.', 'Add agent freedom only when it clearly improves the results.']]],
'Tool Design and the Tool-Calling Loop': [
['What makes a good tool for an LLM agent?', ['A good tool has one clear job and a descriptive name.', 'It has a precise description and typed, validated inputs.', 'It returns short, structured results with helpful error messages.']],
['How many tools should an agent have?', ['An agent should have as few tools as it needs.', 'Too many similar tools confuse the model and lead to wrong choices.', 'Tools can be grouped or split across specialist agents.']],
['Explain the tool-calling loop.', ['The model receives the request and decides to call a tool.', 'The application runs the tool and adds the result to the conversation.', 'The model then continues, either calling another tool or giving the final answer.']]],
'Agent Memory and Planning': [
['What types of memory can an agent have?', ['Short-term memory holds the current conversation or task.', 'Long-term memory keeps facts and preferences across sessions.', 'Episodic memory stores past events, and semantic memory stores general facts and rules.']],
['What is planning in AI agents?', ['Planning means breaking a goal into a list of ordered steps.', 'It respects dependencies, so no step runs before its inputs are ready.', 'This makes the agent work in an organised way.']],
['How is long-term memory stored and used?', ['It is stored in a database or vector store, usually per user.', 'Relevant memories are retrieved when needed.', 'Memories must be checked and updated carefully to avoid storing wrong or private information.']]],
'Planning and Reflection (Plan-and-Execute, Self-Critique)': [
['What is the plan-and-execute pattern?', ['A planner creates a list of steps for the task.', 'An executor carries out each step, often using tools.', 'The planner can change the plan if the results show that it needs updating.']],
['What is reflection, or self-critique?', ['After producing an output, the agent checks it against a set of criteria.', 'It then revises the output to fix the problems it found.', 'This improves quality but adds extra LLM calls.']],
['What is the difference between plan-and-execute and ReAct?', ['ReAct decides one step at a time, which is flexible but can wander.', 'Plan-and-execute plans all the steps first, which is more structured and easier to track.']]],
'Long-Term Memory and Context Compaction': [
['What is context compaction?', ['Context compaction summarises or removes older messages and tool results.', 'This keeps a long-running agent within its context window.', 'It does this without losing the important facts.']],
['What should be kept when compacting the context?', ['Keep the goal, key decisions, open tasks and important facts.', 'Remove raw tool outputs and repeated content.', 'Detailed data can be stored outside and retrieved again if needed.']],
['What are the risks of long-term memory?', ['The agent may store wrong or outdated facts.', 'Memories may contain private information.', 'Good memory systems check facts, set expiry rules and let users control what is stored.']]],
'Multi-Agent Systems': [
['What is a multi-agent system?', ['A multi-agent system uses several specialist agents, each with its own role, prompt and tools.', 'They work together on one task under a coordination pattern.']],
['How do you decide between a single agent and multiple agents?', ['Start with a single agent.', 'Split into multiple agents when the prompt or tool list becomes too large.', 'Also split when parts of the task need different skills or permissions, or can run in parallel.']],
['How do you control cost in multi-agent systems?', ['Use cheaper models for simple agents.', 'Limit the number of turns and reuse results with caching.', 'Avoid unnecessary messages between agents.']]],
'Multi-Agent Patterns (Supervisor, Hierarchical, Handoffs)': [
['Explain the supervisor, hierarchical and handoff patterns.', ['In the supervisor pattern, one manager agent routes work to worker agents.', 'In the hierarchical pattern, top managers lead team managers, who lead their own workers.', 'In the handoff pattern, an agent passes control directly to another agent.']],
['When would you use the hierarchical pattern?', ['Use it for large systems with many agents.', 'Agents are grouped into teams, such as a research team and a compliance team.', 'This keeps each manager\'s choices small and manageable.']],
['What should a handoff include?', ['A handoff should include the task, the relevant context and the reason for the handoff.', 'This means the next agent does not have to start from zero.']]],
'CrewAI and AutoGen': [
['What is CrewAI?', ['CrewAI is a framework where you define agents with roles, goals and backstories.', 'You give them tasks and run them as a "crew".', 'The crew can work in a sequential or hierarchical process.']],
['What is AutoGen?', ['AutoGen is Microsoft\'s framework for multi-agent conversations.', 'Agents send messages to each other to solve a task.', 'It includes a user proxy agent that can run code.']],
['How do LangGraph, CrewAI and AutoGen compare?', ['LangGraph gives detailed control, saved state and human approval, so it suits production systems.', 'CrewAI is simple and quick for role-based teams.', 'AutoGen is built around conversations between agents.']]],
'Agent SDKs (OpenAI Agents SDK, Claude Agent SDK, Google ADK)': [
['What do agent SDKs provide?', ['They provide a ready-made agent loop and easy tool definitions.', 'They support handoffs between agents and guardrails.', 'They also include tracing and session or memory handling.']],
['What are handoffs and guardrails in the OpenAI Agents SDK?', ['A handoff lets one agent pass the task to another, more suitable agent.', 'A guardrail checks the input or output.', 'A guardrail can stop the run if something is unsafe or off-topic.']],
['When would you choose a provider\'s agent SDK over LangGraph?', ['Choose a provider SDK when you mainly use one provider and want a simple agent quickly.', 'Choose LangGraph when you need to work with many models.', 'LangGraph is also better when you need fine control and saved state.']]],
'MCP (Model Context Protocol)': [
['What is MCP?', ['MCP stands for Model Context Protocol, an open standard introduced by Anthropic.', 'It connects AI applications to tools and data through MCP servers.', 'A tool built once as an MCP server can be used by any MCP-compatible app.']],
['What do MCP servers provide?', ['They provide tools, which are actions the AI can take.', 'They provide resources, which are data the AI can read.', 'They provide prompts, which are reusable templates.']],
['What is the difference between MCP and function calling?', ['Function calling is how a model requests a tool inside one application.', 'MCP standardises how tools are described and served across many applications.', 'It works like a USB-C port for AI tools.']],
['What are the security concerns with MCP?', ['An MCP server could be untrusted or malicious.', 'Tool descriptions could contain hidden instructions, and servers may have too many permissions.', 'You should use only trusted servers with authentication and minimum permissions.']]],
'A2A Protocol (Agent-to-Agent)': [
['What is the A2A protocol?', ['A2A (Agent-to-Agent) is an open protocol introduced by Google.', 'It lets agents built by different companies and frameworks discover each other.', 'They can then exchange tasks and messages.']],
['What is the difference between MCP and A2A?', ['MCP connects an agent to tools and data.', 'A2A connects one agent to other agents.', 'The two protocols complement each other.']],
['What is an Agent Card?', ['An Agent Card is a JSON description of an agent.', 'It lists the agent\'s name, skills, address and login method.', 'Other agents use it to discover what the agent can do.']]],
'Coding Agents': [
['How do coding agents work?', ['A coding agent reads the codebase and plans the changes.', 'It edits files and runs commands and tests.', 'It reads any errors and repeats until the tests pass.']],
['How are coding agents evaluated?', ['They are tested on benchmarks such as SWE-bench, where they must fix real GitHub issues.', 'The fixes are checked by running real tests.', 'Teams also measure pass rates on their own test suites and review code quality.']],
['What safety measures do coding agents need?', ['They should run in a sandbox and ask for permission before risky commands.', 'Secrets should be kept out of their reach.', 'A human should review every change before it is merged.']]],
'AI-Assisted Coding Tools (Claude Code, Cursor)': [
['How do you use AI coding tools effectively?', ['Give clear tasks with the right context, such as files and coding rules.', 'Work in small steps and ask the tool to write tests.', 'Review every change, and keep project instructions in files such as CLAUDE.md.']],
['What are the risks of AI-generated code?', ['The code may contain hidden bugs or security problems.', 'It may use outdated libraries or raise licence concerns.', 'Developers may also accept code they do not understand, so review and testing are essential.']],
['What is the difference between autocomplete and agentic coding tools?', ['Autocomplete suggests the next lines while you type.', 'Agentic coding tools can plan a task, edit many files, run commands and fix errors by themselves.']]],
'Voice Agents (Speech-to-Text, LLM, Text-to-Speech)': [
['What is the architecture of a voice agent?', ['Speech-to-text converts the user\'s voice into text.', 'An LLM decides the reply, possibly using tools.', 'Text-to-speech speaks the reply, or a real-time speech-to-speech model handles everything in one step.']],
['Why is low latency so important for voice agents?', ['Spoken conversations feel natural only when replies come in about a second.', 'Long pauses make users think the system is broken.', 'Streaming, fast models and short answers keep latency low.']],
['What is barge-in?', ['Barge-in is when the user starts speaking while the agent is still talking.', 'The agent must stop speaking immediately and listen to the user.']]],
'Agent Evaluation': [
['How do you evaluate an AI agent?', ['Measure how often it completes realistic tasks correctly.', 'Check whether it used the right tools with the right inputs.', 'Measure the number of steps, the cost, the response time and any safety problems.']],
['What is trajectory evaluation?', ['Trajectory evaluation checks the path of steps and tools the agent took.', 'It compares this path with an expected or acceptable path.', 'It catches agents that reach the right answer in a wrong or unsafe way.']],
['Why is evaluating agents harder than evaluating a single LLM call?', ['Agents take many steps, and each step has some randomness.', 'They depend on external tools, and there are often several valid paths.', 'This needs scenario test sets, mocked tools and repeated runs.']]],
'Red-Teaming and Adversarial Testing of Agents': [
['What is red-teaming for AI agents?', ['Red-teaming means deliberately attacking your own AI system.', 'Testers try prompt injection, jailbreaks, data leaks and harmful tool use.', 'The goal is to find weaknesses before real attackers or users do.']],
['Which attacks are specific to agents?', ['Indirect prompt injection hides instructions in documents, web pages or tool outputs.', 'Agents can be tricked into misusing tools with too much power.', 'They can also leak data through tool calls.']],
['How do you automate red-teaming?', ['Use attack prompt libraries and tools such as promptfoo, Garak or PyRIT.', 'Run them automatically in CI.', 'Track the results across versions.']]],
'FastAPI for GenAI': [
['Why is FastAPI popular for GenAI backends?', ['It supports async code, which suits slow LLM calls.', 'It validates requests and responses with Pydantic and creates API documentation automatically.', 'It also supports streaming responses and performs well.']],
['How do you stream LLM output from FastAPI?', ['Write an async generator that yields tokens as the model produces them.', 'Return it inside a StreamingResponse or as Server-Sent Events.', 'The client then receives the answer word by word.']],
['How should a GenAI API be structured?', ['Use Pydantic models for requests and responses.', 'Use dependencies for clients and authentication.', 'Use background tasks for long jobs, and middleware for logging and rate limits.']]],
'Authentication and Security (JWT, API Keys, Role-Based Access)': [
['What is a JWT?', ['A JWT (JSON Web Token) is a signed token that contains information such as the user ID, roles and expiry time.', 'The server can check the signature without storing session data.']],
['What is the difference between an API key and JWT or OAuth?', ['An API key identifies an application and is simple to use for server-to-server calls.', 'JWT and OAuth identify individual users.', 'They also support expiry times and permissions.']],
['How do you apply role-based access in a RAG or agent app?', ['Check the user\'s role before any tool runs.', 'Filter the documents that retrieval can return based on the user\'s permissions.', 'This ensures users only see and do what they are allowed to.']]],
'Background Jobs and Queues (Celery, Redis)': [
['Why use a task queue for GenAI workloads?', ['Some tasks, such as processing many documents, take too long for a normal API request.', 'A queue lets workers run these tasks in the background with retries.', 'The API stays fast and responsive.']],
['How do Celery and Redis work together?', ['The API puts a task message into Redis, which acts as the broker.', 'Celery workers take the task, run it and store the result.', 'The client checks the status or is notified when it is done.']],
['How do you make background jobs reliable?', ['Make tasks safe to run more than once (idempotent).', 'Add retries with increasing waits and set timeouts.', 'Track the status of each job and handle failed jobs separately.']]],
'Streamlit and Gradio UIs': [
['What is the difference between Streamlit and Gradio?', ['Streamlit builds data apps and dashboards from Python scripts.', 'Gradio builds quick machine-learning demos with inputs and outputs.', 'Gradio apps are easy to share, for example on Hugging Face Spaces.']],
['When are Streamlit and Gradio not enough?', ['They are not ideal for large products with many users, custom designs and complex login.', 'In those cases, use a proper frontend such as React with an API backend.']]],
'Docker and Cloud Deployment': [
['Why put a GenAI application in a Docker container?', ['A container packages the app with everything it needs.', 'It runs the same way on every machine.', 'This makes deployments repeatable and easy to scale.']],
['How do you keep Docker images small and secure?', ['Use a slim base image and multi-stage builds, and fix dependency versions.', 'Run the app as a non-root user.', 'Pass secrets at run time, and never store them inside the image.']],
['How would you deploy an LLM application to the cloud?', ['Run the container on a managed service such as Cloud Run, ECS, App Service or Kubernetes.', 'Put it behind a load balancer with autoscaling.', 'Use a managed database or vector database, a secret manager and monitoring.']]],
'MLOps Basics (CI/CD, Versioning, Logging)': [
['What is LLMOps?', ['LLMOps is MLOps applied to LLM applications.', 'It covers versioning prompts, models and data, automatic testing in CI/CD and deployment.', 'It also covers monitoring quality, cost and drift, and learning from user feedback.']],
['What should be versioned in an LLM application?', ['Version the code, prompts and model names.', 'Version the embedding models and search indexes.', 'Version the test datasets, so you can reproduce and compare results.']],
['What does a CI/CD pipeline look like for an LLM app?', ['On every change, run unit tests and evaluations of prompts and agents on a fixed dataset.', 'Run security checks as well.', 'Then release in stages with monitoring, and roll back if quality drops.']]],
'Regression Testing of Prompts and Agents in CI': [
['How do you regression-test prompts?', ['Keep a fixed set of test inputs with the expected behaviour.', 'Run them automatically in CI whenever a prompt or model changes.', 'Fail the build if the scores drop below a set threshold.']],
['How do you test outputs that change on every run?', ['Use temperature 0 where possible.', 'Check the structure and the key facts instead of exact wording.', 'Use similarity scores or an LLM judge, and run each test more than once.']],
['Which tools help with prompt regression testing?', ['promptfoo, DeepEval and LangSmith evaluations are popular tools.', 'Custom checks can also be written with pytest.']]],
'Scaling and Latency (Batching, Rate Limits, Load Handling)': [
['How do you reduce latency in LLM applications?', ['Stream responses so users see output immediately.', 'Use smaller, faster models and shorter prompts and answers.', 'Use caching and run independent tool calls in parallel.']],
['How do you handle provider rate limits?', ['Put requests in a queue and retry with increasing waits.', 'Budget tokens per user or feature.', 'Use several API keys or regions, or a backup provider.']],
['How would you scale a RAG system from 100 to 100,000 queries a day?', ['Run several stateless API servers with autoscaling.', 'Add caching and use a managed vector database with replicas.', 'Process heavy work asynchronously, and monitor slow requests and cost.']]],
'Inference Engineering (vLLM, Batching, Serving Open Models)': [
['What is vLLM, and why is it fast?', ['vLLM is an open-source engine for serving LLMs.', 'PagedAttention manages the memory of the KV cache efficiently.', 'Continuous batching keeps the GPU busy with many requests at once.']],
['What is continuous batching?', ['New requests join the running batch as soon as earlier requests finish.', 'The server does not wait for a whole batch to complete.', 'This greatly increases the number of requests handled per second.']],
['Which metrics matter when serving LLMs?', ['Time to first token shows how quickly a response starts.', 'Tokens per second and requests per second show throughput.', 'p95 and p99 latency show slow cases, and GPU memory use shows capacity.']]],
'Production Evaluation and Monitoring (LangSmith)': [
['What do you monitor for an LLM application in production?', ['Monitor response time, errors, token usage and cost.', 'Monitor user feedback and quality scores on a sample of answers, such as faithfulness.', 'Also watch for changes in the types of questions users ask.']],
['What is the difference between offline and online evaluation?', ['Offline evaluation runs fixed test datasets before a release.', 'Online evaluation measures real traffic after release.', 'It uses sampling, user feedback and A/B tests.']],
['How should user feedback be used?', ['Collect thumbs-up and thumbs-down ratings together with the traces.', 'Review the bad cases to find the cause.', 'Add them to the test set and fix the prompts or retrieval.']]],
'Observability Tools (Langfuse, Helicone)': [
['What is Langfuse?', ['Langfuse is an open-source observability platform for LLM applications.', 'It records traces, manages prompts and runs evaluations, and it tracks cost.', 'It can be self-hosted.']],
['What is Helicone?', ['Helicone is a proxy that sits between your app and the LLM provider.', 'It logs every request with its cost and response time.', 'It can add caching and rate limits by changing only the base URL.']],
['What is the difference between LangSmith and Langfuse?', ['Both trace and evaluate LLM applications.', 'LangSmith is closely integrated with LangChain and LangGraph.', 'Langfuse is open-source, works with any framework and can be self-hosted.']]],
'Chatbot Capstone': [
['How would you design a production chatbot?', ['A frontend sends messages to a FastAPI backend.', 'The backend runs a LangGraph agent with RAG and tools, and a checkpointer stores memory.', 'Authentication, guardrails, streaming, tracing and a test set complete the design.']],
['How do you measure whether a chatbot is good?', ['Measure how many questions it resolves and how accurate and faithful its answers are.', 'Track how often it needs to escalate to a human.', 'Track user satisfaction, response time and cost per conversation.']],
['What should the chatbot do when it cannot answer?', ['It should detect low confidence or missing search results.', 'It should honestly say that it does not know.', 'It should hand the conversation to a human, together with the chat history.']]],
'Final Capstone: Smart Loan Approval System': [
['How would you explain your capstone project in two minutes?', ['Start with the problem it solves and who uses it.', 'Explain the architecture: agents, tools, RAG, coded rules and human approval, and how data flows through them.', 'End with how you tested and monitored it, the results and what you would improve.']],
['What were the hardest problems, and how did you solve them?', ['Reading documents reliably was solved with validation and human review for unclear cases.', 'Inconsistent decisions were solved by moving limits into coded rules.', 'Made-up explanations were solved by grounding them in sources, and approval pauses by using a checkpointer with interrupt().']],
['How did you make the system production-ready?', ['It uses login with role-based access and masks personal data.', 'It has retries and fallbacks, tracing, and regression tests in CI.', 'It is deployed with Docker and has monitoring dashboards.']]]
});
