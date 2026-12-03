# GenAI Syllabus — 137 topics

✅ = built (topics 1–44). Numbering continues from 45. Module 0 "Foundations" was intentionally skipped. LangGraph lives in the separate Agentic AI tab.

## Module 1 — Text Preprocessing (1–11) ✅
1. Text Cleaning
2. Regular Expressions
3. Tokenization
4. Stemming
5. Lemmatization
6. Spell Correction
7. POS Tagging
8. Named Entity Recognition (NER)
9. Dependency Parsing and Chunking
10. Text Similarity (Jaccard, Edit Distance)
11. Sentiment Analysis Mini-Project

## Module 2 — Text to Numbers (12–20) ✅
12. Bag of Words
13. N-grams
14. One-Hot Encoding
15. TF-IDF
16. N-gram Language Model and Perplexity
17. Word2Vec (CBOW, Skip-gram)
18. GloVe and FastText
19. Average Word2Vec
20. Cosine Similarity

## Module 3 — Machine Learning for NLP (21–28) ✅
21. ML Pipeline for Text
22. Naive Bayes
23. Logistic Regression
24. SVM
25. Decision Tree and Random Forest
26. Text Clustering (K-Means)
27. Topic Modeling (LDA)
28. Evaluation Metrics (Accuracy, Precision, Recall, F1, Confusion Matrix)

## Module 4 — Deep Learning for NLP (29–44) ✅
29. Neural Network Basics
30. Loss Functions, Optimizers, Dropout, Regularization
31. Text Classification with ANN
32. Word Embedding Layer
33. CNN for Text
34. RNN
35. LSTM
36. GRU
37. Bidirectional RNN and LSTM
38. Seq2Seq (Encoder-Decoder)
39. Attention Mechanism
40. Transfer Learning (ELMo, ULMFiT)
41. Machine Translation
42. Text Summarization
43. Question Answering
44. Text Generation

## Module 5 — Transformers and LLMs (45–61)
45. Self-Attention and Multi-Head Attention
46. Positional Encoding
47. Transformer Architecture
48. BERT vs GPT (Encoder vs Decoder)
49. GPT Architecture in Detail
50. Subword Tokenizers (BPE, WordPiece)
51. Tokenization in Practice (tiktoken, Token Counting and Cost)
52. How LLMs Are Trained (Pre-training, Fine-tuning, RLHF)
53. Mixture of Experts (MoE)
54. LLM Parameters (Temperature, Top-k, Top-p, Context Window)
55. Sampling Extras (Max Tokens, Stop Sequences, Repetition Penalties)
56. Hugging Face Hub (Model Cards, Licences, Downloading Models)
57. Hugging Face Pipelines
58. LLM Evaluation (BLEU, ROUGE, Perplexity)
59. Open-Source and Local LLMs (Llama, Ollama)
60. Quantization
61. Reasoning Models and Test-Time Compute

## Module 6 — Working with LLMs (62–76)
62. LLM Landscape and Choosing a Model (Closed vs Open, Cost, Latency, Privacy)
63. Using LLM APIs (OpenAI, Gemini, Claude)
64. OpenAI-Compatible APIs and OpenRouter
65. Prompt Engineering (Zero-shot, Few-shot, Chain-of-Thought)
66. ReAct Prompting and Prompt Chaining
67. Context Engineering and Long-Context Handling
68. Structured Output (JSON, Pydantic)
69. Function / Tool Calling
70. Hallucination and Guardrails
71. Prompt Injection and LLM Security
72. PII Masking and Data Privacy in Prompts
73. Responsible AI (Bias, Safety, Privacy, Ethics)
74. LLM-as-a-Judge Evaluation
75. Caching and Cost Optimization
76. Multimodal Models (Vision, Speech with Whisper)

## Module 7 — Generative Models Beyond Text (77–79)
77. Autoencoders and VAE
78. GAN
79. Diffusion Models and Stable Diffusion

## Module 8 — RAG (80–94)
80. Embeddings and Vector Databases (FAISS, Chroma)
81. Production Vector DBs (Pinecone, Qdrant, pgvector)
82. Document Loading and Chunking
83. Advanced Chunking (Parent-Child, Contextual Chunks, Metadata Filters)
84. Document AI and OCR (PDFs, Scanned Files, Tables)
85. Semantic Search
86. Retrieval and Similarity Search
87. RAG Pipeline
88. Advanced RAG (Re-ranking, Hybrid Search, Query Rewriting)
89. Conversational RAG (Chat History + Retrieval)
90. Agentic and Corrective RAG
91. GraphRAG and Knowledge Graphs
92. Text-to-SQL and Chat with Databases
93. Retrieval Metrics (Hit Rate, Recall@k, MRR) and DeepEval
94. RAG Evaluation (Ragas)

## Module 9 — LLM Frameworks: LangChain and LlamaIndex (95–101)
95. Models, Prompts and Output Parsers
96. Chains (LCEL)
97. Memory
98. Retrievers
99. Tools
100. LlamaIndex Basics
101. LangChain vs LlamaIndex vs Haystack

## Module 10 — Fine-Tuning (102–106)
102. Fine-Tuning vs RAG vs Prompting
103. Instruction Tuning
104. PEFT Overview
105. LoRA and QLoRA
106. RLHF and DPO

## Module 11 — Agentic AI (107–123) — LangGraph already exists in the Agentic AI tab; do not duplicate it
107. Agents and ReAct
108. Workflows vs Agents (When Not to Use Agents)
109. Tool Design and the Tool-Calling Loop
110. Agent Memory and Planning
111. Planning and Reflection (Plan-and-Execute, Self-Critique)
112. Long-Term Memory and Context Compaction
113. Multi-Agent Systems
114. Multi-Agent Patterns (Supervisor, Hierarchical, Handoffs)
115. CrewAI and AutoGen
116. Agent SDKs (OpenAI Agents SDK, Claude Agent SDK, Google ADK)
117. MCP (Model Context Protocol)
118. A2A Protocol (Agent-to-Agent)
119. Coding Agents
120. AI-Assisted Coding Tools (Claude Code, Cursor)
121. Voice Agents (Speech-to-Text, LLM, Text-to-Speech)
122. Agent Evaluation
123. Red-Teaming and Adversarial Testing of Agents

## Module 12 — Deployment (124–137)
124. FastAPI for GenAI
125. Authentication and Security (JWT, API Keys, Role-Based Access)
126. Streaming Responses
127. Background Jobs and Queues (Celery, Redis)
128. Streamlit and Gradio UIs
129. Docker and Cloud Deployment
130. MLOps Basics (CI/CD, Versioning, Logging)
131. Regression Testing of Prompts and Agents in CI
132. Scaling and Latency (Batching, Rate Limits, Load Handling)
133. Inference Engineering (vLLM, Batching, Serving Open Models)
134. Evaluation and Monitoring (LangSmith)
135. Observability Tools (Langfuse, Helicone)
136. Chatbot Capstone
137. Final Capstone: Smart Loan Approval System
