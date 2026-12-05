/* bigpic.js — "Big picture" card shown on the first topic of every module: what this area is, why it is needed,
   and how it connects to Generative AI / Agentic AI. */
(function () {
  const G = {
    1: { title: "Why NLP, and how it leads to GenAI", pts: [
      "<b>NLP (Natural Language Processing)</b> is the part of AI that helps computers read, understand and write human language — emails, chats, documents, reviews.",
      "<b>Why NLP is needed:</b> computers only understand numbers, but most of the information people create is text — emails, chats, complaints, reviews, contracts, loan forms. NLP turns this messy human language into a form a computer can work with.",
      "<b>What it makes possible:</b> a bank gets thousands of messages a day, far too many for people to read one by one. NLP lets a computer sort them automatically (complaint or query), find key details (names, amounts, account numbers), detect the customer's mood, search documents by meaning, translate languages and answer common questions 24×7 through a chatbot.",
      "<b>How it connects to GenAI:</b> ChatGPT, Claude and Gemini are NLP systems at a huge scale. Every step they take starts with the same basics you learn here: clean the text, split it into tokens, turn it into numbers.",
      "<b>Why start with text preprocessing:</b> real text is messy (typos, emojis, CAPS, extra spaces). Cleaning it first makes every later step — search, classification, chatbots, RAG — more accurate.",
      "<b>Your path in this course:</b> clean text → turn text into numbers → classic ML → deep learning → Transformers and LLMs → using LLMs → RAG → frameworks → fine-tuning." ] },
    12: { title: "Why turn text into numbers", pts: [
      "Machine-learning models can only do maths, so every word must become a number or a list of numbers (a <b>vector</b>).",
      "Simple methods (Bag of Words, TF-IDF) count words; smarter methods (Word2Vec, GloVe) give similar words similar vectors.",
      "<b>Link to GenAI:</b> LLMs use the same idea — every token becomes an <b>embedding</b> vector. RAG search also compares embeddings to find the right document.",
      "Once you understand vectors and cosine similarity, embeddings, vector databases and semantic search become easy." ] },
    21: { title: "Why classic machine learning still matters", pts: [
      "Before LLMs, text tasks like spam detection or sentiment were solved by training models (Naive Bayes, Logistic Regression, SVM) on labelled examples.",
      "These models are <b>fast, cheap and explainable</b> — banks still use them for many high-volume tasks.",
      "<b>Link to GenAI:</b> you learn the full ML pipeline (data → features → train → evaluate) and metrics like precision, recall and F1, which are also used to judge LLM and RAG systems.",
      "Knowing when a small model is enough saves the cost of calling a large LLM." ] },
    29: { title: "Why deep learning for language", pts: [
      "Classic ML needs hand-made features; <b>neural networks learn the features themselves</b> from data.",
      "RNNs and LSTMs read text in order, so they understand word order and context better than word counts.",
      "Seq2Seq and <b>attention</b> made translation and summarisation possible — attention is the key idea behind Transformers.",
      "<b>Link to GenAI:</b> LLMs are very large neural networks. Loss, optimizers, embeddings layers and attention all reappear inside them." ] },
    45: { title: "Why Transformers changed everything", pts: [
      "The <b>Transformer</b> (2017) uses self-attention to look at all words at once, so it is faster to train and understands long context better than RNNs.",
      "Training huge Transformers on internet-scale text produced <b>LLMs</b> such as GPT, Claude, Gemini and Llama.",
      "Here you learn what happens inside an LLM: tokens, attention, training stages, sampling settings and evaluation.",
      "<b>Why it matters:</b> understanding the engine helps you choose models, control cost and fix bad outputs." ] },
    62: { title: "From understanding LLMs to using them", pts: [
      "Most companies do not train LLMs — they <b>use</b> them through APIs and open models.",
      "This module is the practical toolkit: choosing a model, calling APIs, prompting, structured output and tool calling.",
      "It also covers what keeps real apps safe: hallucination checks, prompt-injection defence, PII masking and responsible AI.",
      "<b>Link to the next modules:</b> these skills are the base for RAG, frameworks and agents." ] },
    77: { title: "Generative AI beyond text", pts: [
      "GenAI is not only chatbots — models also <b>create images, audio and synthetic data</b>.",
      "Autoencoders, GANs and diffusion models are the three main families for generating new data.",
      "<b>Why it matters:</b> diffusion powers image tools like Stable Diffusion, and GANs/VAEs help create synthetic data for testing fraud models without exposing real customers." ] },
    80: { title: "Why RAG is needed", pts: [
      "LLMs do not know your company's private or latest documents, and they may <b>make up answers</b> (hallucinate).",
      "<b>RAG (Retrieval-Augmented Generation)</b> first searches your documents, then gives the relevant parts to the LLM so it answers from real facts with citations.",
      "It is the most common way companies use GenAI on their own data — policy chatbots, document Q&A, support assistants.",
      "This module covers the full pipeline: chunking, embeddings, vector databases, retrieval, advanced RAG and evaluation." ] },
    95: { title: "Why use frameworks", pts: [
      "Calling an LLM is easy, but real apps need prompts, memory, retrieval, tools and parsing — a lot of repeated code.",
      "<b>LangChain</b> and <b>LlamaIndex</b> give ready building blocks for these, so you build faster and can swap models easily.",
      "<b>Link to Agentic AI:</b> LangGraph (from the LangChain team) builds on these ideas to create agents — the focus of the Agentic AI course." ] },
    102: { title: "When prompting and RAG are not enough", pts: [
      "Prompting changes instructions; RAG adds knowledge; <b>fine-tuning changes the model itself</b> by training it on your examples.",
      "Use it for consistent behaviour, a fixed format or domain style — not for facts that change often.",
      "PEFT methods like <b>LoRA/QLoRA</b> make fine-tuning affordable on one GPU, and RLHF/DPO align models with human preferences.",
      "This completes the GenAI course: you can now build, ground, adapt and evaluate LLM applications." ] }
  };
  const A = {
    1: { title: "From Generative AI to Agentic AI", pts: [
      "<b>Generative AI</b> answers or creates content when you ask. <b>Agentic AI</b> goes further: it works towards a goal, plans steps, uses tools and checks results.",
      "<b>Why we need agents:</b> real business tasks (approving a loan, handling a fraud alert) need many steps, data from several systems and decisions along the way.",
      "<b>LangGraph</b> lets you build agents as a clear graph of steps with shared state, loops, memory and human approval.",
      "Everything from the GenAI course is used here: prompts, tool calling, RAG and evaluation become the agent's skills." ] },
    5: { title: "Why LangGraph's building blocks matter", pts: [
      "Agents need a reliable structure: <b>state</b> (shared data), <b>nodes</b> (steps) and <b>edges</b> (what runs next).",
      "These three ideas let you build anything from a simple chain to a multi-agent system — and see exactly what happened at each step." ] },
    9: { title: "Common workflow shapes", pts: [
      "Most AI workflows follow a few patterns: sequential steps, parallel steps, routing (if/else) and loops.",
      "Knowing these patterns lets you design a process first, and only use full agents where they are really needed." ] },
    13: { title: "From workflows to intelligent agents", pts: [
      "Here the LLM starts making decisions: calling tools, remembering, retrying and pausing for a human.",
      "These features turn a fixed workflow into an agent that can handle real, messy cases safely." ] },
    19: { title: "Chatbots built on LangGraph", pts: [
      "A chatbot is the most common agent product: it must remember the conversation, use tools and stream answers.",
      "You combine memory, tools and streaming into a working assistant." ] },
    22: { title: "Putting it all together", pts: [
      "This module combines everything into one complete multi-agent system — the Smart Loan Approval example end to end." ] },
    23: { title: "Advanced agent features", pts: [
      "Production agents need more: async calls, subgraphs, time travel, long-term memory, retries and observability.",
      "These features make agents fast, debuggable and reliable at scale." ] },
    28: { title: "Agentic AI in the wider world", pts: [
      "Beyond LangGraph there is a whole ecosystem: agent patterns, multi-agent designs, CrewAI/AutoGen, vendor SDKs, MCP and A2A protocols.",
      "You also learn how to evaluate and red-team agents — essential before giving them real tools and data." ] },
    45: { title: "From prototype to production", pts: [
      "A notebook demo is not a product. Real users need an <b>API</b>, security, streaming, background jobs, a UI and reliable deployment.",
      "This module covers how GenAI and agent apps are shipped and kept healthy: FastAPI, auth, Docker, CI/CD, scaling, monitoring.",
      "It ends with two capstones that combine everything you have learned." ] }
  };
  const apply = (tr, map) => { const T = window.TRACKS && window.TRACKS[tr]; if (!T) return; Object.entries(map).forEach(([n, v]) => { const t = T.topics[+n - 1]; if (t) t.bigpic = v; }); };
  apply("genai", G); apply("agentic", A);
})();
