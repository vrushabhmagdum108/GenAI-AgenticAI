/* Real interview questions with interview-ready answers. GenAI topics 80–106 (RAG, frameworks, fine-tuning). */
window.IVQ = Object.assign(window.IVQ || {}, {
'Embeddings and Vector Databases (FAISS, Chroma)': [
['What are embeddings?', 'Dense numeric vectors that represent the meaning of text; similar meanings are close together in vector space.'],
['What is a vector database and why is it needed?', 'A store optimised to save embeddings with metadata and quickly find the nearest vectors to a query (similarity search), which normal databases cannot do efficiently.'],
['What is Approximate Nearest Neighbour (ANN) search?', 'Algorithms (HNSW, IVF, PQ) that find nearly-closest vectors much faster than checking every vector, trading a little accuracy for big speed.'],
['FAISS vs Chroma?', 'FAISS is a fast similarity-search library (in-memory index, no server or metadata DB by default); Chroma is a lightweight vector database with persistence, metadata filtering and a simple API.'],
['How do you choose an embedding model?', 'Check retrieval quality on your own data (and MTEB benchmarks), language support, vector dimension, max input length, cost and whether it can run locally.'],
['What happens if you change the embedding model?', 'All documents must be re-embedded; vectors from different models are not comparable.']],
'Production Vector DBs (Pinecone, Qdrant, pgvector)': [
['How do you choose a production vector database?', 'Scale (number of vectors), latency, metadata filtering, hybrid search support, managed vs self-hosted, cost, security and existing stack (e.g. Postgres → pgvector).'],
['What is HNSW?', 'Hierarchical Navigable Small World: a multi-layer graph index that gives fast, accurate ANN search; the most common index type.'],
['When would you choose pgvector?', 'When data already lives in PostgreSQL and you want vectors, SQL joins, transactions and filters in one database at moderate scale.'],
['What are namespaces / collections used for?', 'Separating data by tenant, product or environment so queries only search the right subset (and for access control).'],
['How do you scale a vector DB to millions of documents?', 'ANN indexes, sharding/replicas, metadata pre-filtering, quantized vectors to save memory, and batched upserts.']],
'Document Loading and Chunking': [
['What is chunking and why does chunk size matter?', 'Splitting documents into smaller passages for embedding and retrieval. Too small loses context; too large adds noise, costs tokens and dilutes the embedding.'],
['What is chunk overlap and why use it?', 'Repeating some text between neighbouring chunks (e.g. 10–20%) so sentences or ideas cut at a boundary are not lost.'],
['Name common chunking strategies.', 'Fixed-size (characters/tokens), recursive character splitting (by paragraphs → sentences), document-structure based (headings, sections), and semantic chunking (split where meaning changes).'],
['How do you pick a chunk size?', 'Start around 300–800 tokens with overlap, then tune using retrieval metrics on real questions for your documents.'],
['Why keep metadata with chunks?', 'Source, page, section and date let you filter, cite sources and show users where an answer came from.']],
'Advanced Chunking (Parent-Child, Contextual Chunks, Metadata Filters)': [
['What is parent-child (small-to-big) retrieval?', 'Search on small precise chunks but send the larger parent section to the LLM, getting precise matching and full context.'],
['What is contextual chunking / contextual chunk headers?', 'Adding a short summary or the document/section title to each chunk before embedding, so a chunk like "it is 9.5%" still knows what "it" refers to.'],
['How do metadata filters improve retrieval?', 'They restrict search to the right subset (product, year, region, access level) before or during similarity search, improving precision and security.'],
['What are the pros and cons of semantic chunking?', 'Pro: chunks follow topic boundaries. Con: slower (needs embeddings while splitting) and chunk sizes vary a lot.']],
'Document AI and OCR (PDFs, Scanned Files, Tables)': [
['How do you extract text from scanned PDFs?', 'Use OCR (Tesseract, cloud OCR, or vision-language models) after checking whether the PDF already has a text layer.'],
['Why are tables hard for RAG?', 'Plain text extraction breaks rows and columns; convert tables to Markdown/HTML or structured records and keep headers with each row.'],
['What tools are used for document parsing?', 'PyMuPDF/pdfplumber for digital PDFs, Unstructured, LlamaParse, Docling, Azure Document Intelligence, and multimodal LLMs for complex layouts.'],
['How do you check OCR quality?', 'Sample pages, compare against ground truth, check confidence scores, and route low-confidence documents to human review.']],
'Semantic Search': [
['What is semantic search?', 'Search by meaning using embeddings, so "cheap home loan" can match "low-interest housing finance" even without shared words.'],
['Semantic vs keyword search?', 'Keyword (BM25) is exact and great for IDs, codes and rare terms; semantic handles synonyms and paraphrases. Hybrid search combines both.'],
['What are bi-encoders and cross-encoders?', 'Bi-encoders embed query and documents separately (fast, used for retrieval); cross-encoders read query and document together (slower, more accurate, used for re-ranking).']],
'Retrieval and Similarity Search': [
['How do you choose top-k?', 'Balance recall and noise: retrieve more candidates (e.g. 20–50), re-rank, then pass the best 3–8 to the LLM; tune with evaluation data.'],
['What is MMR (Maximal Marginal Relevance)?', 'A retrieval method that balances relevance and diversity so the top results are not near-duplicates.'],
['Similarity threshold vs top-k?', 'A threshold returns only chunks above a score (can return nothing — useful to say "I don\'t know"); top-k always returns k chunks even if weak.'],
['Which distance metrics are used?', 'Cosine similarity, dot product and Euclidean (L2); use the one the embedding model was trained for.']],
'RAG Pipeline': [
['What is RAG and why use it?', 'Retrieval-Augmented Generation retrieves relevant documents and gives them to the LLM as context, so answers are grounded in up-to-date private data with fewer hallucinations, without retraining.'],
['Walk through a RAG pipeline end to end.', 'Offline: load → clean → chunk → embed → store in a vector DB. Online: embed the query → retrieve top chunks → (re-rank) → build prompt with context → LLM answers with citations.'],
['What are common reasons a RAG system gives wrong answers?', 'Bad parsing/chunking, the right chunk not retrieved, too much irrelevant context, the LLM ignoring context, or outdated documents.'],
['How do you make the model say "I don\'t know"?', 'Instruct it to answer only from the context, use a similarity threshold, and check faithfulness of the answer to the retrieved text.'],
['How do you keep a RAG knowledge base up to date?', 'Incremental ingestion pipelines that detect new/changed/deleted documents, re-embed them, and version the index.']],
'Advanced RAG (Re-ranking, Hybrid Search, Query Rewriting)': [
['What is hybrid search?', 'Combining keyword search (BM25) and vector search, then merging results (e.g. Reciprocal Rank Fusion) to get both exact matches and semantic matches.'],
['Why do we need re-ranking?', 'Vector search is fast but rough; a cross-encoder re-ranker reads query and chunk together and puts the truly relevant chunks on top.'],
['What is query rewriting?', 'Using an LLM to rephrase, expand or split the user query (e.g. resolve "it", add synonyms) so retrieval finds better chunks.'],
['What is HyDE?', 'Hypothetical Document Embeddings: generate a fake answer to the query, embed it, and search with that, because answers look more like documents than questions do.'],
['What is multi-query retrieval?', 'Generate several versions of the question, retrieve for each, and merge results to improve recall.']],
'Conversational RAG (Chat History + Retrieval)': [
['What is the problem with follow-up questions in RAG?', 'A question like "what about its interest rate?" has no subject, so retrieval fails.'],
['How do you solve it?', 'Rewrite the follow-up into a standalone question using chat history (history-aware retriever), then retrieve with that.'],
['How do you manage chat history length?', 'Keep the last few turns, summarise older turns, and store key facts separately.']],
'Agentic and Corrective RAG': [
['What is agentic RAG?', 'An agent decides whether to retrieve, which source or tool to use, and can retrieve multiple times or refine queries before answering.'],
['What is Corrective RAG (CRAG)?', 'It grades retrieved documents; if they are irrelevant it rewrites the query or falls back to another source like web search before generating.'],
['What is Self-RAG?', 'The model reflects on whether retrieval is needed and critiques its own answer for support by the documents.'],
['When is plain RAG enough?', 'When questions are simple and documents are well indexed; agentic RAG adds latency and cost and is used for complex, multi-step questions.']],
'GraphRAG and Knowledge Graphs': [
['What is a knowledge graph?', 'Data stored as entities (nodes) and relationships (edges), e.g. Customer —has→ Loan —guaranteed_by→ Person.'],
['What is GraphRAG?', 'RAG that builds or uses a knowledge graph (and community summaries) so the model can answer multi-hop and global questions across many documents.'],
['When would you use GraphRAG over vector RAG?', 'For questions about relationships and connections ("which suppliers are linked to this sanctioned company?") or summaries across a whole corpus.'],
['What are its downsides?', 'Building the graph is costly and complex, needs entity extraction quality, and must be kept updated.']],
'Text-to-SQL and Chat with Databases': [
['How does Text-to-SQL work?', 'The LLM gets the question plus the database schema (tables, columns, examples) and generates a SQL query that is executed; results are turned into an answer.'],
['What are the risks of Text-to-SQL?', 'Wrong joins or filters, hallucinated columns, expensive queries, and SQL injection or data changes.'],
['How do you make it safe?', 'Read-only database user, allow-listed tables, query validation, row limits and timeouts, and never letting it run DELETE/UPDATE.'],
['How do you improve accuracy?', 'Give clear schema descriptions, few-shot examples of question→SQL, retrieve only relevant tables, and retry with the error message.']],
'Retrieval Metrics (Hit Rate, Recall@k, MRR) and DeepEval': [
['What is Hit Rate / Recall@k?', 'Hit Rate: fraction of questions where at least one correct chunk is in the top k. Recall@k: fraction of all relevant chunks found in the top k.'],
['What is MRR?', 'Mean Reciprocal Rank: average of 1/rank of the first correct result — rewards putting the right chunk near the top.'],
['What is nDCG?', 'A ranking metric that gives more credit to relevant results at higher positions and supports graded relevance.'],
['How do you build a retrieval test set?', 'Collect real questions, mark the correct chunks/documents (manually or LLM-generated then human-checked), and rerun after every change.']],
'RAG Evaluation (Ragas)': [
['How do you evaluate a RAG system?', 'Separately evaluate retrieval (context precision/recall, hit rate) and generation (faithfulness, answer relevance, correctness), plus latency and cost.'],
['What is faithfulness?', 'Whether every claim in the answer is supported by the retrieved context — the main hallucination check.'],
['What are context precision and context recall?', 'Precision: how much of the retrieved context is relevant. Recall: whether all information needed for the answer was retrieved.'],
['What is Ragas?', 'An open-source framework that computes RAG metrics such as faithfulness, answer relevancy, context precision and recall, mostly using LLM judges.']],
'Models, Prompts and Output Parsers': [
['What are the core building blocks of LangChain?', 'Chat models, prompt templates, output parsers, retrievers, tools, and chains (LCEL) that connect them.'],
['What is a prompt template?', 'A reusable prompt with placeholders filled at runtime, e.g. system instructions + {context} + {question}.'],
['What do output parsers do?', 'Convert raw model text into structured data (string, JSON, Pydantic object) and can give format instructions to the model.']],
'Chains (LCEL)': [
['What is LCEL?', 'LangChain Expression Language: composing components with the pipe operator, e.g. <code>prompt | model | parser</code>.'],
['What do you get for free with LCEL runnables?', 'invoke, batch, stream and async methods, parallel steps (RunnableParallel), retries/fallbacks, and tracing in LangSmith.'],
['Chain vs agent?', 'A chain follows a fixed sequence of steps defined in code; an agent lets the LLM decide which steps or tools to use next.']],
'Memory': [
['Why do chatbots need memory?', 'LLM APIs are stateless; memory sends relevant previous conversation so the bot remembers context.'],
['What types of conversational memory exist?', 'Buffer (full history), window (last k turns), summary memory, and vector/long-term memory that retrieves relevant past facts.'],
['Short-term vs long-term memory?', 'Short-term is the current conversation (thread); long-term persists facts across sessions, like user preferences.']],
'Retrievers': [
['What is a retriever in LangChain?', 'A component that takes a query and returns relevant documents; a vector store is one source, but retrievers can also wrap BM25, APIs or multiple sources.'],
['Name some advanced retrievers.', 'MultiQueryRetriever, EnsembleRetriever (hybrid), ParentDocumentRetriever, SelfQueryRetriever (generates metadata filters), ContextualCompressionRetriever (re-ranking/compression).']],
'Tools': [
['What is a tool in LangChain?', 'A function with a name, description and input schema that an LLM can choose to call.'],
['What makes a good tool description?', 'Clear purpose, when to use and when not to use, exact parameter meanings and formats — the model chooses tools based on this text.'],
['How do you handle tool errors?', 'Catch exceptions, return a clear error message to the model so it can retry or choose another path, and limit retries.']],
'LlamaIndex Basics': [
['What is LlamaIndex mainly used for?', 'Building data-heavy LLM apps, especially RAG: loading, parsing, indexing, retrieving and querying documents.'],
['What are Documents, Nodes, Indexes and Query Engines?', 'Documents are source files, Nodes are chunks with metadata, an Index organises nodes for retrieval, and a Query Engine retrieves and answers questions.'],
['Query engine vs chat engine?', 'A query engine answers single questions; a chat engine keeps conversation history for follow-ups.']],
'LangChain vs LlamaIndex vs Haystack': [
['LangChain vs LlamaIndex?', 'LangChain is a general framework for chains, tools and agents (with LangGraph for orchestration); LlamaIndex focuses on data ingestion, indexing and retrieval for RAG. Many projects use both.'],
['What is Haystack?', 'An open-source framework from deepset for building production search and RAG pipelines with explicit, composable components.'],
['How would you choose a framework?', 'By use case (RAG-heavy vs agentic), team familiarity, production needs (observability, deployment), and how much control you want; for simple apps, plain SDK code may be enough.']],
'Fine-Tuning vs RAG vs Prompting': [
['When should you use RAG vs fine-tuning?', 'RAG for adding or updating knowledge (facts, documents) with citations; fine-tuning for changing behaviour, style, format or teaching a specialised task. They can be combined.'],
['What should you try first?', 'Prompt engineering, then RAG; fine-tune only when those are not enough, because it needs data, cost and maintenance.'],
['Can fine-tuning add new knowledge reliably?', 'Not well — it is costly to update and the model may still hallucinate; RAG is better for changing facts.'],
['Give an example of each.', 'Prompting: draft a polite email. RAG: answer from the latest loan policy PDF. Fine-tuning: always output a specific JSON risk report in the bank\'s tone.']],
'Instruction Tuning': [
['What is instruction tuning?', 'Supervised fine-tuning on (instruction, response) pairs so a base model learns to follow instructions.'],
['What makes a good instruction dataset?', 'High-quality, diverse, correct examples in the target format; quality matters more than quantity (a few thousand good examples can be enough).'],
['What is the difference between SFT and RLHF?', 'SFT teaches by imitating example answers; RLHF/DPO further aligns by learning which answers people prefer.']],
'PEFT Overview': [
['What is PEFT?', 'Parameter-Efficient Fine-Tuning: train only a small number of extra or selected parameters while keeping most of the model frozen.'],
['Why use PEFT instead of full fine-tuning?', 'Far less GPU memory and storage, faster training, small adapter files per task, and less catastrophic forgetting.'],
['Name PEFT methods.', 'LoRA, QLoRA, adapters, prefix tuning and prompt tuning.']],
'LoRA and QLoRA': [
['How does LoRA work?', 'It freezes the original weights and learns two small low-rank matrices (A and B) whose product is added to a weight matrix: W + BA. Only A and B are trained.'],
['What is the rank (r) in LoRA?', 'The size of the low-rank matrices; higher r gives more capacity but more parameters (common values 8–64). Alpha scales the update.'],
['What is QLoRA?', 'LoRA on top of a 4-bit quantized base model (NF4), allowing fine-tuning of large models on a single GPU.'],
['Can LoRA adapters be merged?', 'Yes — the adapter can be merged into the base weights for no extra inference latency, or kept separate to swap tasks.'],
['Which layers is LoRA usually applied to?', 'The attention projection matrices (query, key, value, output) and often the MLP layers.']],
'RLHF and DPO': [
['Explain the RLHF process.', '1) SFT model, 2) collect human rankings of answers, 3) train a reward model on them, 4) optimise the LLM with RL (PPO) to maximise reward while a KL penalty keeps it close to the SFT model.'],
['What is DPO?', 'Direct Preference Optimization trains directly on chosen vs rejected answer pairs with a simple loss — no separate reward model or RL loop, so it is simpler and more stable.'],
['What is reward hacking?', 'The model learns to exploit weaknesses of the reward model (e.g. long, flattering answers) instead of truly improving.'],
['Why is a KL penalty used?', 'To stop the model drifting too far from the original and producing strange text that games the reward.']]
});
