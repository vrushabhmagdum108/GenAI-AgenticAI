/* Interview questions with simple point-wise answers. GenAI topics 80–106 (RAG, frameworks, fine-tuning). */
window.IVQ = Object.assign(window.IVQ || {}, {
'Embeddings and Vector Databases (FAISS, Chroma)': [
['What are embeddings?', ['Lists of numbers (vectors) that represent the <b>meaning</b> of text.', 'Texts with similar meaning have vectors that are close together.']],
['What is a vector database, and why is it needed?', ['It stores embeddings with extra info (metadata).', 'It quickly finds the vectors closest to a question.', 'Normal databases cannot do this similarity search efficiently.']],
['What is Approximate Nearest Neighbour (ANN) search?', ['A fast way to find <b>almost</b> the closest vectors without checking every one.', 'Methods: HNSW, IVF, PQ.', 'Trades a tiny bit of accuracy for big speed.']],
['FAISS vs Chroma?', ['<b>FAISS</b>: a very fast search library; you manage storage and metadata yourself.', '<b>Chroma</b>: a simple vector database with saving to disk and metadata filters.']],
['How do you choose an embedding model?', ['Test retrieval quality on your own data (and check the MTEB leaderboard).', 'Consider language support, vector size, max input length, cost and local use.']],
['What if you change the embedding model?', ['You must re-embed <b>all</b> documents.', 'Vectors from different models cannot be compared.']]],
'Production Vector DBs (Pinecone, Qdrant, pgvector)': [
['How do you choose a production vector database?', ['Data size and speed needs.', 'Metadata filtering and hybrid search support.', 'Managed or self-hosted, cost and security.', 'Your existing stack (already on Postgres → pgvector).']],
['What is HNSW?', ['A graph-based index with several layers.', 'Gives fast and accurate nearest-neighbour search — the most common index.']],
['When would you choose pgvector?', ['When your data is already in PostgreSQL.', 'You get vectors, SQL joins and filters in one database at moderate scale.']],
['What are namespaces or collections for?', ['Separating data by customer, product or environment.', 'Searches only the right part and helps access control.']],
['How do you scale to millions of vectors?', ['ANN indexes, sharding and replicas.', 'Metadata filters, compressed (quantized) vectors, batch inserts.']]],
'Document Loading and Chunking': [
['What is chunking and why does chunk size matter?', ['Splitting documents into smaller parts for search.', '<b>Too small</b>: loses context.', '<b>Too large</b>: adds noise, costs more tokens, weakens the match.']],
['What is chunk overlap?', ['Repeating a little text between neighbouring chunks (around 10–20%).', 'So ideas cut at a boundary are not lost.']],
['Name common chunking strategies.', ['Fixed size (characters or tokens).', 'Recursive splitting (paragraph → sentence).', 'By document structure (headings, sections).', 'Semantic chunking (split where the topic changes).']],
['How do you choose a chunk size?', ['Start around 300–800 tokens with overlap.', 'Then test with real questions and measure retrieval quality.']],
['Why keep metadata with chunks?', ['Source, page, section and date let you filter results and show citations.']]],
'Advanced Chunking (Parent-Child, Contextual Chunks, Metadata Filters)': [
['What is parent-child retrieval?', ['Search using <b>small</b> chunks for precise matching.', 'Send the <b>bigger</b> parent section to the LLM for full context.']],
['What is contextual chunking?', ['Add a short header or summary (document and section name) to each chunk before embedding.', 'Then a chunk like "it is 9.5%" still knows what "it" is.']],
['How do metadata filters help?', ['They limit the search to the right subset (product, year, region, access level).', 'Results become more accurate and secure.']],
['Pros and cons of semantic chunking?', ['<b>Pro</b>: chunks follow topic changes.', '<b>Con</b>: slower, and chunk sizes vary a lot.']]],
'Document AI and OCR (PDFs, Scanned Files, Tables)': [
['How do you get text from scanned PDFs?', ['First check if the PDF already has a text layer.', 'If not, use OCR (Tesseract, cloud OCR or a vision model).']],
['Why are tables hard for RAG?', ['Plain text extraction breaks rows and columns.', 'Convert tables to Markdown/HTML or records and keep headers with each row.']],
['Which tools are used for document parsing?', ['PyMuPDF and pdfplumber for normal PDFs.', 'Unstructured, LlamaParse, Docling, Azure Document Intelligence, or vision LLMs for complex layouts.']],
['How do you check OCR quality?', ['Compare sample pages with the real text.', 'Use confidence scores and send low-confidence files to a human.']]],
'Semantic Search': [
['What is semantic search?', ['Search by <b>meaning</b> using embeddings, not exact words.', 'Example: "cheap flights" can find "low-cost air tickets".']],
['Semantic vs keyword search?', ['<b>Keyword</b> (BM25): best for exact names, codes and IDs.', '<b>Semantic</b>: best for synonyms and paraphrases.', '<b>Hybrid</b> search combines both.']],
['Bi-encoder vs cross-encoder?', ['<b>Bi-encoder</b>: embeds question and document separately — fast, used to search.', '<b>Cross-encoder</b>: reads both together — slower but more accurate, used to re-rank.']]],
'Retrieval and Similarity Search': [
['How do you choose top-k?', ['Retrieve more candidates first (e.g. 20–50).', 'Re-rank, then send the best 3–8 to the LLM.', 'Tune k using test questions.']],
['What is MMR (Maximal Marginal Relevance)?', ['Picks results that are relevant <b>and</b> different from each other.', 'Avoids near-duplicate chunks.']],
['Similarity threshold vs top-k?', ['<b>Threshold</b>: returns only good matches — may return none, which helps say "I don\'t know".', '<b>Top-k</b>: always returns k results, even weak ones.']],
['Which distance measures are used?', ['Cosine similarity, dot product and Euclidean distance.', 'Use the one the embedding model was made for.']]],
'RAG Pipeline': [
['What is RAG, and why use it?', ['<b>Retrieval-Augmented Generation</b>: find relevant documents, then the LLM answers using them.', 'Answers use your latest, private data.', 'Fewer hallucinations, and no retraining needed.']],
['Walk through a RAG pipeline end to end.', ['<b>Offline</b>: load → clean → chunk → embed → store in a vector DB.', '<b>Online</b>: embed the question → retrieve top chunks → (re-rank) → build the prompt → LLM answers with sources.']],
['Why does a RAG system give wrong answers?', ['Bad parsing or chunking.', 'The right chunk was not retrieved.', 'Too much irrelevant context.', 'The LLM ignored the context, or documents are outdated.']],
['How do you make it say "I don\'t know"?', ['Instruct it to answer only from the context.', 'Use a similarity threshold.', 'Check that the answer is supported by the retrieved text.']],
['How do you keep the knowledge base updated?', ['An ingestion pipeline that finds new, changed and deleted documents.', 'Re-embed them and keep versions of the index.']]],
'Advanced RAG (Re-ranking, Hybrid Search, Query Rewriting)': [
['What is hybrid search?', ['Keyword search (BM25) + vector search together.', 'Results are merged (e.g. Reciprocal Rank Fusion).', 'Catches both exact words and similar meaning.']],
['Why do we need re-ranking?', ['Vector search is fast but rough.', 'A cross-encoder re-ranker reads the question with each chunk and puts the best ones on top.']],
['What is query rewriting?', ['An LLM rewrites the question to be clearer (fixes "it", adds synonyms, expands short forms).', 'Retrieval then finds better chunks.']],
['What is HyDE?', ['Generate a fake answer to the question, embed it, and search with it.', 'Answers look more like documents than questions do.']],
['What is multi-query retrieval?', ['Create several versions of the question.', 'Search with each and merge the results — finds more relevant chunks.']]],
'Conversational RAG (Chat History + Retrieval)': [
['What is the problem with follow-up questions in RAG?', ['A follow-up like "what about its price?" has no clear subject.', 'Search with it fails.']],
['How do you solve it?', ['Rewrite the follow-up into a standalone question using chat history.', 'Then retrieve with the rewritten question.']],
['How do you manage long chat history?', ['Keep the last few turns.', 'Summarise older turns and store key facts separately.']]],
'Agentic and Corrective RAG': [
['What is agentic RAG?', ['An agent decides <b>whether</b> to search, <b>where</b> to search, and can search again before answering.']],
['What is Corrective RAG (CRAG)?', ['It grades the retrieved documents.', 'If they are not relevant, it rewrites the question or uses another source (like web search).']],
['What is Self-RAG?', ['The model decides if it needs retrieval.', 'It checks whether its own answer is supported by the documents.']],
['When is simple RAG enough?', ['For simple questions with well-indexed documents.', 'Agentic RAG adds delay and cost — use it for complex questions.']]],
'GraphRAG and Knowledge Graphs': [
['What is a knowledge graph?', ['Data stored as <b>entities</b> (nodes) and <b>relationships</b> (edges).', 'Example: Person —works_at→ Company.']],
['What is GraphRAG?', ['RAG that uses a knowledge graph (and topic summaries).', 'Answers questions that need connecting many facts (multi-hop) or a view of the whole collection.']],
['When would you use GraphRAG over vector RAG?', ['For relationship questions, e.g. "how is company A linked to person B?"', 'For summaries across many documents.']],
['What are its downsides?', ['Building the graph is costly and complex.', 'Depends on good entity extraction and must be kept updated.']]],
'Text-to-SQL and Chat with Databases': [
['How does Text-to-SQL work?', ['The LLM gets the question and the table structure (schema).', 'It writes a SQL query; the query runs; results become the answer.']],
['What are the risks?', ['Wrong joins or filters, made-up column names.', 'Slow or expensive queries.', 'Dangerous queries that change or delete data.']],
['How do you make it safe?', ['Read-only database user and allowed tables only.', 'Validate the query; add row limits and timeouts.', 'Never allow DELETE or UPDATE.']],
['How do you improve accuracy?', ['Clear column descriptions and example question→SQL pairs.', 'Send only the relevant tables.', 'Retry with the error message if the query fails.']]],
'Retrieval Metrics (Hit Rate, Recall@k, MRR) and DeepEval': [
['What are Hit Rate and Recall@k?', ['<b>Hit Rate</b>: % of questions where at least one correct chunk is in the top k.', '<b>Recall@k</b>: % of all correct chunks found in the top k.']],
['What is MRR?', ['Mean Reciprocal Rank: average of 1 ÷ (position of the first correct result).', 'Rewards putting the right chunk near the top.']],
['What is nDCG?', ['A ranking score that gives more credit to relevant results at higher positions.']],
['How do you build a retrieval test set?', ['Collect real questions.', 'Mark the correct chunks for each (by hand, or LLM-made then checked).', 'Re-run after every change.']]],
'RAG Evaluation (Ragas)': [
['How do you evaluate a RAG system?', ['Check <b>retrieval</b>: did we fetch the right chunks? (context precision/recall).', 'Check <b>generation</b>: is the answer correct and supported? (faithfulness, relevance).', 'Also track speed and cost.']],
['What is faithfulness?', ['Every claim in the answer is supported by the retrieved text.', 'The main hallucination check.']],
['Context precision vs context recall?', ['<b>Precision</b>: how much of the retrieved text is useful.', '<b>Recall</b>: whether everything needed for the answer was retrieved.']],
['What is Ragas?', ['An open-source tool that scores RAG answers (faithfulness, relevancy, context precision/recall), mostly using an LLM judge.']]],
'Models, Prompts and Output Parsers': [
['What are LangChain\'s main building blocks?', ['Chat models, prompt templates, output parsers, retrievers, tools, and chains.']],
['What is a prompt template?', ['A reusable prompt with blanks filled at run time.', 'Example: instructions + {context} + {question}.']],
['What does an output parser do?', ['Turns the model\'s text into usable data (text, JSON, Pydantic object).']]],
'Chains (LCEL)': [
['What is LCEL?', ['LangChain Expression Language.', 'Connect steps with the pipe sign: <code>prompt | model | parser</code>.']],
['What do you get with LCEL?', ['invoke, batch and stream out of the box.', 'Async support, parallel steps, retries and fallbacks.', 'Tracing in LangSmith.']],
['Chain vs agent?', ['<b>Chain</b>: fixed steps written in code.', '<b>Agent</b>: the LLM decides the next step or tool.']]],
'Memory': [
['Why do chatbots need memory?', ['LLM APIs do not remember anything between calls.', 'Memory sends the useful earlier conversation again.']],
['What types of chat memory exist?', ['Full history (buffer).', 'Last k messages (window).', 'Summary memory.', 'Long-term memory that retrieves relevant old facts.']],
['Short-term vs long-term memory?', ['<b>Short-term</b>: the current conversation.', '<b>Long-term</b>: facts kept across sessions, like user preferences.']]],
'Retrievers': [
['What is a retriever?', ['A component that takes a question and returns relevant documents.', 'It can use a vector store, BM25, an API or several sources.']],
['Name some advanced retrievers.', ['MultiQuery, Ensemble (hybrid), ParentDocument, SelfQuery (makes filters) and ContextualCompression (re-ranks and trims).']]],
'Tools': [
['What is a tool in LangChain?', ['A function with a name, a description and an input format that the LLM can choose to call.']],
['What makes a good tool description?', ['Clear purpose, when to use it and when not to.', 'Exact meaning and format of each input — the model decides from this text.']],
['How do you handle tool errors?', ['Catch the error and return a clear message to the model.', 'Let it retry or choose another path, with a retry limit.']]],
'LlamaIndex Basics': [
['What is LlamaIndex mainly used for?', ['Building data-focused LLM apps, especially RAG.', 'Loading, parsing, indexing, retrieving and querying documents.']],
['Documents, Nodes, Indexes and Query Engines?', ['<b>Documents</b>: source files.', '<b>Nodes</b>: chunks with metadata.', '<b>Index</b>: organises nodes for search.', '<b>Query Engine</b>: retrieves and answers.']],
['Query engine vs chat engine?', ['<b>Query engine</b>: answers one question.', '<b>Chat engine</b>: remembers the conversation for follow-ups.']]],
'LangChain vs LlamaIndex vs Haystack': [
['LangChain vs LlamaIndex?', ['<b>LangChain</b>: general framework for chains, tools and agents (LangGraph for workflows).', '<b>LlamaIndex</b>: focused on data loading, indexing and retrieval for RAG.', 'Many projects use both.']],
['What is Haystack?', ['An open-source framework by deepset for search and RAG pipelines with clear, connectable components.']],
['How do you choose a framework?', ['RAG-heavy or agent-heavy use case.', 'Team experience and production needs (monitoring, deployment).', 'For simple apps, plain SDK code may be enough.']]],
'Fine-Tuning vs RAG vs Prompting': [
['When to use RAG vs fine-tuning?', ['<b>RAG</b>: add or update <b>knowledge</b> (facts, documents) with sources.', '<b>Fine-tuning</b>: change <b>behaviour</b> — style, format or a special task.', 'They can be combined.']],
['What should you try first?', ['Prompting → then RAG → fine-tune only if still needed.', 'Fine-tuning needs data, money and upkeep.']],
['Can fine-tuning add new facts reliably?', ['Not well — hard to update and the model may still make things up.', 'RAG is better for changing facts.']],
['Give an example of each.', ['<b>Prompting</b>: write a polite email.', '<b>RAG</b>: answer from the latest company policy PDF.', '<b>Fine-tuning</b>: always reply in a fixed JSON format and house style.']]],
'Instruction Tuning': [
['What is instruction tuning?', ['Fine-tuning a base model on (instruction, answer) pairs.', 'So it learns to follow instructions.']],
['What makes a good instruction dataset?', ['Correct, varied, high-quality examples in the target format.', 'Quality matters more than quantity.']],
['SFT vs RLHF?', ['<b>SFT</b>: learns by copying example answers.', '<b>RLHF/DPO</b>: learns which answers people prefer.']]],
'PEFT Overview': [
['What is PEFT?', ['Parameter-Efficient Fine-Tuning.', 'Train only a small set of extra or selected weights; the rest stay frozen.']],
['Why PEFT instead of full fine-tuning?', ['Much less GPU memory and storage.', 'Faster training and small adapter files per task.', 'Less forgetting of old knowledge.']],
['Name PEFT methods.', ['LoRA, QLoRA, adapters, prefix tuning and prompt tuning.']]],
'LoRA and QLoRA': [
['How does LoRA work?', ['Freeze the original weights.', 'Train two small matrices (A and B) whose product is added to a weight matrix: W + B·A.', 'Only A and B are trained.']],
['What is the rank (r) in LoRA?', ['The size of the small matrices.', 'Higher r = more capacity but more parameters (common: 8–64).', 'Alpha scales how strong the update is.']],
['What is QLoRA?', ['LoRA on a base model stored in 4-bit (NF4).', 'Lets you fine-tune big models on a single GPU.']],
['Can LoRA adapters be merged?', ['Yes — merge into the base weights for no extra delay.', 'Or keep them separate to switch between tasks.']],
['Which layers get LoRA?', ['Usually the attention projections (query, key, value, output), often also the MLP layers.']]],
'RLHF and DPO': [
['Explain the RLHF process.', ['1. Start from an instruction-tuned (SFT) model.', '2. People rank several answers.', '3. Train a reward model on those rankings.', '4. Optimise the LLM (often with PPO) for high reward, with a penalty to stay close to the original.']],
['What is DPO?', ['Direct Preference Optimization.', 'Trains directly on "chosen vs rejected" answer pairs.', 'No reward model or RL loop — simpler and more stable.']],
['What is reward hacking?', ['The model finds tricks to get a high reward (like long, flattering answers) without truly improving.']],
['Why use a KL penalty in RLHF?', ['Stops the model drifting too far from the original.', 'Prevents strange text that only games the reward.']]]
});
