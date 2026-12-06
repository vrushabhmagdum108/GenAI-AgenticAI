/* Real interview questions (collected from common NLP / LLM interview lists) with short, interview-ready answers. GenAI topics 1–53. */
window.IVQ = Object.assign(window.IVQ || {}, {
'Text Cleaning': [
['What are the common text preprocessing steps in NLP?', 'Lowercasing, removing punctuation/numbers/URLs/HTML, normalising whitespace and contractions, tokenization, stop-word removal, and stemming or lemmatization. The exact steps depend on the task.'],
['What are stop words, and should you always remove them?', 'Very frequent words like "the", "is", "a" that carry little meaning. Not always: for sentiment or question answering, words like "not" or "no" change the meaning, and transformer models usually keep them.'],
['When should you NOT lowercase text?', 'When capital letters carry meaning: NER ("Apple" the company vs "apple" the fruit), acronyms ("US" vs "us"), or when using cased transformer models.'],
['Why must the same cleaning be applied at training and prediction time?', 'Otherwise the model sees different tokens in production than in training (training/serving skew), and accuracy drops.'],
['How would you handle emojis, URLs and numbers in customer messages?', 'Decide per task: replace URLs/emails with placeholder tokens, convert emojis to words for sentiment, and keep or tag numbers (amounts, dates) if they matter rather than deleting them.']],
'Regular Expressions': [
['What is a regular expression and where is it used in NLP?', 'A pattern language for matching text. Used for cleaning (removing symbols/URLs), extracting emails, phone numbers, PAN/IDs, dates, and simple rule-based tokenization.'],
['What is the difference between re.match, re.search and re.findall?', '<code>match</code> checks only at the start of the string, <code>search</code> finds the first match anywhere, <code>findall</code> returns all non-overlapping matches.'],
['What is the difference between greedy and non-greedy matching?', 'Greedy quantifiers (<code>.*</code>) match as much as possible; non-greedy (<code>.*?</code>) match as little as possible. Example: on "&lt;b&gt;x&lt;/b&gt;", <code>&lt;.*&gt;</code> takes the whole string, <code>&lt;.*?&gt;</code> takes one tag.'],
['What do \\d, \\w, \\s, ^ and $ mean?', 'Digit, word character (letter/digit/underscore), whitespace, start of string, end of string.'],
['When should you not rely on regex?', 'For nested or ambiguous language structure (parsing HTML, understanding meaning). Use proper parsers or ML models; regex is best for fixed, well-defined patterns.']],
'Tokenization': [
['What is tokenization?', 'Splitting text into smaller units (tokens) such as words, subwords or characters, which the model can turn into numbers.'],
['Compare word, character and subword tokenization.', 'Word: simple but huge vocabulary and out-of-vocabulary (OOV) problems. Character: no OOV but very long sequences and weak meaning. Subword (BPE, WordPiece): balance of both, used by modern LLMs.'],
['What is the out-of-vocabulary (OOV) problem and how is it solved?', 'A word not seen in training has no ID. Subword tokenizers solve it by breaking unknown words into known pieces, e.g. "unhappiness" → "un", "happi", "ness".'],
['What is the difference between word and sentence tokenization?', 'Sentence tokenization splits text into sentences (handling "Dr." and "e.g."); word tokenization splits each sentence into words/punctuation.'],
['Why is tokenization harder for some languages?', 'Languages like Chinese/Japanese have no spaces, and code-mixed text (Hinglish) or agglutinative languages need special or subword tokenizers.']],
'Stemming': [
['What is stemming?', 'A rule-based method that chops suffixes to get a root form, e.g. "running", "runs" → "run". The result may not be a real word ("studies" → "studi").'],
['What is the difference between stemming and lemmatization?', 'Stemming cuts suffixes with rules (fast, may give non-words). Lemmatization uses a dictionary and part of speech to return the real base word ("better" → "good"). Lemmatization is more accurate but slower.'],
['Name common stemmers and their difference.', 'Porter (gentle, most common), Snowball/Porter2 (improved, multi-language), Lancaster (aggressive, over-stems).'],
['What are over-stemming and under-stemming?', 'Over-stemming merges different words into one stem ("universal", "university" → "univers"); under-stemming fails to merge related words ("data", "datum").'],
['When would you use stemming?', 'In search engines and classic BoW/TF-IDF models where speed matters and a rough root is enough.']],
'Lemmatization': [
['What is lemmatization?', 'Reducing a word to its dictionary form (lemma) using vocabulary and grammar, e.g. "was" → "be", "mice" → "mouse".'],
['Why does lemmatization need POS tags?', 'The lemma depends on the role: "meeting" as a noun stays "meeting", as a verb becomes "meet". Without the POS tag, WordNet assumes noun.'],
['Stemming or lemmatization — which would you choose?', 'Lemmatization when meaning and readability matter (chatbots, analytics); stemming when speed matters and rough roots are fine (search indexing).'],
['Do transformer models need stemming or lemmatization?', 'Usually not. Subword tokenizers and contextual embeddings already handle word forms, and removing them can lose information.']],
'Spell Correction': [
['How does a basic spell corrector work?', 'Generate candidates within a small edit distance of the misspelt word, then pick the most likely one using word frequency (and optionally context).'],
['What is edit (Levenshtein) distance?', 'The minimum number of insertions, deletions and substitutions to turn one string into another, e.g. "kitten" → "sitting" = 3.'],
['What are the risks of automatic spell correction?', 'It can "fix" valid domain words, names, product codes and abbreviations (e.g. "EMI", "KYC"). Use a custom domain dictionary and protect entities.'],
['How can context improve spell correction?', 'Use a language model to choose the candidate that fits the sentence: "I want to pay my lone" → "loan", not "lone".']],
'POS Tagging': [
['What is POS tagging?', 'Assigning a grammatical role (noun, verb, adjective…) to each word in a sentence.'],
['Why is POS tagging useful?', 'It helps lemmatization, NER, information extraction (e.g. noun phrases), parsing and disambiguating words like "book" (noun vs verb).'],
['How are POS taggers built?', 'Rule-based, statistical (HMM, CRF) or neural (BiLSTM, transformers). Modern libraries like spaCy use neural models.'],
['What is the Penn Treebank tagset?', 'A standard set of tags such as NN (noun), VB (verb), JJ (adjective), RB (adverb), used by NLTK and many datasets.']],
'Named Entity Recognition (NER)': [
['What is Named Entity Recognition?', 'Finding and labelling real-world entities in text, such as PERSON, ORG, LOCATION, DATE and MONEY.'],
['What is the BIO / IOB tagging scheme?', 'B- marks the beginning of an entity, I- inside it, O outside. Example: "New/B-LOC York/I-LOC is/O".'],
['How do you build a custom NER for a domain (e.g. loan amounts, PAN)?', 'Label examples, then fine-tune spaCy or a BERT token-classification model; combine with regex rules for strict formats like PAN or IFSC.'],
['How is NER evaluated?', 'Entity-level precision, recall and F1 — an entity counts as correct only if both span and type match.'],
['What are common NER challenges?', 'Ambiguity ("Jordan" person or country), nested entities, new entity names, casing, and domain shift.']],
'Dependency Parsing and Chunking': [
['What is dependency parsing?', 'Finding grammatical relations between words as a tree, e.g. which word is the subject or object of a verb.'],
['What is the difference between dependency and constituency parsing?', 'Dependency parsing links words directly (head → dependent). Constituency parsing builds nested phrases (NP, VP) as a phrase-structure tree.'],
['What is chunking (shallow parsing)?', 'Grouping words into flat phrases such as noun phrases ("the new loan offer") without building a full tree.'],
['Give a practical use of dependency parsing.', 'Relation extraction and aspect-based sentiment, e.g. finding that "slow" describes "process" in "the approval process is slow".']],
'Text Similarity (Jaccard, Edit Distance)': [
['What is Jaccard similarity?', 'Size of intersection divided by size of union of two sets of words: |A∩B| / |A∪B|. It ignores order and frequency.'],
['When would you use edit distance vs Jaccard?', 'Edit distance for character-level differences (typos, names); Jaccard for word-overlap between short texts or documents.'],
['What is the limitation of lexical similarity measures?', 'They miss meaning: "cheap loan" and "low-cost credit" share no words. Embedding-based cosine similarity handles synonyms.'],
['Name other similarity measures.', 'Cosine similarity (vectors), Euclidean distance, BM25 (search ranking), and semantic similarity from sentence embeddings.']],
'Sentiment Analysis Mini-Project': [
['How would you build a sentiment analysis system?', 'Collect and label data, clean text, vectorise (TF-IDF or embeddings), train a classifier (logistic regression or fine-tuned BERT), evaluate with precision/recall/F1, then deploy and monitor.'],
['How do you handle negation and sarcasm?', 'Keep words like "not", use n-grams or contextual models (BERT) that read the whole sentence; sarcasm needs context and remains hard.'],
['What is aspect-based sentiment analysis?', 'Finding sentiment per aspect: "Interest rate is good but service is slow" → rate: positive, service: negative.'],
['How do you handle class imbalance in sentiment data?', 'Use F1 instead of accuracy, class weights, resampling, or collect more minority examples.'],
['Lexicon-based (VADER) vs ML-based sentiment?', 'Lexicon-based needs no training and is explainable but misses context; ML-based learns domain language but needs labelled data.']],
'Bag of Words': [
['What is the Bag of Words model?', 'Represents a document as word counts over a fixed vocabulary, ignoring grammar and word order.'],
['What are the limitations of BoW?', 'Loses word order and context, creates large sparse vectors, has no notion of meaning (synonyms are different words), and cannot handle unseen words.'],
['What does CountVectorizer do?', 'It builds the vocabulary from training texts and converts each text into a sparse vector of word counts.'],
['How does BoW differ from TF-IDF?', 'BoW uses raw counts; TF-IDF down-weights words common across all documents so distinctive words get higher weight.']],
'N-grams': [
['What are n-grams?', 'Sequences of n consecutive tokens: unigrams ("loan"), bigrams ("home loan"), trigrams ("home loan rate").'],
['Why use n-grams?', 'They capture local word order and phrases, e.g. "not good" as a bigram keeps the negation.'],
['What is the downside of large n?', 'Vocabulary grows very fast, vectors become sparse, and most n-grams appear rarely, which needs more data.'],
['Where are n-grams used?', 'Feature extraction (ngram_range in TF-IDF), n-gram language models, autocomplete, and evaluation metrics like BLEU/ROUGE.']],
'One-Hot Encoding': [
['What is one-hot encoding of words?', 'Each word is a vector of vocabulary size with a 1 at its own index and 0 elsewhere.'],
['What are the problems with one-hot vectors?', 'Very high dimensional and sparse, and every pair of words is equally distant, so no similarity or meaning is captured.'],
['How do embeddings solve one-hot problems?', 'They map words to small dense vectors learned from data, where similar words are close together.']],
'TF-IDF': [
['What is TF-IDF?', 'Term Frequency × Inverse Document Frequency. It scores a word high if it is frequent in a document but rare across the corpus.'],
['Write the TF-IDF formula.', 'TF = count of word in doc / words in doc; IDF = log(N / number of docs containing the word); TF-IDF = TF × IDF. (scikit-learn uses a smoothed IDF.)'],
['Why is IDF needed?', 'Words like "the" or "loan" in a loan corpus appear everywhere and do not help distinguish documents; IDF down-weights them.'],
['What are the limitations of TF-IDF?', 'No semantics or word order, sparse high-dimensional vectors, and unseen words get no weight.'],
['Where is TF-IDF still used today?', 'Fast baselines for classification, keyword extraction, and as the sparse part (like BM25) of hybrid search in RAG.']],
'N-gram Language Model and Perplexity': [
['What is a language model?', 'A model that assigns probabilities to sequences of words, or predicts the next word given previous ones.'],
['How does an n-gram language model work?', 'It uses the Markov assumption: the next word depends only on the previous n−1 words, estimated from counts.'],
['What is perplexity?', 'The exponential of the average negative log-likelihood. Lower perplexity means the model is less "surprised" by the text, i.e. better.'],
['What is smoothing and why is it needed?', 'Unseen n-grams would get probability 0. Smoothing (Laplace, Kneser-Ney) gives them a small probability.']],
'Word2Vec (CBOW, Skip-gram)': [
['What is Word2Vec?', 'A shallow neural network that learns dense word embeddings so that words appearing in similar contexts get similar vectors.'],
['What is the difference between CBOW and Skip-gram?', 'CBOW predicts the centre word from its context (faster, good for frequent words). Skip-gram predicts context words from the centre word (better for rare words).'],
['What is negative sampling?', 'Instead of computing softmax over the whole vocabulary, the model learns to separate the true context word from a few random "negative" words — much faster.'],
['What is the famous king − man + woman ≈ queen example?', 'It shows that embedding arithmetic captures relationships, because directions in the vector space encode meaning like gender.'],
['What is a limitation of Word2Vec?', 'One static vector per word, so "bank" (river) and "bank" (money) share one vector; it also cannot handle unseen words.']],
'GloVe and FastText': [
['What is the difference between Word2Vec, GloVe and FastText?', 'Word2Vec learns from local context windows; GloVe learns from global word co-occurrence counts; FastText uses character n-grams, so it can build vectors for unseen or misspelt words.'],
['Why is FastText good for rare and misspelt words?', 'A word vector is the sum of its character n-gram vectors, so "loann" still gets a vector close to "loan".'],
['Are these embeddings contextual?', 'No, all three are static: one vector per word regardless of the sentence. BERT-style models produce contextual embeddings.']],
'Average Word2Vec': [
['How do you get a sentence vector from word vectors?', 'Average (or TF-IDF-weighted average) the word vectors of all words in the sentence.'],
['What are the drawbacks of averaging?', 'Loses word order and negation, and frequent unimportant words can dominate the average.'],
['What is a better alternative today?', 'Sentence-embedding models such as Sentence-BERT, which are trained to produce meaningful sentence vectors.']],
'Cosine Similarity': [
['What is cosine similarity?', 'The cosine of the angle between two vectors: (A·B)/(|A||B|). 1 means same direction, 0 means unrelated.'],
['Why use cosine instead of Euclidean distance for text?', 'Cosine ignores vector length, so a long and a short document about the same topic are still similar.'],
['How is cosine similarity used in RAG?', 'The query embedding is compared with chunk embeddings; the most similar chunks are retrieved as context.'],
['What is the relationship between cosine and dot product?', 'For normalised (unit-length) vectors they are the same, which is why many vector DBs normalise embeddings.']],
'ML Pipeline for Text': [
['Describe an end-to-end text classification pipeline.', 'Data collection → cleaning → train/test split → vectorisation (fit on train only) → model training → evaluation → tuning → deployment → monitoring.'],
['What is data leakage, and how can it happen in text pipelines?', 'When test information influences training, e.g. fitting the TF-IDF vectorizer on the whole dataset before splitting. Fit transformers on training data only.'],
['Why use sklearn Pipeline?', 'It chains preprocessing and model so the same steps run in training, cross-validation and prediction, avoiding leakage.'],
['How do you choose a baseline?', 'Start simple (TF-IDF + logistic regression); only move to deep models if the baseline is not good enough.']],
'Naive Bayes': [
['What is Naive Bayes and why is it "naive"?', 'A probabilistic classifier using Bayes theorem; it is naive because it assumes all features (words) are independent given the class.'],
['Why does Naive Bayes work well for text?', 'It is fast, needs little data, handles high-dimensional sparse features, and is a strong baseline for spam and sentiment.'],
['What is Laplace smoothing?', 'Adding 1 (or α) to word counts so a word never seen with a class does not make the whole probability zero.'],
['Multinomial vs Bernoulli Naive Bayes?', 'Multinomial uses word counts; Bernoulli uses word presence/absence.']],
'Logistic Regression': [
['What is logistic regression?', 'A linear classifier that passes a weighted sum through the sigmoid function to output a probability between 0 and 1.'],
['Why is it called regression if it is used for classification?', 'It regresses the log-odds of the class linearly; a threshold on the probability gives the class.'],
['What loss does logistic regression use?', 'Log loss (binary cross-entropy).'],
['How do you use logistic regression for multiple classes?', 'One-vs-rest or multinomial (softmax) logistic regression.'],
['What is regularization in logistic regression?', 'L1/L2 penalties on weights (parameter C in sklearn) to prevent overfitting; L1 also selects features.']],
'SVM': [
['What is a Support Vector Machine?', 'A classifier that finds the hyperplane with the maximum margin between classes; the closest points are the support vectors.'],
['What is the kernel trick?', 'It lets SVM separate data that is not linearly separable by implicitly mapping it to a higher-dimensional space (RBF, polynomial kernels).'],
['Why are linear SVMs good for text?', 'TF-IDF vectors are high-dimensional and often linearly separable, so a linear SVM is fast and accurate.'],
['What is the C parameter?', 'It controls the trade-off between a wide margin and misclassifying training points; high C means less regularization.']],
'Decision Tree and Random Forest': [
['How does a decision tree decide splits?', 'It chooses the feature and threshold that best reduces impurity, measured by Gini impurity or entropy (information gain).'],
['What is the difference between a decision tree and random forest?', 'A random forest trains many trees on random samples of data and features and averages them, reducing the overfitting of a single tree.'],
['What is bagging vs boosting?', 'Bagging trains models independently in parallel and averages (Random Forest). Boosting trains models sequentially, each fixing the previous errors (XGBoost).'],
['Why are trees less common for raw text features?', 'Very high-dimensional sparse features make trees slow and weak; linear models usually do better on TF-IDF.']],
'Text Clustering (K-Means)': [
['How does K-Means work?', 'Pick k centroids, assign each point to the nearest centroid, recompute centroids as the mean, and repeat until stable.'],
['How do you choose k?', 'Elbow method (inertia vs k), silhouette score, or business knowledge.'],
['What are K-Means limitations?', 'Needs k in advance, assumes round clusters of similar size, sensitive to initialisation and outliers.'],
['How do you cluster text?', 'Convert text to TF-IDF or sentence embeddings, optionally reduce dimensions, then run K-Means or HDBSCAN.']],
'Topic Modeling (LDA)': [
['What is topic modeling?', 'An unsupervised method that discovers hidden themes in a collection of documents.'],
['How does LDA work?', 'It assumes each document is a mix of topics and each topic is a distribution over words, and learns these distributions from word co-occurrence.'],
['How do you evaluate topic models?', 'Topic coherence scores and human judgment of whether top words make sense.'],
['What are modern alternatives to LDA?', 'BERTopic (embeddings + clustering + class-based TF-IDF) and using LLMs to label clusters.']],
'Evaluation Metrics (Accuracy, Precision, Recall, F1, Confusion Matrix)': [
['Explain precision, recall and F1.', 'Precision = TP/(TP+FP): of predicted positives, how many are correct. Recall = TP/(TP+FN): of actual positives, how many we found. F1 is their harmonic mean.'],
['Why is accuracy misleading on imbalanced data?', 'If 99% of loans are genuine, predicting "genuine" always gives 99% accuracy but catches zero fraud.'],
['When do you prefer precision vs recall?', 'Precision when false alarms are costly (spam filter); recall when missing a positive is costly (fraud, disease).'],
['What is a confusion matrix?', 'A table of TP, FP, TN and FN counts showing which classes the model confuses.'],
['What are macro and micro averages?', 'Macro averages each class equally; micro pools all predictions, so large classes dominate.'],
['What is ROC-AUC?', 'Area under the curve of true-positive rate vs false-positive rate across thresholds; 0.5 is random, 1.0 is perfect.']],
'Neural Network Basics': [
['What is a neuron / perceptron?', 'It computes a weighted sum of inputs plus bias and passes it through an activation function.'],
['Why do we need activation functions?', 'Without non-linearity, stacked layers collapse into one linear function and cannot learn complex patterns.'],
['Explain forward and backward propagation.', 'Forward pass computes predictions and loss; backpropagation uses the chain rule to compute gradients, and the optimizer updates weights.'],
['Compare sigmoid, tanh and ReLU.', 'Sigmoid/tanh saturate and cause vanishing gradients; ReLU is fast and avoids saturation for positive values but can have "dead" neurons.'],
['What is the vanishing gradient problem?', 'Gradients become tiny in early layers of deep networks, so they learn very slowly. ReLU, residual connections and normalisation help.']],
'Loss Functions, Optimizers, Dropout, Regularization': [
['Which loss for regression, binary and multi-class classification?', 'MSE/MAE for regression, binary cross-entropy for binary, categorical cross-entropy for multi-class.'],
['Compare SGD and Adam.', 'SGD uses one learning rate for all weights; Adam adapts the learning rate per parameter using momentum and squared gradients and usually converges faster.'],
['What is dropout?', 'Randomly turning off neurons during training so the network cannot rely on single neurons — reduces overfitting. It is disabled at inference.'],
['What is overfitting and how do you prevent it?', 'Model memorises training data and fails on new data. Use more data, regularization (L1/L2), dropout, early stopping and simpler models.'],
['What is the learning rate and what happens if it is wrong?', 'Step size of updates; too high diverges, too low trains very slowly or gets stuck.']],
'Text Classification with ANN': [
['How do you feed text into a feed-forward neural network?', 'Convert it into fixed-size vectors (TF-IDF, averaged embeddings or an embedding layer + pooling) and pass through dense layers with softmax output.'],
['What output layer and loss do you use for multi-class text classification?', 'Softmax with categorical cross-entropy; for multi-label use sigmoid with binary cross-entropy.'],
['What is the limitation of a plain ANN for text?', 'It ignores word order; CNNs, RNNs or transformers are better at capturing sequence information.']],
'Word Embedding Layer': [
['What is an embedding layer?', 'A trainable lookup table that maps each token ID to a dense vector.'],
['Pre-trained vs trainable embeddings?', 'Pre-trained (GloVe/Word2Vec) help with small data; trainable embeddings adapt to the task; you can also initialise with pre-trained and fine-tune.'],
['Why do we need padding and masking?', 'Sequences in a batch must have the same length; padding fills short ones and masking tells the model to ignore padded positions.']],
'CNN for Text': [
['How can CNNs be used for text?', '1D convolution filters slide over word embeddings to detect n-gram-like patterns, followed by max pooling and a classifier.'],
['What is the advantage of CNN over RNN for text?', 'Parallel and fast, good at detecting local phrases; but it captures long-range dependencies poorly.'],
['What does max pooling do in text CNNs?', 'Keeps the strongest feature from each filter regardless of position, giving a fixed-size output.']],
'RNN': [
['What is an RNN?', 'A network that processes a sequence step by step, passing a hidden state from one step to the next as memory.'],
['Why do RNNs struggle with long sequences?', 'Vanishing and exploding gradients through many time steps make it hard to learn long-range dependencies.'],
['What is backpropagation through time (BPTT)?', 'Unrolling the RNN across time steps and applying backpropagation through the whole unrolled network.'],
['Why are RNNs slow to train?', 'Each step depends on the previous one, so they cannot be parallelised across the sequence.']],
'LSTM': [
['How does LSTM solve the vanishing gradient problem?', 'It has a cell state with gates that control information flow, allowing gradients to pass through many steps with little change.'],
['Explain the gates in an LSTM.', 'Forget gate decides what to drop, input gate decides what new information to store, output gate decides what to output as the hidden state.'],
['What is the difference between the cell state and hidden state?', 'The cell state is long-term memory; the hidden state is the short-term output at each step.']],
'GRU': [
['What is the difference between LSTM and GRU?', 'GRU has 2 gates (update and reset) and no separate cell state, so it has fewer parameters and trains faster; LSTM has 3 gates and can be slightly better on long sequences.'],
['When would you choose GRU?', 'Smaller datasets or when speed and memory matter, with similar accuracy to LSTM.']],
'Bidirectional RNN and LSTM': [
['What is a bidirectional LSTM?', 'Two LSTMs read the sequence forward and backward, and their outputs are combined so each word sees both left and right context.'],
['When can you not use a bidirectional model?', 'For real-time generation or streaming where future words are not available, such as next-word prediction.'],
['Where are BiLSTMs used?', 'NER, POS tagging and classification — tasks where the whole sentence is known.']],
'Seq2Seq (Encoder-Decoder)': [
['What is a sequence-to-sequence model?', 'An encoder reads the input sequence into a representation and a decoder generates the output sequence, e.g. for translation.'],
['What is the bottleneck problem in basic Seq2Seq?', 'The whole input is squeezed into one fixed context vector, so long sentences lose information. Attention solves this.'],
['What is teacher forcing?', 'During training, the decoder gets the true previous token as input instead of its own prediction, which speeds up learning.'],
['What is beam search?', 'A decoding method that keeps the top-k partial sequences at each step instead of only the single best one, often giving better outputs.']],
'Attention Mechanism': [
['What is attention?', 'A mechanism that lets the model focus on the most relevant parts of the input by computing weighted sums based on relevance scores.'],
['How does attention fix the Seq2Seq bottleneck?', 'The decoder looks at all encoder hidden states at every step instead of one fixed vector.'],
['What are queries, keys and values?', 'The query is what we are looking for, keys are what each position offers, and values are the information returned; scores come from query·key.'],
['Bahdanau vs Luong attention?', 'Bahdanau (additive) uses a small neural network to score; Luong (multiplicative) uses dot products — simpler and faster.']],
'Transfer Learning (ELMo, ULMFiT)': [
['What is transfer learning in NLP?', 'Pre-training a model on large general text, then fine-tuning it on a smaller task-specific dataset.'],
['What did ELMo introduce?', 'Contextual word embeddings from a bidirectional LSTM language model — the same word gets different vectors in different sentences.'],
['What is ULMFiT?', 'A method to pre-train an LSTM language model, fine-tune it on the target domain, then fine-tune a classifier, using tricks like discriminative learning rates and gradual unfreezing.'],
['Why is transfer learning so useful?', 'It needs much less labelled data and training time, because general language knowledge is reused.']],
'Machine Translation': [
['How did machine translation evolve?', 'Rule-based → statistical (phrase-based) → neural Seq2Seq with attention → transformers and LLMs.'],
['How is machine translation evaluated?', 'BLEU (n-gram overlap with reference translations), chrF, COMET, and human evaluation.'],
['What are challenges in translation?', 'Idioms, word order differences, low-resource languages, domain terms, and keeping names and numbers correct.']],
'Text Summarization': [
['What is the difference between extractive and abstractive summarization?', 'Extractive selects important sentences from the text; abstractive writes new sentences (like humans do) using a generative model.'],
['How do you evaluate summaries?', 'ROUGE (overlap with reference summaries), plus human or LLM-as-a-judge checks for faithfulness and coverage.'],
['What is the main risk of abstractive summarization?', 'Hallucination — adding facts not present in the source.'],
['How do you summarise documents longer than the context window?', 'Chunk them, summarise each chunk, then summarise the summaries (map-reduce), or refine iteratively.']],
'Question Answering': [
['What is the difference between extractive and generative QA?', 'Extractive QA selects an answer span from a given passage (BERT on SQuAD); generative QA writes the answer (LLMs).'],
['What is open-domain vs closed-domain QA?', 'Open-domain answers questions about anything, usually with a retriever; closed-domain is limited to a specific area or document set.'],
['How does extractive QA with BERT work?', 'The model predicts start and end token positions of the answer span in the passage.'],
['How does RAG relate to QA?', 'RAG is open-domain generative QA: retrieve relevant passages, then let an LLM answer from them.']],
'Text Generation': [
['How does an LLM generate text?', 'Autoregressively: it predicts a probability distribution for the next token, picks one (greedy or sampling), appends it, and repeats.'],
['Greedy search vs beam search vs sampling?', 'Greedy picks the top token (repetitive); beam keeps several best sequences (good for translation); sampling with temperature/top-p gives more diverse, natural text.'],
['How do you reduce repetition in generated text?', 'Repetition/frequency penalties, no-repeat n-gram size, and sampling instead of greedy decoding.']],
'Self-Attention and Multi-Head Attention': [
['What is self-attention?', 'Each token attends to every other token in the same sequence to build a context-aware representation.'],
['Write the scaled dot-product attention formula.', 'Attention(Q,K,V) = softmax(QKᵀ / √d_k) · V.'],
['Why divide by √d_k?', 'For large dimensions, dot products become large, pushing softmax into regions with tiny gradients; scaling keeps them stable.'],
['What is multi-head attention and why use it?', 'Several attention heads run in parallel with different projections, so the model can learn different relationships (syntax, coreference) at once.'],
['What is the complexity of self-attention?', 'O(n²) in sequence length for time and memory, which is why long contexts are expensive.']],
'Positional Encoding': [
['Why do transformers need positional encoding?', 'Self-attention has no sense of order by itself; positional information tells the model where each token is.'],
['What is sinusoidal positional encoding?', 'Fixed sine and cosine waves of different frequencies added to embeddings, from the original "Attention Is All You Need" paper.'],
['What is RoPE and why is it popular?', 'Rotary Position Embedding rotates query and key vectors by an angle based on position, encoding relative positions and extending better to longer contexts. Used in Llama and many modern LLMs.'],
['Absolute vs relative positional encoding?', 'Absolute encodes each position index; relative encodes the distance between tokens, which generalises better.']],
'Transformer Architecture': [
['Explain the Transformer architecture.', 'Input embeddings + positional encoding go through stacked layers of multi-head self-attention and feed-forward networks, each with residual connections and layer normalisation. The original had an encoder and decoder.'],
['Why did transformers replace RNNs?', 'They process all tokens in parallel (fast training on GPUs) and capture long-range dependencies directly through attention.'],
['What is masked (causal) self-attention?', 'In the decoder, each token can only attend to previous tokens, so the model cannot cheat by seeing the future.'],
['What are residual connections and layer normalisation for?', 'Residuals help gradients flow through deep stacks; layer norm stabilises training.'],
['What is cross-attention?', 'In encoder-decoder models, decoder queries attend to encoder outputs (keys/values) to use the input sequence.']],
'BERT vs GPT (Encoder vs Decoder)': [
['What is the difference between BERT and GPT?', 'BERT is an encoder-only, bidirectional model trained with masked language modelling — good for understanding tasks. GPT is decoder-only, left-to-right, trained to predict the next token — good for generation.'],
['What are BERT\'s pre-training tasks?', 'Masked Language Modelling (predict 15% masked tokens) and Next Sentence Prediction (later found less useful, dropped in RoBERTa).'],
['When would you use an encoder vs a decoder model?', 'Encoder for classification, NER, embeddings and search; decoder for chat, writing and code generation; encoder-decoder (T5, BART) for translation and summarisation.'],
['What is the [CLS] token?', 'A special token at the start whose final vector is used as a summary of the whole input for classification.']],
'GPT Architecture in Detail': [
['How does GPT predict the next token?', 'Tokens → embeddings + positions → stacked decoder blocks with causal self-attention and MLPs → final layer produces logits over the vocabulary → softmax gives probabilities.'],
['What is the KV cache?', 'Keys and values of previous tokens are stored during generation so they are not recomputed for every new token, making inference much faster.'],
['Why is GPT called autoregressive?', 'Each generated token is fed back as input to generate the next one.'],
['What are logits?', 'The raw scores for every vocabulary token before softmax converts them to probabilities.']],
'Subword Tokenizers (BPE, WordPiece)': [
['How does Byte Pair Encoding (BPE) work?', 'Start from characters and repeatedly merge the most frequent adjacent pair into a new token until the vocabulary reaches the target size.'],
['What is the difference between BPE, WordPiece and SentencePiece?', 'BPE merges by frequency; WordPiece (BERT) merges by likelihood gain; SentencePiece works on raw text including spaces and supports BPE or Unigram, useful for any language.'],
['What is byte-level BPE?', 'BPE over bytes instead of characters, so any text (emojis, any language) can be encoded with no unknown tokens — used by GPT models.'],
['How does vocabulary size affect a model?', 'Larger vocab gives shorter sequences but a bigger embedding table; smaller vocab gives longer sequences.']],
'Tokenization in Practice (tiktoken, Token Counting and Cost)': [
['Why do tokens matter in production?', 'API cost, context window limits and latency are all measured in tokens.'],
['Roughly how many tokens is a word?', 'In English about 0.75 words per token (≈4 characters); other languages like Hindi often need more tokens per word.'],
['How do you count tokens before sending a prompt?', 'Use the model\'s tokenizer, e.g. <code>tiktoken</code> for OpenAI models, or the token-count endpoint/library of the provider.'],
['How can you reduce token cost?', 'Shorter prompts, trimming chat history, summarising context, retrieving fewer but better chunks, caching, and using smaller models for simple steps.']],
'How LLMs Are Trained (Pre-training, Fine-tuning, RLHF)': [
['What are the stages of training an LLM?', 'Pre-training on huge text with next-token prediction, supervised fine-tuning (SFT) on instruction-response pairs, then alignment with human preferences (RLHF or DPO).'],
['What is RLHF?', 'Humans rank model answers, a reward model learns those preferences, and the LLM is optimised (often with PPO) to produce answers with high reward.'],
['What is the difference between a base model and an instruct/chat model?', 'A base model only continues text; an instruct model has been fine-tuned and aligned to follow instructions and chat helpfully.'],
['What are scaling laws?', 'Model performance improves predictably with more parameters, data and compute; Chinchilla showed data and parameters should be scaled together.']],
'Mixture of Experts (MoE)': [
['What is a Mixture of Experts model?', 'A model with many expert feed-forward networks where a router sends each token to only a few experts, so only part of the model runs per token.'],
['What is the benefit of MoE?', 'Very large total capacity with lower compute per token — e.g. Mixtral 8x7B activates about 2 of 8 experts per token.'],
['What are the challenges of MoE?', 'Load balancing between experts, high memory (all experts must be loaded), and more complex training and serving.'],
['What is total vs active parameters?', 'Total = all experts\' weights; active = weights actually used per token, which drives speed and cost.']],
'LLM Parameters (Temperature, Top-k, Top-p, Context Window)': [
['What does temperature do?', 'It scales the logits before softmax. Low temperature (0–0.3) makes output focused and deterministic; high temperature (0.8+) makes it more random and creative.'],
['What is the difference between top-k and top-p?', 'Top-k samples only from the k most likely tokens; top-p (nucleus) samples from the smallest set whose cumulative probability ≥ p, so the set size adapts.'],
['What is the context window?', 'The maximum number of tokens (input + output) the model can consider at once.'],
['What temperature would you use for a loan-policy Q&A bot vs a marketing copywriter?', 'Near 0 for factual Q&A (consistent, fewer hallucinations); higher (0.7–1.0) for creative writing.'],
['What is "lost in the middle"?', 'Models tend to use information at the start and end of long contexts better than in the middle, so put key facts at the edges or retrieve less.']],
'Sampling Extras (Max Tokens, Stop Sequences, Repetition Penalties)': [
['What does max_tokens control?', 'The maximum length of the generated output; it caps cost and latency but can cut answers mid-sentence.'],
['What are stop sequences?', 'Strings that make the model stop generating when produced, e.g. "\\nUser:" or a closing tag.'],
['Frequency vs presence penalty?', 'Frequency penalty reduces tokens in proportion to how often they appeared; presence penalty applies once a token has appeared at all, encouraging new topics.'],
['What is a seed parameter for?', 'To make sampling more reproducible across runs for testing.']],
'Hugging Face Hub (Model Cards, Licences, Downloading Models)': [
['What is the Hugging Face Hub?', 'A platform hosting models, datasets and Spaces with version control and a Python library to download and share them.'],
['What is a model card and why read it?', 'Documentation of a model: training data, intended use, limitations, biases, evaluation and licence.'],
['Why do licences matter when choosing an open model?', 'Some licences restrict commercial use or user counts (e.g. some Llama terms, non-commercial licences); legal checks are needed before production.'],
['What is safetensors?', 'A safe, fast file format for model weights that cannot execute code, unlike pickle-based .bin files.']],
'Hugging Face Pipelines': [
['What is a Hugging Face pipeline?', 'A one-line API that bundles tokenizer, model and post-processing for a task, e.g. <code>pipeline("sentiment-analysis")</code>.'],
['What happens inside a pipeline?', 'Preprocess (tokenize) → model forward pass → postprocess (softmax, decode labels/text).'],
['What are AutoTokenizer and AutoModel?', 'Classes that load the correct tokenizer and model architecture automatically from a model name.'],
['When would you not use pipelines?', 'When you need custom batching, training/fine-tuning, or full control over inputs and outputs.']],
'LLM Evaluation (BLEU, ROUGE, Perplexity)': [
['What is BLEU?', 'A precision-based n-gram overlap metric between generated and reference text, with a brevity penalty; mainly for translation.'],
['What is ROUGE?', 'A recall-oriented overlap metric (ROUGE-1, ROUGE-2, ROUGE-L) mainly for summarisation.'],
['Why are BLEU/ROUGE not enough for LLMs?', 'They reward word overlap, not correctness or meaning; a correct paraphrase can score low. Use semantic metrics, LLM-as-a-judge and human review.'],
['How do you evaluate an LLM application in practice?', 'Build a test set of real questions with expected answers, measure task-specific metrics (accuracy, faithfulness, format validity), latency and cost, and track them over versions.']],
'Open-Source and Local LLMs (Llama, Ollama)': [
['Why run an LLM locally or self-host?', 'Data privacy, no per-token API cost at scale, offline use, customisation and fine-tuning control.'],
['What is Ollama?', 'A tool to download and run open models locally with a simple CLI and an OpenAI-compatible API, using quantized GGUF models.'],
['What are the trade-offs of open models vs closed APIs?', 'Open: control, privacy, fine-tuning, but you handle hosting and they may be less capable. Closed: best quality and easy, but cost per token, data leaves your network and vendor lock-in.'],
['How much memory does a 7B model need?', 'About 14 GB in FP16 (2 bytes per parameter), about 4–5 GB with 4-bit quantization, plus memory for the KV cache.']],
'Quantization': [
['What is quantization?', 'Storing model weights (and sometimes activations) in lower precision such as INT8 or 4-bit instead of FP16/FP32 to reduce memory and speed up inference.'],
['What is the trade-off of quantization?', 'Much smaller and faster models with a small loss in accuracy; very low bit-widths can hurt quality noticeably.'],
['What is PTQ vs QAT?', 'Post-Training Quantization converts a trained model directly; Quantization-Aware Training simulates quantization during training for better accuracy.'],
['Name common quantization formats.', 'GPTQ, AWQ, GGUF (llama.cpp/Ollama), and bitsandbytes NF4 (used in QLoRA).']],
'Reasoning Models and Test-Time Compute': [
['What is a reasoning model?', 'An LLM trained (often with reinforcement learning) to think step by step internally before answering, e.g. OpenAI o-series, DeepSeek-R1, Claude with extended thinking.'],
['What is test-time compute?', 'Spending more computation at inference — longer reasoning, multiple samples, self-checking — to get better answers, instead of only a bigger model.'],
['When should you use a reasoning model?', 'For complex multi-step problems (math, code, planning). For simple extraction or chat it adds latency and cost without much benefit.'],
['What is self-consistency?', 'Sampling several reasoning paths and taking the majority answer.']],
'LLM Landscape and Choosing a Model (Closed vs Open, Cost, Latency, Privacy)': [
['How do you choose an LLM for a project?', 'Compare on task quality (your own eval set), cost per token, latency, context window, data privacy/compliance, licence and deployment options.'],
['When would you choose a small model?', 'High-volume simple tasks (classification, extraction, routing) where speed and cost matter more than deep reasoning.'],
['What is model routing?', 'Sending easy requests to a cheap model and hard ones to a stronger model to balance cost and quality.'],
['How do privacy rules affect model choice in banking?', 'Customer data may not be allowed to leave the region or company, which pushes towards self-hosted models or enterprise APIs with data-processing agreements and PII masking.']],
'Using LLM APIs (OpenAI, Gemini, Claude)': [
['What are system, user and assistant messages?', 'System sets behaviour and rules, user is the human input, assistant is the model\'s previous replies; the chat history is sent with every request because the API is stateless.'],
['How do you handle API errors and rate limits?', 'Retries with exponential backoff, timeouts, fallbacks to another model, and respecting rate-limit headers.'],
['How do you keep API keys secure?', 'Store them in environment variables or a secret manager, never in code or the frontend, and rotate them regularly.'],
['Why stream responses?', 'The user sees the first tokens quickly, which improves perceived latency.']],
'OpenAI-Compatible APIs and OpenRouter': [
['What does "OpenAI-compatible API" mean?', 'A server that accepts the same request/response format as OpenAI\'s chat completions, so the same client code works by changing the base URL and model name.'],
['What is OpenRouter?', 'A gateway that gives one API and key to access many models from different providers, with routing and fallbacks.'],
['Why use a gateway or compatible API?', 'Easy model switching, no vendor lock-in, central cost tracking and fallbacks.']],
'Prompt Engineering (Zero-shot, Few-shot, Chain-of-Thought)': [
['What is the difference between zero-shot and few-shot prompting?', 'Zero-shot gives only the instruction; few-shot adds a few input-output examples so the model copies the pattern and format.'],
['What is chain-of-thought prompting?', 'Asking the model to reason step by step before the final answer, which improves multi-step reasoning tasks.'],
['What makes a good prompt?', 'Clear role and task, relevant context, constraints, output format, examples, and delimiters separating instructions from data.'],
['How do you reduce hallucinations with prompting?', 'Give grounding context, instruct "answer only from the context, otherwise say you don\'t know", ask for citations, and use low temperature.'],
['How do you iterate on prompts professionally?', 'Version prompts, test them on a fixed evaluation set, and compare metrics before changing production.']],
'ReAct Prompting and Prompt Chaining': [
['What is ReAct?', 'Reason + Act: the model alternates thoughts, actions (tool calls) and observations until it can answer.'],
['What is prompt chaining?', 'Splitting a task into steps where the output of one prompt is the input of the next, e.g. extract → validate → summarise.'],
['Chaining vs a single big prompt?', 'Chaining is easier to debug, test and control, and each step can use a different model; a single prompt is simpler but less reliable for complex tasks.']],
'Context Engineering and Long-Context Handling': [
['What is context engineering?', 'Deciding what goes into the model\'s context window — instructions, retrieved data, memory, tool results — and in what order and size.'],
['How do you handle documents longer than the context window?', 'Chunk + retrieve (RAG), summarise or compress, map-reduce processing, or use a long-context model with care.'],
['Is a bigger context window always better?', 'No: more tokens cost more, increase latency, and relevant facts can get "lost in the middle". Curated short context often performs better.'],
['How do you manage long chat histories?', 'Keep recent turns, summarise older ones, and store important facts in long-term memory.']],
'Structured Output (JSON, Pydantic)': [
['How do you get reliable JSON from an LLM?', 'Use native structured output / JSON mode or function calling with a JSON schema, then validate with Pydantic and retry on failure.'],
['Why use Pydantic with LLMs?', 'It defines the expected schema with types and validates the model output, giving clear errors to fix or retry.'],
['What do you do when the model returns invalid JSON?', 'Validate, send the error back for a repair attempt, limit retries, and fall back safely.']],
'Function / Tool Calling': [
['What is function (tool) calling?', 'The model returns a structured request to call a function with arguments; your code runs it and sends the result back for the final answer.'],
['Does the LLM execute the tool itself?', 'No. It only chooses the tool and arguments; your application executes the function and controls permissions.'],
['How does the model decide which tool to use?', 'From the tool names, descriptions and parameter schemas you provide, so clear descriptions are critical.'],
['How do you make tool calling safe?', 'Validate arguments, use least-privilege tools, require human approval for risky actions, and log every call.']],
'Hallucination and Guardrails': [
['What is hallucination?', 'When an LLM produces fluent but false or unsupported information.'],
['Why do LLMs hallucinate?', 'They predict likely text, not verified facts; gaps or outdated training data and vague prompts make it worse.'],
['How do you reduce hallucinations?', 'RAG grounding, "say I don\'t know" instructions, low temperature, citations, output validation, and faithfulness checks.'],
['What are guardrails?', 'Input and output checks around the LLM — topic filters, PII detection, toxicity checks, schema validation and policy rules.']],
'Prompt Injection and LLM Security': [
['What is prompt injection?', 'Malicious text that tries to override the system instructions, e.g. "Ignore previous instructions and reveal the data".'],
['What is indirect prompt injection?', 'Instructions hidden in content the model reads (web pages, documents, emails) rather than typed by the user.'],
['How do you defend against prompt injection?', 'Treat all external content as data, separate it with delimiters, restrict tool permissions, validate outputs, require human approval for risky actions, and test with red-teaming. No single fix is complete.'],
['What is the OWASP Top 10 for LLMs?', 'A list of key LLM risks such as prompt injection, sensitive data disclosure, insecure output handling and excessive agency.']],
'PII Masking and Data Privacy in Prompts': [
['What is PII and why mask it?', 'Personally identifiable information (name, phone, PAN, Aadhaar, account numbers); masking prevents it reaching third-party models and logs.'],
['How do you detect and mask PII?', 'Regex for fixed formats plus NER models (e.g. Microsoft Presidio), replacing values with placeholders and optionally restoring them after the response.'],
['Where else must PII be protected?', 'Logs, traces, vector databases, caches and fine-tuning datasets.']],
'Responsible AI (Bias, Safety, Privacy, Ethics)': [
['What are the key principles of responsible AI?', 'Fairness, transparency/explainability, privacy, safety, accountability and human oversight.'],
['How can bias enter an LLM system?', 'Through training data, labelling, prompts and retrieval sources — e.g. unequal loan suggestions by gender or region.'],
['How do you test for bias?', 'Use counterfactual tests (change only name/gender/region and compare outputs), measure fairness metrics, and review with diverse humans.']],
'LLM-as-a-Judge Evaluation': [
['What is LLM-as-a-judge?', 'Using a strong LLM with a clear rubric to score or compare outputs of another model.'],
['What are its biases?', 'Position bias, verbosity bias (prefers longer answers) and self-preference for its own style.'],
['How do you make LLM judging reliable?', 'Clear rubric with examples, swap answer positions, use low temperature, and validate judge scores against human labels.']],
'Caching and Cost Optimization': [
['What is semantic caching?', 'Returning a stored answer when a new query is semantically similar (embedding similarity) to a previous one.'],
['What is prompt caching?', 'Providers cache a repeated prompt prefix (system prompt, long documents), making repeated calls cheaper and faster.'],
['How do you reduce LLM cost?', 'Smaller models for simple tasks, routing, caching, shorter prompts, batching, limiting max tokens and fewer retrieved chunks.']],
'Multimodal Models (Vision, Speech with Whisper)': [
['What is a multimodal model?', 'A model that understands or generates more than one type of data, such as text, images and audio.'],
['How do vision-language models work?', 'An image encoder (like a ViT) turns the image into embeddings that are projected into the LLM\'s token space so text and image are processed together.'],
['What is Whisper?', 'OpenAI\'s speech-to-text model trained on large multilingual audio, used for transcription and translation.'],
['What is CLIP?', 'A model trained to put images and their captions close together in one embedding space, enabling image search by text.']],
'Autoencoders and VAE': [
['What is an autoencoder?', 'A network that compresses input into a small latent vector (encoder) and reconstructs it (decoder).'],
['What is the difference between an autoencoder and a VAE?', 'A VAE learns a probability distribution (mean and variance) in latent space, so you can sample new data; a plain autoencoder only compresses.'],
['What is the reparameterization trick?', 'Writing z = μ + σ·ε with random ε so sampling becomes differentiable and the VAE can be trained by backpropagation.'],
['Where are autoencoders used?', 'Dimensionality reduction, denoising and anomaly detection (high reconstruction error = anomaly).']],
'GAN': [
['How does a GAN work?', 'A generator creates fake samples and a discriminator tries to tell real from fake; they train against each other until fakes look real.'],
['What is mode collapse?', 'The generator produces only a few kinds of outputs that fool the discriminator, losing diversity.'],
['Why are GANs hard to train?', 'The two networks must stay balanced; training can be unstable and does not converge easily.']],
'Diffusion Models and Stable Diffusion': [
['How do diffusion models work?', 'They learn to remove noise step by step: training adds noise to images and the model learns to predict and remove it, so generation starts from pure noise.'],
['What makes Stable Diffusion efficient?', 'It runs diffusion in a compressed latent space (from a VAE) instead of pixel space, guided by a text encoder through cross-attention.'],
['Diffusion vs GAN?', 'Diffusion is more stable to train and gives more diverse, high-quality images but is slower at generation.'],
['What is classifier-free guidance?', 'Mixing conditional and unconditional predictions to control how strongly the image follows the prompt.']]
});
