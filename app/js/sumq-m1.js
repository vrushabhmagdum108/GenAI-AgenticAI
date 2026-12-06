/* Interview-ready summary notes + full-sentence interview answers. Module 1: Text Preprocessing. */
window.SUMQ = Object.assign(window.SUMQ || {}, {
'Text Cleaning': { pts: [
 '<b>What it is:</b> Text cleaning is the first step of NLP, where raw text is made consistent by lowercasing it and removing noise such as symbols, links and extra spaces.',
 '<b>Why it matters:</b> A model treats "Hello", "HELLO" and "hello!!" as different words, so cleaning reduces confusion, shrinks the vocabulary and improves accuracy.',
 '<b>Key point:</b> Cleaning must match the task — for example, "not" must be kept for sentiment analysis, and transformer models need only light cleaning.' ] },
'Regular Expressions': { pts: [
 '<b>What it is:</b> A regular expression is a pattern that finds, extracts or replaces text, such as <code>\\d{10}</code> for a 10-digit phone number.',
 '<b>Where it is used:</b> It is used to clean text and to extract fixed-format data like emails, phone numbers, dates and ID numbers.',
 '<b>Key point:</b> <code>re.match</code> checks only the start of the text, <code>re.search</code> finds the first match anywhere, and <code>re.findall</code> returns all matches; regex matches patterns but does not understand meaning.' ] },
'Tokenization': { pts: [
 '<b>What it is:</b> Tokenization splits text into smaller units called tokens, such as sentences, words or subwords.',
 '<b>Why it matters:</b> Models cannot read raw text, so each token is converted into a number before the model can process it.',
 '<b>Key point:</b> Modern LLMs use subword tokenization (BPE, WordPiece), which breaks unknown words into known pieces, for example "unhappiness" → "un", "happi", "ness".' ] },
'Stemming': { pts: [
 '<b>What it is:</b> Stemming is a rule-based technique that cuts word endings to reduce words to a root form, for example "running" → "run".',
 '<b>Limitation:</b> Because it only follows rules, the result may not be a real word, for example "studies" → "studi".',
 '<b>Key point:</b> Stemming is faster than lemmatization but less accurate, so it suits search engines and simple models like TF-IDF.' ] },
'Lemmatization': { pts: [
 '<b>What it is:</b> Lemmatization converts a word into its meaningful dictionary base form, called a lemma, for example "paid" → "pay", "better" → "good" and "was" → "be".',
 '<b>How it works:</b> It uses POS tagging to know whether a word is a noun, verb or adjective, and then looks up the correct base form in a dictionary such as WordNet.',
 '<b>Key point:</b> Unlike stemming, which only cuts endings, lemmatization always gives a real word, so it is slower but more accurate.' ] },
'Spell Correction': { pts: [
 '<b>What it is:</b> Spell correction finds misspelt words and replaces them with the most likely correct word, for example "recieve" → "receive".',
 '<b>How it works:</b> It generates candidate words within a small edit distance of the typo and picks the best one using word frequency or sentence context.',
 '<b>Key point:</b> A domain vocabulary is needed for specialised text, and names, IDs and codes must be skipped so they are not "corrected" by mistake.' ] },
'POS Tagging': { pts: [
 '<b>What it is:</b> POS tagging labels each word in a sentence with its grammatical role, such as noun, verb or adjective.',
 '<b>Why it matters:</b> The same word can have different roles, for example "book" is a verb in "book a flight" and a noun in "read a book", and the tag decides the meaning.',
 '<b>Key point:</b> POS tags help other NLP steps, especially lemmatization, NER and dependency parsing.' ] },
'Named Entity Recognition (NER)': { pts: [
 '<b>What it is:</b> NER finds names of real-world things in text and labels them with types such as PERSON, ORG, LOCATION, DATE and MONEY.',
 '<b>How it works:</b> A trained model reads each word with its context and tags it using BIO labels (Beginning, Inside, Outside), then joins the words into full entities.',
 '<b>Key point:</b> NER turns free text into structured data; rules work best for fixed formats like IDs, while models handle new names.' ] },
'Dependency Parsing and Chunking': { pts: [
 '<b>What it is:</b> Dependency parsing finds the grammatical links between words, such as subject and object, while chunking groups words into short phrases.',
 '<b>Example:</b> In "Ravi applied for a loan", parsing shows that Ravi is the subject and loan is the object, and chunking keeps "the new credit card" together as one phrase.',
 '<b>Key point:</b> Parsing tells the system who did what to whom, which helps relation extraction and aspect-based sentiment analysis.' ] },
'Text Similarity (Jaccard, Edit Distance)': { pts: [
 '<b>Jaccard similarity:</b> It divides the number of common words by the number of unique words in two texts, so it measures word overlap.',
 '<b>Edit distance:</b> It counts the minimum number of character insertions, deletions or replacements between two strings, so it is ideal for typos and names.',
 '<b>Key point:</b> Both measures compare words or characters, not meaning, so "cheap price" and "low cost" score low; embedding similarity solves this.' ] },
'Sentiment Analysis Mini-Project': { pts: [
 '<b>What it is:</b> Sentiment analysis finds whether a text expresses a positive, negative or neutral opinion.',
 '<b>How it works:</b> Text is cleaned and scored by a tool such as VADER or a trained model, and each review is labelled from its score.',
 '<b>Key point:</b> VADER needs no training, but ML and transformer models are more accurate for a specific domain and handle negation and context better.' ] }
});

