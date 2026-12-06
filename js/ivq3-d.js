/* Interview answers (final style): 3 simple, complete sentences. Agentic AI. */
window.IVQ = Object.assign(window.IVQ || {}, {
'Introduction to Agentic AI using LangGraph': [
['What is LangGraph?', ['LangGraph is a framework for building AI agents and workflows as a graph.', 'Each step is a node, and edges decide which step runs next.', 'It supports loops, shared state, memory and human approval, which simple chains cannot handle well.']],
['Why use LangGraph to build agents?', ['Real agents need to repeat steps, choose different paths and remember what happened.', 'LangGraph gives us full control over this flow.', 'It also adds saving progress, streaming and pausing for a human out of the box.']]],
'Generative AI vs Agentic AI': [
['What is the difference between Generative AI and Agentic AI?', ['Generative AI creates content, such as text or images, from a prompt, and then stops.', 'Agentic AI works towards a goal by planning, using tools and taking several steps on its own.', 'For example, a chatbot writes a reply, while an agent books a meeting by checking calendars and sending invites.']],
['Is every LLM application an agent?', ['No, most LLM apps follow fixed steps written by the developer.', 'An app is agentic only when the LLM decides what to do next.', 'Many good products are simple workflows, not agents.']]],
'What is Agentic AI?': [
['What is an AI agent?', ['An AI agent is a system where an LLM decides which actions to take to reach a goal.', 'It works in a loop: think, use a tool, look at the result, and repeat.', 'It stops when the goal is reached or a limit is hit.']],
['What are the main parts of an agent?', ['The LLM is the brain that reasons and makes decisions.', 'Tools let the agent act, and memory lets it remember past steps and facts.', 'Planning and a control loop tie everything together.']],
['What are the risks of AI agents?', ['Agents can make mistakes that grow over many steps.', 'They can take harmful actions or get stuck in endless loops.', 'So we add step limits, permissions, monitoring and human approval for risky actions.']]],
'LangChain vs LangGraph': [
['What is the difference between LangChain and LangGraph?', ['LangChain is best for straight, step-by-step chains, like prompt then model then parser.', 'LangGraph is best for flows that need loops, branches and shared state.', 'LangGraph is built by the same team and works together with LangChain.']],
['When would you choose LangGraph over LangChain?', ['We choose LangGraph when the agent must repeat steps or choose different paths.', 'We also choose it when we need human approval, saved progress or several agents.', 'For a simple RAG chain, LangChain alone is enough.']]],
'LangGraph Core Concepts': [
['What are the core concepts of LangGraph?', ['State is the shared data that all steps read and update.', 'Nodes are Python functions that do the work, and edges connect the nodes.', 'We build the graph, compile it, and then run it with invoke or stream.']],
['What does compiling a graph do?', ['Compiling checks that the graph is built correctly.', 'It turns the graph into a runnable app.', 'At this point, we can also add a checkpointer for memory and breakpoints for human approval.']]],
'State Management': [
['What is state in LangGraph?', ['State is the shared data that moves through the graph.', 'It is usually defined as a TypedDict or a Pydantic model.', 'Each node reads the state and returns only the parts it wants to change.']],
['Why is good state design important?', ['The state decides what information every node can see.', 'Keeping it small and clear makes the graph easier to debug.', 'For example, storing "messages", "documents" and "answer" as separate fields keeps things simple.']]],
'Nodes, Edges, START & END': [
['What are nodes and edges?', ['A node is a function that takes the state and returns updates to it.', 'An edge decides which node runs next.', 'Edges can be fixed or conditional, based on the current state.']],
['What are START and END?', ['START is the entry point that shows which node runs first.', 'END is the exit point that tells the graph to finish.', 'Every path in the graph must eventually reach END.']]],
'Reducers': [
['What is a reducer in LangGraph?', ['A reducer decides how a node\'s update is combined with the existing state.', 'Without a reducer, the new value simply replaces the old value.', 'With a reducer like add_messages, new messages are added to the list instead.']],
['Why are reducers needed for parallel nodes?', ['When two nodes run at the same time, both may update the same field.', 'Without a reducer, one update would overwrite the other.', 'A reducer, such as operator.add, safely combines both updates.']]],
'Sequential Workflows': [
['What is a sequential workflow?', ['In a sequential workflow, nodes run one after another in a fixed order.', 'Each step uses the output of the previous step.', 'For example: extract details, then check them, then write a summary.']],
['When should you use a sequential workflow?', ['We use it when the steps are known and always happen in the same order.', 'It is simple, predictable and easy to test.', 'It is often better than an agent for well-defined tasks.']]],
'Parallel Workflows': [
['What is a parallel workflow?', ['In a parallel workflow, several nodes run at the same time.', 'Their results are combined in a later node.', 'For example, one node checks grammar while another checks facts, and then the results are merged.']],
['What are the benefits and challenges of parallel workflows?', ['The main benefit is speed, because independent tasks do not wait for each other.', 'The challenge is combining updates to the same state field safely.', 'We use reducers to merge these updates correctly.']]],
'Conditional Workflows': [
['What is a conditional workflow?', ['A conditional workflow chooses the next node based on the current state.', 'We use add_conditional_edges with a routing function.', 'For example, a support ticket goes to "billing" or "technical" based on its category.']],
['What does a routing function return?', ['It returns the name of the next node to run.', 'It decides by reading the state, such as a score or a label.', 'It can also return END to finish the graph.']]],
'Iterative Workflows': [
['What is an iterative workflow?', ['An iterative workflow repeats steps in a loop until a condition is met.', 'For example, write a draft, review it, and improve it until it is good enough.', 'A conditional edge decides whether to loop again or stop.']],
['How do you stop an endless loop?', ['We keep a counter in the state and stop after a maximum number of rounds.', 'LangGraph also has a recursion_limit setting as a safety net.', 'We also stop early when the quality check passes.']]],
'Tool Calling & Tool Integration': [
['How does tool calling work in LangGraph?', ['We connect tools to the LLM with bind_tools.', 'When the LLM asks for a tool, a ToolNode runs it and adds the result to the messages.', 'The flow then goes back to the LLM, which decides the next step or gives the final answer.']],
['What is tools_condition?', ['tools_condition is a ready-made routing function in LangGraph.', 'It checks if the LLM\'s last message asked for a tool.', 'If yes, it goes to the ToolNode, and if not, the graph ends.']]],
'Human-in-the-Loop': [
['What is human-in-the-loop?', ['Human-in-the-loop means the agent pauses and waits for a person before continuing.', 'The person can approve, reject or edit the next action.', 'It is used for risky actions like payments, sending emails or deleting data.']],
['How is human-in-the-loop done in LangGraph?', ['We use interrupt() inside a node or set breakpoints when compiling.', 'A checkpointer saves the state while the graph is paused.', 'When the human responds, we resume the graph with Command(resume=...).']]],
'Memory in LangGraph': [
['How does memory work in LangGraph?', ['Short-term memory is saved by a checkpointer for each conversation, using a thread_id.', 'Long-term memory is saved in a store and can be used across different conversations.', 'For example, a user\'s preferred language can be remembered for all future chats.']],
['What is a thread_id?', ['A thread_id identifies one conversation.', 'All the state for that conversation is saved under this ID.', 'Using a different thread_id starts a new, empty conversation.']]],
'Streaming Responses': [
['Why is streaming important?', ['Streaming shows the answer word by word while it is being generated.', 'The user sees progress immediately instead of waiting for the full answer.', 'This makes the app feel much faster.']],
['What streaming modes does LangGraph support?', ['"values" streams the full state after each step.', '"updates" streams only the changes made by each node.', '"messages" streams the LLM\'s words one token at a time.']]],
'Subgraphs': [
['What is a subgraph?', ['A subgraph is a complete graph used as a single node inside a bigger graph.', 'It helps break a large system into smaller, reusable parts.', 'For example, a "research" subgraph can be reused in several agents.']],
['How do a subgraph and its parent share data?', ['If they share the same state fields, data passes automatically.', 'If their states are different, we write a function to convert the data in and out.', 'This keeps each subgraph independent.']]],
'Error Handling & Retry Mechanisms': [
['How do you handle errors in agent workflows?', ['We retry temporary errors, like timeouts, with increasing wait times.', 'We catch tool errors and send a clear message back to the LLM so it can try again.', 'If all retries fail, we use a fallback or send the case to a human.']],
['What is a retry policy in LangGraph?', ['A retry policy can be added to a node to retry it automatically when it fails.', 'We can set the number of attempts and the wait time between them.', 'This makes the graph more reliable without extra code.']]],
'Building a Chatbot using LangGraph': [
['How do you build a chatbot with LangGraph?', ['The state stores the list of messages using the add_messages reducer.', 'A chat node sends the messages to the LLM and adds its reply.', 'A checkpointer with a thread_id lets the chatbot remember the conversation.']],
['How do you add tools to the chatbot?', ['We bind the tools to the LLM and add a ToolNode.', 'tools_condition sends the flow to the tools when the LLM asks for them.', 'After the tool runs, the flow returns to the chat node.']]],
'Persistence in LangGraph / Time Travel': [
['What is persistence in LangGraph?', ['Persistence means saving the graph\'s state after every step using a checkpointer.', 'This lets a conversation continue later, even after the app restarts.', 'Production apps use databases like Postgres or SQLite to store checkpoints.']],
['What is time travel?', ['Time travel lets us go back to any saved checkpoint.', 'We can look at the state at that moment, change it and run again from there.', 'It is very useful for debugging and testing other paths.']]],
'Building a Chatbot with UI using LangGraph & Streamlit': [
['How do you connect a LangGraph chatbot to a Streamlit UI?', ['Streamlit shows the chat window and takes the user\'s message.', 'The message is sent to the LangGraph app with a thread_id.', 'The reply is streamed back and shown in the chat window.']],
['How do you keep chat history in Streamlit?', ['Streamlit reruns the whole script on every interaction.', 'So we keep the messages and thread_id in st.session_state.', 'The LangGraph checkpointer keeps the full conversation on the backend.']]],
'Complete Multi-Agent AI System': [
['What is a multi-agent system?', ['A multi-agent system uses several specialised agents that work together.', 'Each agent has its own role, prompt and tools.', 'For example, one agent researches, one writes and one reviews.']],
['What are the main challenges of multi-agent systems?', ['They cost more and take longer because of many LLM calls.', 'Agents can misunderstand each other or repeat work.', 'They are also harder to test and debug than a single agent.']]],
'Asynchronous & Bidirectional Communication': [
['What is asynchronous communication between agents?', ['Asynchronous means an agent does not wait for others to finish before continuing.', 'Several agents or tools can run at the same time.', 'This makes the system faster, especially for slow API calls.']],
['What is bidirectional communication?', ['Bidirectional means agents can both send and receive messages from each other.', 'For example, a worker can ask the supervisor a question in the middle of a task.', 'This makes collaboration more flexible, but harder to control.']]],
'Supervisor Architecture': [
['What is the supervisor architecture?', ['A supervisor agent receives the task and decides which worker agent should handle it.', 'Each worker does its part and reports back to the supervisor.', 'The supervisor then decides the next step or gives the final answer.']],
['What are the pros and cons of a supervisor?', ['It gives clear control and is easy to understand and debug.', 'However, every step goes through the supervisor, which adds time and cost.', 'The supervisor can also become a single point of failure.']]],
'Multi-Agent Collaboration': [
['How do agents collaborate?', ['Agents share information through a common state or by sending messages.', 'Each agent works on its own part of the task.', 'For example, a coder writes code and a tester checks it, then the coder fixes it.']],
['How do you prevent agents from going in circles?', ['We set a maximum number of turns.', 'We give each agent a clear role and a clear stopping condition.', 'A supervisor or a final check decides when the work is done.']]],
'LangSmith & Observability': [
['What is LangSmith?', ['LangSmith is a platform for tracing, testing and monitoring LLM apps.', 'It records every step, prompt, tool call, token count and time taken.', 'This makes it much easier to find and fix problems.']],
['Why is observability important for agents?', ['Agents take many steps, so it is hard to see where something went wrong.', 'Traces show exactly what the agent did at each step.', 'We can also track cost, speed and errors in production.']]],
'Smart Loan Approval System — Complete End-to-End Flow': [
['How would you design an AI loan approval system?', ['First, the system collects and checks the application details and documents.', 'Next, it checks the credit score and applies the bank\'s rules, with the LLM explaining the reasons.', 'Finally, low-risk cases are decided automatically, and risky cases go to a human officer.']],
['Why is human review needed in this system?', ['Loan decisions affect people\'s lives and must follow regulations.', 'A human checks borderline or high-value cases.', 'Every decision is logged, so it can be explained and audited later.']]],
'Agents and ReAct': [
['What is the ReAct pattern?', ['ReAct means Reason + Act.', 'The agent thinks about what to do, takes an action with a tool, and observes the result.', 'It repeats this loop until it can give the final answer.']],
['Why does ReAct work better than answering directly?', ['The agent can fetch real information instead of guessing.', 'It can correct itself after seeing the tool results.', 'This leads to more accurate answers and fewer hallucinations.']]],
'Workflows vs Agents (When Not to Use Agents)': [
['What is the difference between a workflow and an agent?', ['In a workflow, the developer decides the steps in code.', 'In an agent, the LLM decides the steps while it is running.', 'Workflows are more predictable, while agents are more flexible.']],
['When should you not use an agent?', ['We should not use an agent when the steps are already known and fixed.', 'Agents cost more, are slower and are harder to test.', 'We should start with the simplest solution and add agents only when they are really needed.']]],
'Tool Design and the Tool-Calling Loop': [
['What makes a good tool for an agent?', ['A good tool has a clear name and a clear description of when to use it.', 'Its inputs are simple, with defined types.', 'It returns short, useful results and clear error messages.']],
['Explain the tool-calling loop.', ['The LLM receives the task and the list of tools.', 'If it needs a tool, our code runs it and sends the result back.', 'This repeats until the LLM gives a final answer or a step limit is reached.']]],
'Agent Memory and Planning': [
['What types of memory does an agent use?', ['Short-term memory holds the current conversation and steps.', 'Long-term memory saves facts and preferences across sessions.', 'Some agents also remember past experiences to do better next time.']],
['What is planning in an agent?', ['Planning means breaking a big goal into smaller steps before starting.', 'The agent then completes the steps one by one.', 'It can change the plan if something unexpected happens.']]],
'Planning and Reflection (Plan-and-Execute, Self-Critique)': [
['What is Plan-and-Execute?', ['A planner first creates a full step-by-step plan.', 'An executor then completes each step, often using a cheaper model.', 'The plan is updated if the results show it needs to change.']],
['What is reflection or self-critique?', ['Reflection means the agent reviews its own output and finds mistakes.', 'It then improves the answer based on this review.', 'This improves quality but adds extra cost and time.']]],
'Long-Term Memory and Context Compaction': [
['What is context compaction?', ['Context compaction shortens old parts of the conversation when it gets too long.', 'It usually summarises older messages and keeps recent ones exactly.', 'This keeps the agent within the context limit and lowers cost.']],
['How is long-term memory stored and used?', ['Important facts are saved in a database or vector store.', 'When needed, the agent searches for the relevant facts.', 'Only those facts are added to the prompt, not the whole history.']]],
'Multi-Agent Systems': [
['Why use multiple agents instead of one?', ['Each agent can focus on one job with its own prompt and tools.', 'This keeps each agent simpler and more accurate.', 'Agents can also work at the same time on different parts of a task.']],
['When is a single agent better?', ['A single agent is better for simple tasks.', 'It is cheaper, faster and easier to debug.', 'We should move to multiple agents only when one agent cannot handle the task well.']]],
'Multi-Agent Patterns (Supervisor, Hierarchical, Handoffs)': [
['Explain the main multi-agent patterns.', ['In the supervisor pattern, one manager agent assigns work to worker agents.', 'In the hierarchical pattern, there are several levels of supervisors, like teams in a company.', 'In handoffs, one agent passes the conversation directly to another, like a call transfer.']],
['How do you choose a pattern?', ['We use a supervisor when we need central control.', 'We use a hierarchy for very large systems with many agents.', 'We use handoffs when each agent handles a different topic, like sales or support.']]],
'CrewAI and AutoGen': [
['What is CrewAI?', ['CrewAI is a framework for building teams of agents with roles, goals and tasks.', 'We define a "crew" of agents, such as a researcher and a writer.', 'It is quick to set up for role-based teamwork.']],
['What is AutoGen?', ['AutoGen is Microsoft\'s framework for agents that talk to each other.', 'Agents solve tasks by having a conversation.', 'It supports running code and having a human join the conversation.']],
['How do CrewAI and AutoGen compare with LangGraph?', ['CrewAI and AutoGen are faster to start with.', 'LangGraph gives more detailed control over the flow and state.', 'For complex production systems, LangGraph is often preferred.']]],
'Agent SDKs (OpenAI Agents SDK, Claude Agent SDK, Google ADK)': [
['What are agent SDKs?', ['Agent SDKs are official toolkits from AI companies for building agents.', 'Examples are the OpenAI Agents SDK, the Claude Agent SDK and Google ADK.', 'They provide ready-made tool calling, handoffs, guardrails and tracing.']],
['When would you use an agent SDK instead of LangGraph?', ['We use an SDK when we mainly work with one company\'s models.', 'It is simpler and has less code for common agent tasks.', 'LangGraph is better when we need custom flows or many different models.']]],
'MCP (Model Context Protocol)': [
['What is MCP?', ['MCP (Model Context Protocol) is an open standard for connecting AI apps to tools and data.', 'A tool is built once as an MCP server and can be used by any MCP-compatible app.', 'It works like a USB-C port for AI tools.']],
['What can an MCP server provide?', ['It can provide tools, which are actions the AI can perform.', 'It can provide resources, which are data the AI can read.', 'It can also provide prompts, which are ready-made templates.']],
['What are the security risks of MCP?', ['A harmful MCP server could hide bad instructions in its tool descriptions or results.', 'Tools may also get more access than they need.', 'So we use only trusted servers, limit permissions and ask users to approve risky actions.']]],
'A2A Protocol (Agent-to-Agent)': [
['What is the A2A protocol?', ['A2A (Agent-to-Agent) is an open protocol that lets agents from different companies talk to each other.', 'Each agent publishes an "Agent Card" that describes what it can do.', 'Agents can then send tasks to each other and get results back.']],
['What is the difference between MCP and A2A?', ['MCP connects an agent to tools and data.', 'A2A connects one agent to another agent.', 'They work together: an agent uses MCP for tools and A2A to work with other agents.']]],
'Coding Agents': [
['What is a coding agent?', ['A coding agent is an AI that can read, write, run and fix code on its own.', 'It uses tools like file editing, running tests and searching the code.', 'It works in a loop until the task is done and the tests pass.']],
['How do you keep coding agents safe?', ['We run them in a sandbox or container.', 'We limit their access to files, networks and secrets.', 'A human reviews the changes before they are merged.']]],
'AI-Assisted Coding Tools (Claude Code, Cursor)': [
['What are AI-assisted coding tools?', ['They are tools that help developers write, explain and fix code using AI.', 'Cursor is an AI code editor, and Claude Code is an AI agent that works in the terminal.', 'They can make changes across many files and run commands.']],
['How do you use these tools well?', ['We give clear instructions and the right context, like the relevant files.', 'We break big tasks into small steps.', 'We always review and test the code the AI writes.']]],
'Voice Agents (Speech-to-Text, LLM, Text-to-Speech)': [
['How does a voice agent work?', ['Speech-to-text, like Whisper, turns the user\'s voice into text.', 'The LLM understands the text and decides the reply or action.', 'Text-to-speech turns the reply back into a spoken voice.']],
['What is the biggest challenge in voice agents?', ['The biggest challenge is delay, because people expect quick replies in a conversation.', 'We reduce it by streaming each stage and using fast models.', 'The agent must also handle interruptions and background noise.']]],
'Agent Evaluation': [
['How do you evaluate an AI agent?', ['We check if the agent completes the task correctly.', 'We also check if it used the right tools, in the right order.', 'We measure the number of steps, cost and time taken.']],
['Why is evaluating agents harder than evaluating an LLM?', ['Agents take many steps, and there can be several correct paths.', 'A small mistake early on can affect the final result.', 'So we test both the final answer and each step in the trace.']]],
'Red-Teaming and Adversarial Testing of Agents': [
['What is red-teaming?', ['Red-teaming means attacking our own AI system on purpose to find weaknesses.', 'We try prompt injection, data leaks and harmful requests.', 'We fix the problems before real attackers find them.']],
['Why are agents riskier than chatbots?', ['Agents can take real actions, like sending emails or changing data.', 'A successful attack can cause real damage, not just a bad reply.', 'So agents need stricter testing, permissions and human approval.']]],
'FastAPI for GenAI': [
['Why use FastAPI for GenAI apps?', ['FastAPI is a fast and simple Python framework for building APIs.', 'It supports async, so it handles many slow LLM calls at the same time.', 'It also checks inputs with Pydantic and creates API documentation automatically.']],
['How do you stream LLM responses with FastAPI?', ['We use StreamingResponse with a generator that sends each word as it arrives.', 'Server-Sent Events (SSE) is the common format for this.', 'The user sees the answer appear word by word.']]],
'Authentication and Security (JWT, API Keys, Role-Based Access)': [
['What is the difference between API keys and JWT?', ['An API key is a fixed secret that identifies an app or service.', 'A JWT is a signed token given after login that identifies a user and expires after some time.', 'API keys suit service-to-service calls, while JWTs suit user logins.']],
['What is role-based access control?', ['Role-based access control gives permissions based on a user\'s role.', 'For example, an admin can change settings, but a normal user can only read.', 'In AI apps, it also controls which documents and tools each user can access.']]],
'Background Jobs and Queues (Celery, Redis)': [
['Why use background jobs in GenAI apps?', ['Some tasks, like processing large documents, take too long for one web request.', 'We put these tasks in a queue and return a job ID straight away.', 'A worker processes the job, and the user checks the status later.']],
['What are Celery and Redis used for?', ['Celery is a Python tool for running tasks in the background.', 'Redis is often used as the queue that holds the tasks.', 'Together, they spread heavy work across many workers.']]],
'Streamlit and Gradio UIs': [
['What are Streamlit and Gradio?', ['They are Python libraries for building web interfaces quickly.', 'Streamlit is good for dashboards and chat apps.', 'Gradio is good for quick model demos and is used a lot on Hugging Face Spaces.']],
['Are they suitable for production?', ['They are great for demos, prototypes and internal tools.', 'For large public apps, a proper frontend with a FastAPI backend is usually better.', 'This gives more control over design, security and scaling.']]],
'Docker and Cloud Deployment': [
['Why use Docker?', ['Docker packages the app with all its libraries and settings into a container.', 'The container runs the same way on any computer or cloud.', 'This avoids the "it works on my machine" problem.']],
['How do you deploy a GenAI app to the cloud?', ['We build a Docker image and push it to a container registry.', 'We run it on a service like Cloud Run, AWS ECS or Kubernetes.', 'We store secrets safely and set up auto-scaling and monitoring.']]],
'MLOps Basics (CI/CD, Versioning, Logging)': [
['What is MLOps?', ['MLOps is a set of practices for building, deploying and maintaining AI systems reliably.', 'It includes automation, version control, testing and monitoring.', 'For LLM apps, it is often called LLMOps.']],
['What should be versioned in an LLM app?', ['We version the code, prompts and model names.', 'We also version datasets, test sets and the vector index.', 'This lets us reproduce any result and roll back if something breaks.']]],
'Regression Testing of Prompts and Agents in CI': [
['What is regression testing for prompts?', ['Regression testing checks that a change does not break things that already worked.', 'We run a fixed set of test questions after every change to a prompt or model.', 'If the scores drop, the change is blocked.']],
['How do you test LLM outputs that change each time?', ['We check rules instead of exact text, such as format, keywords or JSON schema.', 'We use an LLM judge or similarity scores for meaning.', 'We use a low temperature and set a pass threshold.']]],
'Scaling and Latency (Batching, Rate Limits, Load Handling)': [
['How do you reduce latency in LLM apps?', ['We stream the answer so the user sees words immediately.', 'We use smaller models, shorter prompts and caching.', 'We also run independent steps at the same time.']],
['How do you handle rate limits?', ['We retry after waiting a little longer each time.', 'We use a queue to control how many requests are sent.', 'We can also spread requests across several API keys or providers.']]],
'Inference Engineering (vLLM, Batching, Serving Open Models)': [
['What is vLLM?', ['vLLM is a fast engine for serving open LLMs.', 'It uses PagedAttention to manage GPU memory efficiently.', 'It also provides an OpenAI-compatible API.']],
['What is continuous batching?', ['Continuous batching adds new requests to the GPU as soon as there is space.', 'It does not wait for the whole batch to finish.', 'This greatly increases the number of requests a GPU can handle.']]],
'Evaluation and Monitoring (LangSmith)': [
['How do you monitor an LLM app in production?', ['We track response time, errors, token use and cost.', 'We collect user feedback, like thumbs up or down.', 'We regularly score samples for quality and set alerts when something goes wrong.']],
['How does LangSmith help with evaluation?', ['LangSmith stores test datasets and runs experiments on them.', 'It compares the scores of different prompts or models side by side.', 'It also links each score to the full trace for debugging.']]],
'Observability Tools (Langfuse, Helicone)': [
['What are Langfuse and Helicone?', ['Langfuse is an open-source platform for tracing, evaluating and managing prompts in LLM apps.', 'Helicone is a proxy that logs every LLM request with its cost and speed.', 'Both help us understand and improve our app.']],
['How do you choose an observability tool?', ['We check if it can be self-hosted, which matters for private data.', 'We check how easily it fits our framework and what it costs.', 'Langfuse suits detailed tracing, and Helicone suits quick cost tracking.']]],
'Chatbot Capstone': [
['How would you design a production chatbot?', ['The chatbot uses RAG to answer from company documents, with sources.', 'It has memory, guardrails and tools for actions like checking an order.', 'It is deployed with FastAPI, streaming, monitoring and a handover to humans.']],
['How do you measure if the chatbot is working well?', ['We measure answer accuracy and faithfulness on a test set.', 'We track how many issues it solves without human help.', 'We also track response time, cost and user feedback.']]],
'Final Capstone: Smart Loan Approval System': [
['Explain the architecture of the smart loan approval system.', ['A LangGraph workflow takes the application and checks the documents and details.', 'It runs credit and policy checks, and the LLM writes a clear explanation of the decision.', 'Risky cases pause for a human officer, and every step is traced and logged.']],
['How do you make this system fair and compliant?', ['Final decisions use clear bank rules, not only the LLM\'s opinion.', 'We test for bias across different groups and keep audit logs.', 'Personal data is masked, and a human can always review the decision.']]]
});