/* Full-sentence interview answers for Module 1 (replace the shorter ones). */
window.IVQ = Object.assign(window.IVQ || {}, {
'Text Cleaning': [
['What are the common text preprocessing steps in NLP?', ['The text is converted to lowercase so that the same word always looks the same.', 'Noise such as punctuation, extra spaces, URLs and HTML tags is removed.', 'The text is tokenized, which means it is split into words.', 'Stop words such as "the" and "is" are removed when they do not help the task.', 'Words are brought to their base form using stemming or lemmatization.']],
['What are stop words, and should we always remove them?', ['Stop words are very common words, such as "the", "is" and "a", that carry little meaning.', 'Removing them makes the data smaller and faster to process.', 'They should not always be removed, because words like "not" and "no" change the meaning of a sentence.', 'Modern transformer models usually keep all words.']],
['When should you not convert text to lowercase?', ['You should keep capital letters when they carry meaning.', 'For example, in NER "Apple" the company is different from "apple" the fruit.', 'Acronyms such as "US" and the word "us" also have different meanings.', 'Cased transformer models expect the original capitalisation.']],
['Why must training and prediction use the same cleaning?', ['The model learns from the cleaned version of the training text.', 'If new text is cleaned differently, the model sees words it has never learned.', 'This problem is called training–serving skew, and it reduces accuracy.', 'The fix is to put all cleaning steps in one shared function or pipeline.']],
['How would you handle emojis, URLs and numbers?', ['URLs and emails are usually replaced with placeholders such as &lt;URL&gt;.', 'Emojis can be converted into words, such as "😊" into "happy", for sentiment tasks.', 'Numbers should be kept when they matter, such as amounts and dates.', 'The right choice always depends on the task.']]],
'Regular Expressions': [
['What is a regular expression, and where is it used in NLP?', ['A regular expression is a pattern that describes the text you want to find.', 'It is used to clean text by removing symbols, links and extra spaces.', 'It is used to extract structured data such as emails, phone numbers, IDs and dates.', 'It can also be used for simple rule-based tokenization.']],
['What is the difference between re.match, re.search and re.findall?', ['<code>re.match</code> checks for a match only at the start of the text.', '<code>re.search</code> returns the first match found anywhere in the text.', '<code>re.findall</code> returns a list of all the matches in the text.']],
['What is the difference between greedy and non-greedy matching?', ['A greedy pattern such as <code>.*</code> takes as much text as possible.', 'A non-greedy pattern such as <code>.*?</code> takes as little text as possible.', 'For "&lt;b&gt;x&lt;/b&gt;", the greedy pattern <code>&lt;.*&gt;</code> matches the whole string, while <code>&lt;.*?&gt;</code> matches only "&lt;b&gt;".']],
['What do \\d, \\w, \\s, ^ and $ mean?', ['<code>\\d</code> matches any digit from 0 to 9.', '<code>\\w</code> matches a letter, a digit or an underscore.', '<code>\\s</code> matches a space, tab or new line.', '<code>^</code> means the start of the text, and <code>$</code> means the end of the text.']],
['When should you not rely on regular expressions?', ['Regex is not suitable for complex or nested structures such as full HTML pages.', 'It cannot understand meaning; it only matches patterns.', 'In those cases, a proper parser or a machine learning model should be used.', 'Regex works best for fixed and well-defined formats.']]],
'Tokenization': [
['What is tokenization?', ['Tokenization is the process of splitting text into smaller units called tokens.', 'Tokens can be sentences, words, subwords or characters.', 'Each token is later converted into a number so that a model can process it.']],
['What is the difference between word, character and subword tokenization?', ['Word tokenization is simple, but the vocabulary becomes very large and unknown words cause problems.', 'Character tokenization never meets unknown words, but the sequences become very long.', 'Subword tokenization, such as BPE or WordPiece, balances both and is used by modern LLMs.']],
['What is the out-of-vocabulary (OOV) problem?', ['The OOV problem happens when a word was never seen during training, so it has no ID.', 'Subword tokenizers solve it by breaking the word into smaller known pieces.', 'For example, "unhappiness" can be split into "un", "happi" and "ness".']],
['What is the difference between sentence and word tokenization?', ['Sentence tokenization splits a paragraph into sentences.', 'It must handle abbreviations such as "Dr." and "e.g." correctly.', 'Word tokenization then splits each sentence into words and punctuation.']],
['Why is tokenization harder in some languages?', ['Languages such as Chinese and Japanese do not use spaces between words.', 'Mixed-language text, such as Hinglish, combines two vocabularies.', 'These cases need special or subword tokenizers.']]],
'Stemming': [
['What is stemming?', ['Stemming is a rule-based technique that removes word endings to get a root form.', 'For example, "running" and "runs" both become "run".', 'The result may not be a real word, for example "studies" becomes "studi".']],
['What is the difference between stemming and lemmatization?', ['Stemming removes word endings using simple rules and may produce incomplete words.', 'Lemmatization uses a dictionary and grammar to produce meaningful words.', 'For example, lemmatization turns "better" into "good", which stemming cannot do.', 'Stemming is faster, whereas lemmatization is more accurate.']],
['Which stemmers are commonly used?', ['The Porter stemmer is the classic and most widely used stemmer.', 'The Snowball stemmer is an improved version that supports many languages.', 'The Lancaster stemmer is very aggressive and often cuts too much.']],
['What are over-stemming and under-stemming?', ['Over-stemming happens when different words are reduced to the same stem, such as "universal" and "university".', 'Under-stemming happens when related words get different stems, such as "data" and "datum".']],
['When would you use stemming?', ['Stemming is useful in search engines and in simple models such as Bag of Words or TF-IDF.', 'It is a good choice when speed matters more than perfectly correct words.']]],
'Lemmatization': [
['What is lemmatization?', ['Lemmatization converts a word into its meaningful dictionary form, called a lemma.', 'For example, "was" becomes "be" and "mice" becomes "mouse".', 'It uses a vocabulary and grammar rules to find the correct form.']],
['Why does lemmatization need POS tags?', ['The correct base form depends on how the word is used in the sentence.', 'For example, "meeting" stays "meeting" as a noun but becomes "meet" as a verb.', 'Without a POS tag, WordNet assumes that every word is a noun.']],
['Should you choose stemming or lemmatization?', ['Lemmatization is the better choice when meaning and readable output matter.', 'Stemming is the better choice when speed matters and rough roots are acceptable, such as in search.']],
['Do transformer models need stemming or lemmatization?', ['Transformer models usually do not need them.', 'Their subword tokenizers and context already handle different word forms.', 'Removing word endings can even lose useful information.']]],
'Spell Correction': [
['How does a basic spell corrector work?', ['It finds candidate words that are within a small edit distance of the misspelt word.', 'It then chooses the most likely candidate based on word frequency or sentence context.']],
['What is edit distance?', ['Edit distance, also called Levenshtein distance, is the minimum number of insertions, deletions or substitutions needed to change one word into another.', 'For example, changing "kitten" into "sitting" needs 3 edits.']],
['What are the risks of automatic spell correction?', ['It can wrongly change names, product codes and abbreviations.', 'To avoid this, systems use a domain word list and skip IDs and names.']],
['How does context help spell correction?', ['A typo can produce a real but wrong word, such as "lone" instead of "loan".', 'A language model reads the whole sentence and chooses the word that fits best.']]],
'POS Tagging': [
['What is POS tagging?', ['POS tagging is the process of labelling each word with its grammatical role.', 'Common roles include noun, verb, adjective and adverb.']],
['Why is POS tagging useful?', ['It helps lemmatization choose the correct base form of a word.', 'It improves NER, parsing and the extraction of noun phrases.', 'It also resolves ambiguity, because a word like "book" can be a noun or a verb.']],
['How are POS taggers built?', ['Early taggers were rule-based and used hand-written grammar rules.', 'Statistical taggers, such as HMM and CRF, learn patterns from labelled data.', 'Modern taggers, such as those in spaCy, use neural networks for higher accuracy.']],
['What is the Penn Treebank tagset?', ['It is a standard list of POS tags used by many tools.', 'For example, NN means noun, VB means verb, JJ means adjective and RB means adverb.']]],
'Named Entity Recognition (NER)': [
['What is Named Entity Recognition?', ['NER is the task of finding names of real-world things in text and labelling their type.', 'Common types are PERSON, ORG, LOCATION, DATE and MONEY.']],
['What is the BIO tagging scheme?', ['In BIO tagging, B marks the beginning of an entity, I marks a word inside an entity, and O marks a word outside any entity.', 'For example, "New York is big" is tagged as New/B-LOC, York/I-LOC, is/O, big/O.']],
['How do you build NER for your own domain?', ['First, you label example sentences with your own entity types.', 'Then you fine-tune a spaCy or BERT model on those examples.', 'You can also add regex rules for strict formats such as ID numbers.']],
['How is NER evaluated?', ['NER is evaluated with precision, recall and F1 at the entity level.', 'An entity is counted as correct only when both its words and its type match exactly.']],
['What are the common challenges in NER?', ['Some names are ambiguous, for example "Jordan" can be a person or a country.', 'New names that the model has never seen are hard to recognise.', 'Nested entities and different writing styles also reduce accuracy.']]],
'Dependency Parsing and Chunking': [
['What is dependency parsing?', ['Dependency parsing finds the grammatical relations between words in a sentence.', 'It shows the result as a tree, with each word linked to the word it depends on.']],
['What is the difference between dependency and constituency parsing?', ['Dependency parsing links each word directly to its head word.', 'Constituency parsing builds nested phrases, such as noun phrases and verb phrases.']],
['What is chunking?', ['Chunking groups neighbouring words into flat phrases, mainly noun phrases.', 'For example, "the new credit card" becomes one chunk.']],
['Give a practical use of dependency parsing.', ['It can extract relations, such as who did what to whom.', 'In "the service is slow", it shows that "slow" describes "service", which helps aspect-based sentiment analysis.']]],
'Text Similarity (Jaccard, Edit Distance)': [
['What is Jaccard similarity?', ['Jaccard similarity divides the number of common words by the number of unique words in two texts.', 'The formula is |A ∩ B| ÷ |A ∪ B|.', 'It ignores both word order and how often words appear.']],
['When do you use edit distance instead of Jaccard?', ['Edit distance is used for small character differences, such as typos and name spellings.', 'Jaccard similarity is used to compare word overlap between short texts.']],
['What is the main limitation of these measures?', ['They compare words or characters, not meaning.', 'For example, "cheap price" and "low cost" share no words even though they mean the same thing.', 'Embedding-based cosine similarity solves this problem.']],
['Which other similarity measures do you know?', ['Other measures include cosine similarity, Euclidean distance and BM25.', 'Sentence-embedding similarity is used when the meaning of the text matters.']]],
'Sentiment Analysis Mini-Project': [
['How would you build a sentiment analysis system?', ['First, collect and label data as positive, negative or neutral.', 'Next, clean the text and convert it into numbers using TF-IDF or embeddings.', 'Then train a model, starting with logistic regression and moving to a fine-tuned BERT if needed.', 'Finally, evaluate it with precision, recall and F1, then deploy and monitor it.']],
['How do you handle negation and sarcasm?', ['Words like "not" should be kept, and n-grams such as "not good" help capture negation.', 'Context-aware models such as BERT handle negation much better.', 'Sarcasm is still difficult and often needs extra context.']],
['What is aspect-based sentiment analysis?', ['It finds the sentiment for each part of a review separately.', 'For example, "the food is great but the service is slow" is positive for food and negative for service.']],
['How do you handle imbalanced sentiment data?', ['Use the F1 score instead of accuracy for evaluation.', 'Use class weights or resampling during training.', 'Collect more examples of the smaller class when possible.']],
['What is the difference between VADER and an ML model for sentiment?', ['VADER needs no training, is fast and easy to explain, but it misses context.', 'An ML model learns the language of your domain, but it needs labelled training data.']]]
});
