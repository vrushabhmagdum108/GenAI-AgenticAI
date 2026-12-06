/* Coding practice — batch 1: Strings (20) + Numbers (15).
   Each problem: id, cat, lvl (E/M), t (title), q (problem), ex [[input, output]], sig {name, args:[[name,type]], ret},
   tests [[args...], expected], hints, sol {py, java, cs} (the function only), why, big.
   Types: int, str, bool, int[], str[], str[][]  */
window.PRACTICE = (window.PRACTICE || []).concat([
/* ============================ STRINGS ============================ */
{id:'s1',cat:'Strings',lvl:'E',t:'Reverse a String',
 q:'Write a function that returns the given string reversed.',
 ex:[['s = "hello"','"olleh"'],['s = "GenAI"','"IAneG"']],
 sig:{name:'reverse_string',args:[['s','str']],ret:'str'},
 tests:[[['hello'],'olleh'],[['GenAI'],'IAneG'],[['a'],'a'],[[''],''],[['racecar'],'racecar']],
 hints:['Start from the last character and move to the first.','In Python, slicing with a step of -1 reverses a string.'],
 sol:{py:`def reverse_string(s: str) -> str:
    # s[::-1] walks the string from the end to the start
    return s[::-1]`,
 java:`static String reverseString(String s) {
    // StringBuilder has a built-in reverse() method
    return new StringBuilder(s).reverse().toString();
}`,
 cs:`public static string ReverseString(string s)
{
    // Turn the string into a char array, reverse it, build a new string
    char[] chars = s.ToCharArray();
    Array.Reverse(chars);
    return new string(chars);
}`},
 why:'We read the characters from last to first and join them into a new string. Strings cannot be changed in place, so a new string is created.',big:'Time O(n), Space O(n)'},

{id:'s2',cat:'Strings',lvl:'E',t:'Check Palindrome',
 q:'A palindrome reads the same forwards and backwards. Return true if the string is a palindrome (exact match, case-sensitive).',
 ex:[['s = "madam"','true'],['s = "hello"','false']],
 sig:{name:'is_palindrome',args:[['s','str']],ret:'bool'},
 tests:[[['madam'],true],[['hello'],false],[['a'],true],[['abba'],true],[['Abba'],false]],
 hints:['Compare the first and last characters, then move both pointers inward.','If any pair is different, it is not a palindrome.'],
 sol:{py:`def is_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:   # a mismatch means not a palindrome
            return False
        left += 1
        right -= 1
    return True`,
 java:`static boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) return false;  // mismatch
        left++;
        right--;
    }
    return true;
}`,
 cs:`public static bool IsPalindrome(string s)
{
    int left = 0, right = s.Length - 1;
    while (left < right)
    {
        if (s[left] != s[right]) return false;   // mismatch
        left++;
        right--;
    }
    return true;
}`},
 why:'Two pointers start at both ends and move towards the middle. If every pair matches, the string reads the same both ways.',big:'Time O(n), Space O(1)'},

{id:'s3',cat:'Strings',lvl:'E',t:'Valid Palindrome (ignore spaces & symbols)',
 q:'Return true if the string is a palindrome after removing everything that is not a letter or digit and ignoring upper/lower case.',
 ex:[['s = "A man, a plan, a canal: Panama"','true'],['s = "race a car"','false']],
 sig:{name:'is_valid_palindrome',args:[['s','str']],ret:'bool'},
 tests:[[['A man, a plan, a canal: Panama'],true],[['race a car'],false],[[' '],true],[['No lemon, no melon'],true],[['0P'],false]],
 hints:['First keep only letters and digits, and make them lowercase.','Then check if the cleaned string equals its reverse.'],
 sol:{py:`def is_valid_palindrome(s: str) -> bool:
    # keep only letters/digits, all in lowercase
    cleaned = "".join(ch.lower() for ch in s if ch.isalnum())
    return cleaned == cleaned[::-1]`,
 java:`static boolean isValidPalindrome(String s) {
    StringBuilder sb = new StringBuilder();
    for (char ch : s.toCharArray()) {
        if (Character.isLetterOrDigit(ch)) sb.append(Character.toLowerCase(ch));
    }
    String cleaned = sb.toString();
    return cleaned.equals(sb.reverse().toString());
}`,
 cs:`public static bool IsValidPalindrome(string s)
{
    // keep only letters/digits, all in lowercase
    string cleaned = new string(s.Where(char.IsLetterOrDigit).Select(char.ToLower).ToArray());
    string reversed = new string(cleaned.Reverse().ToArray());
    return cleaned == reversed;
}`},
 why:'Cleaning first removes spaces, commas and case differences. After that, it is the same as the normal palindrome check.',big:'Time O(n), Space O(n)'},

{id:'s4',cat:'Strings',lvl:'E',t:'Count Vowels and Consonants',
 q:'Count the vowels (a, e, i, o, u) and consonants in a string. Ignore case, and ignore anything that is not a letter. Return [vowels, consonants].',
 ex:[['s = "Hello World"','[3, 7]'],['s = "AI 2026"','[2, 0]']],
 sig:{name:'count_vowels_consonants',args:[['s','str']],ret:'int[]'},
 tests:[[['Hello World'],[3,7]],[['AI 2026'],[2,0]],[[''],[0,0]],[['xyz'],[0,3]],[['Education'],[5,4]]],
 hints:['Loop over each character and skip it if it is not a letter.','Check if the lowercase letter is in "aeiou".'],
 sol:{py:`def count_vowels_consonants(s: str) -> list[int]:
    vowels = consonants = 0
    for ch in s.lower():
        if not ch.isalpha():      # skip digits, spaces, symbols
            continue
        if ch in "aeiou":
            vowels += 1
        else:
            consonants += 1
    return [vowels, consonants]`,
 java:`static int[] countVowelsConsonants(String s) {
    int vowels = 0, consonants = 0;
    for (char ch : s.toLowerCase().toCharArray()) {
        if (!Character.isLetter(ch)) continue;   // skip non-letters
        if ("aeiou".indexOf(ch) >= 0) vowels++;
        else consonants++;
    }
    return new int[]{vowels, consonants};
}`,
 cs:`public static int[] CountVowelsConsonants(string s)
{
    int vowels = 0, consonants = 0;
    foreach (char ch in s.ToLower())
    {
        if (!char.IsLetter(ch)) continue;   // skip non-letters
        if ("aeiou".Contains(ch)) vowels++;
        else consonants++;
    }
    return new int[] { vowels, consonants };
}`},
 why:'Every letter is either a vowel or a consonant, so one loop with one check is enough. Non-letters are skipped.',big:'Time O(n), Space O(1)'},

{id:'s5',cat:'Strings',lvl:'E',t:'Check Anagram',
 q:'Two words are anagrams if they use exactly the same letters the same number of times. Ignore spaces and case. Return true if a and b are anagrams.',
 ex:[['a = "listen", b = "silent"','true'],['a = "Dormitory", b = "dirty room"','true'],['a = "hello", b = "world"','false']],
 sig:{name:'is_anagram',args:[['a','str'],['b','str']],ret:'bool'},
 tests:[[['listen','silent'],true],[['Dormitory','dirty room'],true],[['hello','world'],false],[['aab','abb'],false],[['',''],true]],
 hints:['Remove spaces and make both strings lowercase.','Sorted letters of anagrams are exactly the same.'],
 sol:{py:`def is_anagram(a: str, b: str) -> bool:
    clean_a = a.replace(" ", "").lower()
    clean_b = b.replace(" ", "").lower()
    return sorted(clean_a) == sorted(clean_b)   # same letters, same counts`,
 java:`static boolean isAnagram(String a, String b) {
    char[] x = a.replace(" ", "").toLowerCase().toCharArray();
    char[] y = b.replace(" ", "").toLowerCase().toCharArray();
    Arrays.sort(x);
    Arrays.sort(y);
    return Arrays.equals(x, y);   // same letters, same counts
}`,
 cs:`public static bool IsAnagram(string a, string b)
{
    var x = a.Replace(" ", "").ToLower().OrderBy(c => c);
    var y = b.Replace(" ", "").ToLower().OrderBy(c => c);
    return x.SequenceEqual(y);   // same letters, same counts
}`},
 why:'If two words have the same letters, sorting puts them in the same order. So we clean both words, sort them and compare.',big:'Time O(n log n), Space O(n)'},

{id:'s6',cat:'Strings',lvl:'E',t:'Character Frequency',
 q:'Count how many times each character appears. Return a list of "char:count" items in the order each character first appears (spaces count too).',
 ex:[['s = "hello"','["h:1", "e:1", "l:2", "o:1"]']],
 sig:{name:'char_frequency',args:[['s','str']],ret:'str[]'},
 tests:[[['hello'],['h:1','e:1','l:2','o:1']],[['aaa'],['a:3']],[[''],[]],[['a b a'],['a:2',' :2','b:1']]],
 hints:['Use a dictionary/map: character → count.','Keep the order of first appearance (Python dict and LinkedHashMap do this).'],
 sol:{py:`def char_frequency(s: str) -> list[str]:
    counts = {}                       # dict keeps insertion order
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    return [f"{ch}:{n}" for ch, n in counts.items()]`,
 java:`static String[] charFrequency(String s) {
    Map<Character, Integer> counts = new LinkedHashMap<>();   // keeps order
    for (char ch : s.toCharArray()) {
        counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    }
    List<String> result = new ArrayList<>();
    for (Map.Entry<Character, Integer> e : counts.entrySet()) {
        result.add(e.getKey() + ":" + e.getValue());
    }
    return result.toArray(new String[0]);
}`,
 cs:`public static string[] CharFrequency(string s)
{
    var order = new List<char>();               // first-appearance order
    var counts = new Dictionary<char, int>();
    foreach (char ch in s)
    {
        if (!counts.ContainsKey(ch)) { counts[ch] = 0; order.Add(ch); }
        counts[ch]++;
    }
    return order.Select(ch => ch + ":" + counts[ch]).ToArray();
}`},
 why:'A dictionary maps each character to its count. One pass over the string fills it, and the insertion order gives the first-appearance order.',big:'Time O(n), Space O(k) for k different characters'},

{id:'s7',cat:'Strings',lvl:'E',t:'First Non-Repeating Character',
 q:'Return the first character that appears only once in the string. If every character repeats, return an empty string "".',
 ex:[['s = "swiss"','"w"'],['s = "aabb"','""']],
 sig:{name:'first_unique_char',args:[['s','str']],ret:'str'},
 tests:[[['swiss'],'w'],[['aabb'],''],[['leetcode'],'l'],[['loveleetcode'],'v'],[['z'],'z']],
 hints:['First count every character.','Then walk the string again and return the first one with count 1.'],
 sol:{py:`def first_unique_char(s: str) -> str:
    counts = {}
    for ch in s:                      # pass 1: count
        counts[ch] = counts.get(ch, 0) + 1
    for ch in s:                      # pass 2: first with count 1
        if counts[ch] == 1:
            return ch
    return ""`,
 java:`static String firstUniqueChar(String s) {
    Map<Character, Integer> counts = new HashMap<>();
    for (char ch : s.toCharArray()) counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    for (char ch : s.toCharArray()) {
        if (counts.get(ch) == 1) return String.valueOf(ch);
    }
    return "";
}`,
 cs:`public static string FirstUniqueChar(string s)
{
    var counts = new Dictionary<char, int>();
    foreach (char ch in s)
        counts[ch] = counts.ContainsKey(ch) ? counts[ch] + 1 : 1;
    foreach (char ch in s)
    {
        if (counts[ch] == 1) return ch.ToString();
    }
    return "";
}`},
 why:'Two passes: the first counts, the second finds the earliest character whose count is 1. Counting first avoids checking the whole string for every character.',big:'Time O(n), Space O(k)'},

{id:'s8',cat:'Strings',lvl:'E',t:'Remove Duplicate Characters',
 q:'Remove repeated characters and keep only the first time each character appears, in the original order.',
 ex:[['s = "programming"','"progamin"'],['s = "aabbcc"','"abc"']],
 sig:{name:'remove_duplicates',args:[['s','str']],ret:'str'},
 tests:[[['programming'],'progamin'],[['aabbcc'],'abc'],[[''],''],[['abc'],'abc'],[['mississippi'],'misp']],
 hints:['Keep a set of characters you have already seen.','Add a character to the result only the first time.'],
 sol:{py:`def remove_duplicates(s: str) -> str:
    seen = set()
    result = []
    for ch in s:
        if ch not in seen:            # first time we meet this character
            seen.add(ch)
            result.append(ch)
    return "".join(result)`,
 java:`static String removeDuplicates(String s) {
    Set<Character> seen = new HashSet<>();
    StringBuilder result = new StringBuilder();
    for (char ch : s.toCharArray()) {
        if (seen.add(ch)) result.append(ch);   // add() is true only the first time
    }
    return result.toString();
}`,
 cs:`public static string RemoveDuplicates(string s)
{
    var seen = new HashSet<char>();
    var result = new System.Text.StringBuilder();
    foreach (char ch in s)
    {
        if (seen.Add(ch)) result.Append(ch);   // Add() is true only the first time
    }
    return result.ToString();
}`},
 why:'A set answers "have I seen this before?" instantly. We keep a character only when it is new, so the order stays the same.',big:'Time O(n), Space O(k)'},

{id:'s9',cat:'Strings',lvl:'E',t:'Reverse Each Word',
 q:'Reverse the letters of every word but keep the words in the same order. Words are separated by single spaces.',
 ex:[['s = "hello world"','"olleh dlrow"']],
 sig:{name:'reverse_each_word',args:[['s','str']],ret:'str'},
 tests:[[['hello world'],'olleh dlrow'],[['I love Python'],'I evol nohtyP'],[['a'],'a'],[[''],'']],
 hints:['Split the sentence into words.','Reverse each word, then join with a space.'],
 sol:{py:`def reverse_each_word(s: str) -> str:
    words = s.split(" ")
    return " ".join(word[::-1] for word in words)`,
 java:`static String reverseEachWord(String s) {
    String[] words = s.split(" ", -1);
    for (int i = 0; i < words.length; i++) {
        words[i] = new StringBuilder(words[i]).reverse().toString();
    }
    return String.join(" ", words);
}`,
 cs:`public static string ReverseEachWord(string s)
{
    var words = s.Split(' ').Select(w => new string(w.Reverse().ToArray()));
    return string.Join(" ", words);
}`},
 why:'Split gives the words, each word is reversed on its own, and join puts the spaces back in the same places.',big:'Time O(n), Space O(n)'},

{id:'s10',cat:'Strings',lvl:'E',t:'Reverse the Order of Words',
 q:'Reverse the order of the words. Remove extra spaces: the result has single spaces and no spaces at the start or end.',
 ex:[['s = "the sky is blue"','"blue is sky the"'],['s = "  hello   world "','"world hello"']],
 sig:{name:'reverse_words',args:[['s','str']],ret:'str'},
 tests:[[['the sky is blue'],'blue is sky the'],[['  hello   world '],'world hello'],[['one'],'one'],[['   '],'']],
 hints:['Split on whitespace so that empty pieces are removed.','Reverse the list of words and join with single spaces.'],
 sol:{py:`def reverse_words(s: str) -> str:
    words = s.split()          # split() with no argument removes extra spaces
    return " ".join(reversed(words))`,
 java:`static String reverseWords(String s) {
    String trimmed = s.trim();
    if (trimmed.isEmpty()) return "";
    List<String> words = Arrays.asList(trimmed.split("\\\\s+"));   // one or more spaces
    Collections.reverse(words);
    return String.join(" ", words);
}`,
 cs:`public static string ReverseWords(string s)
{
    var words = s.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    Array.Reverse(words);
    return string.Join(" ", words);
}`},
 why:'Splitting on whitespace gives a clean list of words. Reversing the list and joining with one space builds the answer.',big:'Time O(n), Space O(n)'},

{id:'s11',cat:'Strings',lvl:'E',t:'Capitalise Each Word',
 q:'Make the first letter of every word uppercase and the other letters lowercase. Words are separated by single spaces.',
 ex:[['s = "hello wORLD"','"Hello World"']],
 sig:{name:'capitalize_words',args:[['s','str']],ret:'str'},
 tests:[[['hello wORLD'],'Hello World'],[['python is fun'],'Python Is Fun'],[['a'],'A'],[[''],'']],
 hints:['Split into words.','For each word: first letter upper + rest lower.'],
 sol:{py:`def capitalize_words(s: str) -> str:
    words = s.split(" ")
    return " ".join(w[:1].upper() + w[1:].lower() for w in words)`,
 java:`static String capitalizeWords(String s) {
    String[] words = s.split(" ", -1);
    for (int i = 0; i < words.length; i++) {
        String w = words[i];
        if (!w.isEmpty()) words[i] = w.substring(0, 1).toUpperCase() + w.substring(1).toLowerCase();
    }
    return String.join(" ", words);
}`,
 cs:`public static string CapitalizeWords(string s)
{
    var words = s.Split(' ').Select(w =>
        w.Length == 0 ? w : char.ToUpper(w[0]) + w.Substring(1).ToLower());
    return string.Join(" ", words);
}`},
 why:'Each word is changed on its own: the first character goes uppercase, the rest lowercase. Empty strings are handled safely.',big:'Time O(n), Space O(n)'},

{id:'s12',cat:'Strings',lvl:'E',t:'Check Only Digits',
 q:'Return true if the string is not empty and contains only the digits 0–9.',
 ex:[['s = "12345"','true'],['s = "12a45"','false']],
 sig:{name:'is_all_digits',args:[['s','str']],ret:'bool'},
 tests:[[['12345'],true],[['12a45'],false],[[''],false],[['0'],true],[[' 12'],false]],
 hints:['An empty string should return false.','Check every character is between "0" and "9".'],
 sol:{py:`def is_all_digits(s: str) -> bool:
    if s == "":
        return False
    for ch in s:
        if ch < "0" or ch > "9":     # not a digit
            return False
    return True`,
 java:`static boolean isAllDigits(String s) {
    if (s.isEmpty()) return false;
    for (char ch : s.toCharArray()) {
        if (ch < '0' || ch > '9') return false;   // not a digit
    }
    return true;
}`,
 cs:`public static bool IsAllDigits(string s)
{
    return s.Length > 0 && s.All(ch => ch >= '0' && ch <= '9');
}`},
 why:'We check every character falls in the range "0" to "9". An empty string has no digits, so it returns false.',big:'Time O(n), Space O(1)'},

{id:'s13',cat:'Strings',lvl:'E',t:'Count Words',
 q:'Count the words in a sentence. Words are separated by one or more spaces; ignore spaces at the start or end.',
 ex:[['s = "I love   Python"','3'],['s = "   "','0']],
 sig:{name:'count_words',args:[['s','str']],ret:'int'},
 tests:[[['I love   Python'],3],[['   '],0],[['hello'],1],[[' a b c '],3]],
 hints:['Split on whitespace and remove empty pieces.','The answer is the number of pieces left.'],
 sol:{py:`def count_words(s: str) -> int:
    return len(s.split())     # split() ignores extra spaces`,
 java:`static int countWords(String s) {
    String trimmed = s.trim();
    if (trimmed.isEmpty()) return 0;
    return trimmed.split("\\\\s+").length;
}`,
 cs:`public static int CountWords(string s)
{
    return s.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
}`},
 why:'Splitting on whitespace and dropping empty pieces leaves only real words, so their count is the answer.',big:'Time O(n), Space O(n)'},

{id:'s14',cat:'Strings',lvl:'E',t:'Longest Common Prefix',
 q:'Return the longest starting part (prefix) shared by all words in the list. Return "" if there is none.',
 ex:[['words = ["flower", "flow", "flight"]','"fl"'],['words = ["dog", "car"]','""']],
 sig:{name:'longest_common_prefix',args:[['words','str[]']],ret:'str'},
 tests:[[[['flower','flow','flight']],'fl'],[[['dog','car']],''],[[['alone']],'alone'],[[['ab','a']],'a'],[[['same','same']],'same']],
 hints:['Start with the first word as the prefix.','Shorten the prefix until every word starts with it.'],
 sol:{py:`def longest_common_prefix(words: list[str]) -> str:
    prefix = words[0]
    for word in words[1:]:
        while not word.startswith(prefix):   # cut one letter at a time
            prefix = prefix[:-1]
    return prefix`,
 java:`static String longestCommonPrefix(String[] words) {
    String prefix = words[0];
    for (int i = 1; i < words.length; i++) {
        while (!words[i].startsWith(prefix)) {
            prefix = prefix.substring(0, prefix.length() - 1);   // cut one letter
        }
    }
    return prefix;
}`,
 cs:`public static string LongestCommonPrefix(string[] words)
{
    string prefix = words[0];
    foreach (string word in words.Skip(1))
    {
        while (!word.StartsWith(prefix))
            prefix = prefix.Substring(0, prefix.Length - 1);   // cut one letter
    }
    return prefix;
}`},
 why:'The answer can never be longer than the first word. We shrink it until every other word starts with it; an empty prefix always matches, so the loop ends.',big:'Time O(n × m), Space O(m) for n words of length m'},

{id:'s15',cat:'Strings',lvl:'E',t:'String Compression',
 q:'Compress runs of the same character as "character + count". Every character gets its count, even if it is 1.',
 ex:[['s = "aaabbc"','"a3b2c1"'],['s = "abc"','"a1b1c1"']],
 sig:{name:'compress',args:[['s','str']],ret:'str'},
 tests:[[['aaabbc'],'a3b2c1'],[['abc'],'a1b1c1'],[[''],''],[['aaaaaaaaaaaa'],'a12'],[['aabaa'],'a2b1a2']],
 hints:['Walk the string and count how long the current run is.','When the character changes, write the character and its count.'],
 sol:{py:`def compress(s: str) -> str:
    result = []
    i = 0
    while i < len(s):
        ch = s[i]
        count = 0
        while i < len(s) and s[i] == ch:   # count this run
            count += 1
            i += 1
        result.append(ch + str(count))
    return "".join(result)`,
 java:`static String compress(String s) {
    StringBuilder result = new StringBuilder();
    int i = 0;
    while (i < s.length()) {
        char ch = s.charAt(i);
        int count = 0;
        while (i < s.length() && s.charAt(i) == ch) { count++; i++; }   // count this run
        result.append(ch).append(count);
    }
    return result.toString();
}`,
 cs:`public static string Compress(string s)
{
    var result = new System.Text.StringBuilder();
    int i = 0;
    while (i < s.Length)
    {
        char ch = s[i];
        int count = 0;
        while (i < s.Length && s[i] == ch) { count++; i++; }   // count this run
        result.Append(ch).Append(count);
    }
    return result.ToString();
}`},
 why:'The inner loop counts how many times the same character repeats in a row. Then we write it once with its count and continue from the next character.',big:'Time O(n), Space O(n)'},

{id:'s16',cat:'Strings',lvl:'M',t:'Valid Parentheses',
 q:'The string contains only ( ) [ ] { }. Return true if every bracket is closed by the same type, in the correct order.',
 ex:[['s = "()[]{}"','true'],['s = "([)]"','false'],['s = "{[]}"','true']],
 sig:{name:'is_valid_brackets',args:[['s','str']],ret:'bool'},
 tests:[[['()[]{}'],true],[['([)]'],false],[['{[]}'],true],[['('],false],[[''],true],[[')('],false]],
 hints:['Use a stack: push opening brackets.','For a closing bracket, the top of the stack must be its matching opening bracket.'],
 sol:{py:`def is_valid_brackets(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)                    # remember the opening bracket
        elif not stack or stack.pop() != pairs[ch]:
            return False                        # wrong or missing opening bracket
    return len(stack) == 0                      # nothing left open`,
 java:`static boolean isValidBrackets(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char ch : s.toCharArray()) {
        if (ch == '(' || ch == '[' || ch == '{') {
            stack.push(ch);                      // remember the opening bracket
        } else {
            if (stack.isEmpty()) return false;
            char open = stack.pop();
            if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{'))
                return false;                    // wrong type
        }
    }
    return stack.isEmpty();                      // nothing left open
}`,
 cs:`public static bool IsValidBrackets(string s)
{
    var pairs = new Dictionary<char, char> { [')'] = '(', [']'] = '[', ['}'] = '{' };
    var stack = new Stack<char>();
    foreach (char ch in s)
    {
        if ("([{".Contains(ch)) stack.Push(ch);              // remember the opening bracket
        else if (stack.Count == 0 || stack.Pop() != pairs[ch]) return false;
    }
    return stack.Count == 0;                                 // nothing left open
}`},
 why:'The last bracket opened must be the first one closed — that is exactly how a stack works (last in, first out). At the end the stack must be empty.',big:'Time O(n), Space O(n)'},

{id:'s17',cat:'Strings',lvl:'E',t:'Longest Word in a Sentence',
 q:'Return the longest word in the sentence (words separated by single spaces). If two words have the same length, return the first one.',
 ex:[['s = "I love programming in Python"','"programming"']],
 sig:{name:'longest_word',args:[['s','str']],ret:'str'},
 tests:[[['I love programming in Python'],'programming'],[['cat dog'],'cat'],[['hello'],'hello'],[['a bb ccc bb'],'ccc']],
 hints:['Split into words.','Keep the longest so far; replace it only when a word is strictly longer.'],
 sol:{py:`def longest_word(s: str) -> str:
    best = ""
    for word in s.split(" "):
        if len(word) > len(best):     # strictly longer keeps the first on ties
            best = word
    return best`,
 java:`static String longestWord(String s) {
    String best = "";
    for (String word : s.split(" ")) {
        if (word.length() > best.length()) best = word;   // strictly longer
    }
    return best;
}`,
 cs:`public static string LongestWord(string s)
{
    string best = "";
    foreach (string word in s.Split(' '))
    {
        if (word.Length > best.Length) best = word;   // strictly longer
    }
    return best;
}`},
 why:'We remember the longest word seen so far. Using "strictly longer" means an equal-length word later does not replace the first one.',big:'Time O(n), Space O(n)'},

{id:'s18',cat:'Strings',lvl:'M',t:'Check String Rotation',
 q:'Return true if b is a rotation of a (letters moved from the front to the back). Example: "waterbottle" → "erbottlewat".',
 ex:[['a = "waterbottle", b = "erbottlewat"','true'],['a = "abc", b = "acb"','false']],
 sig:{name:'is_rotation',args:[['a','str'],['b','str']],ret:'bool'},
 tests:[[['waterbottle','erbottlewat'],true],[['abc','acb'],false],[['abc','abc'],true],[['ab','abab'],false],[['',''],true]],
 hints:['Rotations must have the same length.','Every rotation of a appears inside a + a.'],
 sol:{py:`def is_rotation(a: str, b: str) -> bool:
    # every rotation of a is found inside a + a
    return len(a) == len(b) and b in a + a`,
 java:`static boolean isRotation(String a, String b) {
    // every rotation of a is found inside a + a
    return a.length() == b.length() && (a + a).contains(b);
}`,
 cs:`public static bool IsRotation(string a, string b)
{
    // every rotation of a is found inside a + a
    return a.Length == b.Length && (a + a).Contains(b);
}`},
 why:'Writing a twice ("waterbottlewaterbottle") contains every possible rotation. So b is a rotation if it has the same length and is inside a + a.',big:'Time O(n), Space O(n)'},

{id:'s19',cat:'Strings',lvl:'M',t:'Longest Substring Without Repeating Characters',
 q:'Return the length of the longest part of the string (continuous) that has no repeated character.',
 ex:[['s = "abcabcbb"','3 (because of "abc")'],['s = "bbbbb"','1']],
 sig:{name:'length_of_longest_substring',args:[['s','str']],ret:'int'},
 tests:[[['abcabcbb'],3],[['bbbbb'],1],[['pwwkew'],3],[[''],0],[['abba'],2],[['dvdf'],3]],
 hints:['Use a sliding window with a left and a right pointer.','Remember the last index of each character; when it repeats, move left past it.'],
 sol:{py:`def length_of_longest_substring(s: str) -> int:
    last_seen = {}          # character -> last index
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1      # jump past the repeated character
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best`,
 java:`static int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> lastSeen = new HashMap<>();
    int left = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        char ch = s.charAt(right);
        if (lastSeen.containsKey(ch) && lastSeen.get(ch) >= left) {
            left = lastSeen.get(ch) + 1;      // jump past the repeated character
        }
        lastSeen.put(ch, right);
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
 cs:`public static int LengthOfLongestSubstring(string s)
{
    var lastSeen = new Dictionary<char, int>();
    int left = 0, best = 0;
    for (int right = 0; right < s.Length; right++)
    {
        char ch = s[right];
        if (lastSeen.TryGetValue(ch, out int idx) && idx >= left)
            left = idx + 1;                   // jump past the repeated character
        lastSeen[ch] = right;
        best = Math.Max(best, right - left + 1);
    }
    return best;
}`},
 why:'The window between left and right never contains a repeat. When a character repeats inside the window, left jumps just after its old position. Each character is visited once.',big:'Time O(n), Space O(k)'},

{id:'s20',cat:'Strings',lvl:'M',t:'Group Anagrams',
 q:'Group the words that are anagrams of each other. Return a list of groups (the order of groups and of words inside a group does not matter).',
 ex:[['words = ["eat","tea","tan","ate","nat","bat"]','[["eat","tea","ate"], ["tan","nat"], ["bat"]]']],
 sig:{name:'group_anagrams',args:[['words','str[]']],ret:'str[][]'},cmp:'groups',
 tests:[[[['eat','tea','tan','ate','nat','bat']],[['eat','tea','ate'],['tan','nat'],['bat']]],[[['a']],[['a']]],[[['abc','bca','xyz']],[['abc','bca'],['xyz']]]],
 hints:['Anagrams have the same letters when sorted.','Use the sorted word as a key in a dictionary of lists.'],
 sol:{py:`def group_anagrams(words: list[str]) -> list[list[str]]:
    groups = {}                         # sorted letters -> list of words
    for word in words:
        key = "".join(sorted(word))
        groups.setdefault(key, []).append(word)
    return list(groups.values())`,
 java:`static List<List<String>> groupAnagrams(String[] words) {
    Map<String, List<String>> groups = new LinkedHashMap<>();
    for (String word : words) {
        char[] letters = word.toCharArray();
        Arrays.sort(letters);
        String key = new String(letters);            // sorted letters
        groups.computeIfAbsent(key, k -> new ArrayList<>()).add(word);
    }
    return new ArrayList<>(groups.values());
}`,
 cs:`public static List<List<string>> GroupAnagrams(string[] words)
{
    // words with the same sorted letters end up in the same group
    return words.GroupBy(w => new string(w.OrderBy(c => c).ToArray()))
                .Select(g => g.ToList())
                .ToList();
}`},
 why:'Sorting the letters of a word gives the same key for all its anagrams ("eat", "tea" → "aet"). A dictionary collects the words for each key.',big:'Time O(n × k log k), Space O(n × k)'},

/* ============================ NUMBERS ============================ */
{id:'n1',cat:'Numbers',lvl:'E',t:'Even or Odd',
 q:'Return true if the number is even, false if it is odd.',
 ex:[['n = 4','true'],['n = 7','false']],
 sig:{name:'is_even',args:[['n','int']],ret:'bool'},
 tests:[[[4],true],[[7],false],[[0],true],[[-3],false],[[-8],true]],
 hints:['An even number leaves no remainder when divided by 2.','Use the % (modulo) operator.'],
 sol:{py:`def is_even(n: int) -> bool:
    return n % 2 == 0`,
 java:`static boolean isEven(int n) {
    return n % 2 == 0;
}`,
 cs:`public static bool IsEven(int n)
{
    return n % 2 == 0;
}`},
 why:'n % 2 is the remainder after dividing by 2. It is 0 only for even numbers (this also works for negative numbers).',big:'Time O(1), Space O(1)'},

{id:'n2',cat:'Numbers',lvl:'E',t:'Check Prime Number',
 q:'A prime number is greater than 1 and divisible only by 1 and itself. Return true if n is prime.',
 ex:[['n = 7','true'],['n = 12','false']],
 sig:{name:'is_prime',args:[['n','int']],ret:'bool'},
 tests:[[[7],true],[[12],false],[[1],false],[[2],true],[[97],true],[[0],false],[[49],false]],
 hints:['Numbers below 2 are not prime.','You only need to test divisors up to the square root of n.'],
 sol:{py:`def is_prime(n: int) -> bool:
    if n < 2:
        return False
    i = 2
    while i * i <= n:          # a factor larger than sqrt(n) pairs with a smaller one
        if n % i == 0:
            return False
        i += 1
    return True`,
 java:`static boolean isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; (long) i * i <= n; i++) {   // check up to sqrt(n)
        if (n % i == 0) return false;
    }
    return true;
}`,
 cs:`public static bool IsPrime(int n)
{
    if (n < 2) return false;
    for (int i = 2; (long)i * i <= n; i++)      // check up to sqrt(n)
    {
        if (n % i == 0) return false;
    }
    return true;
}`},
 why:'If n had a factor bigger than its square root, it would also have a matching factor smaller than it. So checking up to the square root is enough.',big:'Time O(√n), Space O(1)'},

{id:'n3',cat:'Numbers',lvl:'E',t:'Prime Numbers in a Range',
 q:'Return all prime numbers between low and high (both included), in increasing order.',
 ex:[['low = 10, high = 30','[11, 13, 17, 19, 23, 29]']],
 sig:{name:'primes_in_range',args:[['low','int'],['high','int']],ret:'int[]'},
 tests:[[[10,30],[11,13,17,19,23,29]],[[1,10],[2,3,5,7]],[[14,16],[]],[[2,2],[2]]],
 hints:['Reuse a prime check for each number.','Loop from low to high and keep the primes.'],
 sol:{py:`def primes_in_range(low: int, high: int) -> list[int]:
    def is_prime(n):
        if n < 2:
            return False
        i = 2
        while i * i <= n:
            if n % i == 0:
                return False
            i += 1
        return True
    return [n for n in range(low, high + 1) if is_prime(n)]`,
 java:`static int[] primesInRange(int low, int high) {
    List<Integer> primes = new ArrayList<>();
    for (int n = Math.max(low, 2); n <= high; n++) {
        boolean prime = true;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) { prime = false; break; }
        }
        if (prime) primes.add(n);
    }
    return primes.stream().mapToInt(Integer::intValue).toArray();
}`,
 cs:`public static int[] PrimesInRange(int low, int high)
{
    var primes = new List<int>();
    for (int n = Math.Max(low, 2); n <= high; n++)
    {
        bool prime = true;
        for (int i = 2; i * i <= n; i++)
        {
            if (n % i == 0) { prime = false; break; }
        }
        if (prime) primes.Add(n);
    }
    return primes.ToArray();
}`},
 why:'We test each number in the range with the square-root prime check and keep only the primes.',big:'Time O(n√n), Space O(k) for k primes'},

{id:'n4',cat:'Numbers',lvl:'E',t:'Factorial',
 q:'Return n! = 1 × 2 × … × n. By definition 0! = 1. (n is between 0 and 12, so the answer fits in an int.)',
 ex:[['n = 5','120'],['n = 0','1']],
 sig:{name:'factorial',args:[['n','int']],ret:'int'},
 tests:[[[5],120],[[0],1],[[1],1],[[10],3628800],[[12],479001600]],
 hints:['Start with result = 1.','Multiply by every number from 2 to n.'],
 sol:{py:`def factorial(n: int) -> int:
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result`,
 java:`static int factorial(int n) {
    int result = 1;
    for (int i = 2; i <= n; i++) result *= i;
    return result;
}`,
 cs:`public static int Factorial(int n)
{
    int result = 1;
    for (int i = 2; i <= n; i++) result *= i;
    return result;
}`},
 why:'We multiply 1 × 2 × … × n in a loop. Starting at 1 makes 0! and 1! equal to 1 automatically.',big:'Time O(n), Space O(1)'},

{id:'n5',cat:'Numbers',lvl:'E',t:'Fibonacci Series',
 q:'Return the first n Fibonacci numbers. The series starts 0, 1 and each next number is the sum of the two before it.',
 ex:[['n = 7','[0, 1, 1, 2, 3, 5, 8]'],['n = 1','[0]']],
 sig:{name:'fibonacci',args:[['n','int']],ret:'int[]'},
 tests:[[[7],[0,1,1,2,3,5,8]],[[1],[0]],[[0],[]],[[2],[0,1]],[[10],[0,1,1,2,3,5,8,13,21,34]]],
 hints:['Keep two variables: the previous two numbers.','Add the current number to the list, then move both forward.'],
 sol:{py:`def fibonacci(n: int) -> list[int]:
    result = []
    a, b = 0, 1
    for _ in range(n):
        result.append(a)
        a, b = b, a + b        # move forward one step
    return result`,
 java:`static int[] fibonacci(int n) {
    int[] result = new int[n];
    int a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        result[i] = a;
        int next = a + b;      // move forward one step
        a = b;
        b = next;
    }
    return result;
}`,
 cs:`public static int[] Fibonacci(int n)
{
    int[] result = new int[n];
    int a = 0, b = 1;
    for (int i = 0; i < n; i++)
    {
        result[i] = a;
        (a, b) = (b, a + b);   // move forward one step
    }
    return result;
}`},
 why:'Only the last two numbers are needed to make the next one, so we keep a and b and update them in each step.',big:'Time O(n), Space O(n) for the result'},

{id:'n6',cat:'Numbers',lvl:'E',t:'Sum of Digits',
 q:'Return the sum of the digits of a non-negative number.',
 ex:[['n = 1234','10'],['n = 0','0']],
 sig:{name:'sum_of_digits',args:[['n','int']],ret:'int'},
 tests:[[[1234],10],[[0],0],[[9],9],[[1005],6],[[99999],45]],
 hints:['n % 10 gives the last digit.','n // 10 (integer division) removes the last digit.'],
 sol:{py:`def sum_of_digits(n: int) -> int:
    total = 0
    while n > 0:
        total += n % 10     # last digit
        n //= 10            # remove the last digit
    return total`,
 java:`static int sumOfDigits(int n) {
    int total = 0;
    while (n > 0) {
        total += n % 10;    // last digit
        n /= 10;            // remove the last digit
    }
    return total;
}`,
 cs:`public static int SumOfDigits(int n)
{
    int total = 0;
    while (n > 0)
    {
        total += n % 10;    // last digit
        n /= 10;            // remove the last digit
    }
    return total;
}`},
 why:'Each loop takes the last digit with % 10 and removes it with division by 10, until nothing is left.',big:'Time O(d) for d digits, Space O(1)'},

{id:'n7',cat:'Numbers',lvl:'E',t:'Reverse a Number',
 q:'Reverse the digits of a non-negative number. Leading zeros disappear (1200 → 21).',
 ex:[['n = 1234','4321'],['n = 1200','21']],
 sig:{name:'reverse_number',args:[['n','int']],ret:'int'},
 tests:[[[1234],4321],[[1200],21],[[0],0],[[7],7],[[100001],100001]],
 hints:['Take the last digit with % 10.','Build the result: result = result * 10 + digit.'],
 sol:{py:`def reverse_number(n: int) -> int:
    result = 0
    while n > 0:
        result = result * 10 + n % 10   # shift left and add the last digit
        n //= 10
    return result`,
 java:`static int reverseNumber(int n) {
    int result = 0;
    while (n > 0) {
        result = result * 10 + n % 10;   // shift left and add the last digit
        n /= 10;
    }
    return result;
}`,
 cs:`public static int ReverseNumber(int n)
{
    int result = 0;
    while (n > 0)
    {
        result = result * 10 + n % 10;   // shift left and add the last digit
        n /= 10;
    }
    return result;
}`},
 why:'Multiplying the result by 10 makes room for the next digit, which we take from the end of n. Zeros at the end of n become leading zeros and vanish.',big:'Time O(d), Space O(1)'},

{id:'n8',cat:'Numbers',lvl:'E',t:'Palindrome Number',
 q:'Return true if the number reads the same backwards. Negative numbers are not palindromes.',
 ex:[['n = 121','true'],['n = -121','false'],['n = 123','false']],
 sig:{name:'is_palindrome_number',args:[['n','int']],ret:'bool'},
 tests:[[[121],true],[[-121],false],[[123],false],[[0],true],[[1221],true],[[10],false]],
 hints:['Negative numbers return false.','Reverse the number and compare with the original.'],
 sol:{py:`def is_palindrome_number(n: int) -> bool:
    if n < 0:
        return False
    original, reversed_n = n, 0
    while n > 0:
        reversed_n = reversed_n * 10 + n % 10
        n //= 10
    return original == reversed_n`,
 java:`static boolean isPalindromeNumber(int n) {
    if (n < 0) return false;
    int original = n, reversed = 0;
    while (n > 0) {
        reversed = reversed * 10 + n % 10;
        n /= 10;
    }
    return original == reversed;
}`,
 cs:`public static bool IsPalindromeNumber(int n)
{
    if (n < 0) return false;
    int original = n, reversed = 0;
    while (n > 0)
    {
        reversed = reversed * 10 + n % 10;
        n /= 10;
    }
    return original == reversed;
}`},
 why:'A palindrome number equals its own reverse. We reverse it with % and / and compare.',big:'Time O(d), Space O(1)'},

{id:'n9',cat:'Numbers',lvl:'E',t:'Armstrong Number',
 q:'An Armstrong number equals the sum of its digits each raised to the power of the number of digits. Example: 153 = 1³ + 5³ + 3³. Return true if n is one.',
 ex:[['n = 153','true'],['n = 123','false']],
 sig:{name:'is_armstrong',args:[['n','int']],ret:'bool'},
 tests:[[[153],true],[[123],false],[[9474],true],[[0],true],[[10],false],[[370],true]],
 hints:['First count the digits (k).','Add each digit to the power k and compare with n.'],
 sol:{py:`def is_armstrong(n: int) -> bool:
    digits = str(n)
    k = len(digits)                       # number of digits
    total = sum(int(d) ** k for d in digits)
    return total == n`,
 java:`static boolean isArmstrong(int n) {
    String digits = String.valueOf(n);
    int k = digits.length();              // number of digits
    int total = 0;
    for (char d : digits.toCharArray()) {
        total += (int) Math.pow(d - '0', k);
    }
    return total == n;
}`,
 cs:`public static bool IsArmstrong(int n)
{
    string digits = n.ToString();
    int k = digits.Length;                // number of digits
    int total = digits.Sum(d => (int)Math.Pow(d - '0', k));
    return total == n;
}`},
 why:'We count the digits, raise each digit to that power, add them up and compare with the original number.',big:'Time O(d), Space O(d)'},

{id:'n10',cat:'Numbers',lvl:'E',t:'GCD and LCM',
 q:'Return [gcd, lcm] of two positive numbers. GCD = greatest common divisor, LCM = least common multiple.',
 ex:[['a = 12, b = 18','[6, 36]']],
 sig:{name:'gcd_lcm',args:[['a','int'],['b','int']],ret:'int[]'},
 tests:[[[12,18],[6,36]],[[7,5],[1,35]],[[10,10],[10,10]],[[4,6],[2,12]],[[21,6],[3,42]]],
 hints:['Euclid: gcd(a, b) = gcd(b, a % b) until b is 0.','lcm = a × b / gcd.'],
 sol:{py:`def gcd_lcm(a: int, b: int) -> list[int]:
    x, y = a, b
    while y != 0:              # Euclid's algorithm
        x, y = y, x % y
    gcd = x
    lcm = a * b // gcd
    return [gcd, lcm]`,
 java:`static int[] gcdLcm(int a, int b) {
    int x = a, y = b;
    while (y != 0) {           // Euclid's algorithm
        int t = x % y;
        x = y;
        y = t;
    }
    int gcd = x;
    int lcm = a / gcd * b;     // divide first to avoid overflow
    return new int[]{gcd, lcm};
}`,
 cs:`public static int[] GcdLcm(int a, int b)
{
    int x = a, y = b;
    while (y != 0)             // Euclid's algorithm
    {
        (x, y) = (y, x % y);
    }
    int gcd = x;
    int lcm = a / gcd * b;     // divide first to avoid overflow
    return new int[] { gcd, lcm };
}`},
 why:'Euclid\'s algorithm keeps replacing (a, b) with (b, a % b); the last non-zero value is the GCD. The LCM follows from a × b = gcd × lcm.',big:'Time O(log min(a, b)), Space O(1)'},

{id:'n11',cat:'Numbers',lvl:'E',t:'Swap Two Numbers Without a Temp Variable',
 q:'Swap a and b without using a third variable and return [a, b] after the swap.',
 ex:[['a = 5, b = 9','[9, 5]']],
 sig:{name:'swap',args:[['a','int'],['b','int']],ret:'int[]'},
 tests:[[[5,9],[9,5]],[[0,1],[1,0]],[[-3,7],[7,-3]],[[4,4],[4,4]]],
 hints:['Use addition and subtraction: a = a + b, then b = a - b, then a = a - b.','Python can also swap with a, b = b, a.'],
 sol:{py:`def swap(a: int, b: int) -> list[int]:
    a = a + b      # a holds the total
    b = a - b      # total - old b = old a
    a = a - b      # total - old a = old b
    return [a, b]`,
 java:`static int[] swap(int a, int b) {
    a = a + b;     // a holds the total
    b = a - b;     // total - old b = old a
    a = a - b;     // total - old a = old b
    return new int[]{a, b};
}`,
 cs:`public static int[] Swap(int a, int b)
{
    a = a + b;     // a holds the total
    b = a - b;     // total - old b = old a
    a = a - b;     // total - old a = old b
    return new int[] { a, b };
}`},
 why:'a + b stores both values in one number. Subtracting one value from the total gives back the other, so the values change places.',big:'Time O(1), Space O(1)'},

{id:'n12',cat:'Numbers',lvl:'E',t:'Largest of Three Numbers',
 q:'Return the largest of three numbers.',
 ex:[['a = 3, b = 9, c = 5','9']],
 sig:{name:'largest_of_three',args:[['a','int'],['b','int'],['c','int']],ret:'int'},
 tests:[[[3,9,5],9],[[10,2,7],10],[[-1,-5,-3],-1],[[4,4,4],4],[[1,2,3],3]],
 hints:['Assume the first is the largest.','Compare with the other two and update.'],
 sol:{py:`def largest_of_three(a: int, b: int, c: int) -> int:
    largest = a
    if b > largest:
        largest = b
    if c > largest:
        largest = c
    return largest`,
 java:`static int largestOfThree(int a, int b, int c) {
    int largest = a;
    if (b > largest) largest = b;
    if (c > largest) largest = c;
    return largest;
}`,
 cs:`public static int LargestOfThree(int a, int b, int c)
{
    int largest = a;
    if (b > largest) largest = b;
    if (c > largest) largest = c;
    return largest;
}`},
 why:'We keep the biggest value seen so far and compare it with each remaining number.',big:'Time O(1), Space O(1)'},

{id:'n13',cat:'Numbers',lvl:'E',t:'Leap Year',
 q:'A year is a leap year if it is divisible by 4, except years divisible by 100 — unless they are also divisible by 400. Return true for a leap year.',
 ex:[['year = 2024','true'],['year = 1900','false'],['year = 2000','true']],
 sig:{name:'is_leap_year',args:[['year','int']],ret:'bool'},
 tests:[[[2024],true],[[1900],false],[[2000],true],[[2023],false],[[2100],false]],
 hints:['Check 400 first, then 100, then 4.','Or combine: (divisible by 4 and not by 100) or divisible by 400.'],
 sol:{py:`def is_leap_year(year: int) -> bool:
    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0`,
 java:`static boolean isLeapYear(int year) {
    return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
}`,
 cs:`public static bool IsLeapYear(int year)
{
    return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
}`},
 why:'The rule has one exception (centuries) and one exception to the exception (every 400 years). One combined condition covers all cases.',big:'Time O(1), Space O(1)'},

{id:'n14',cat:'Numbers',lvl:'E',t:'Perfect Number',
 q:'A perfect number equals the sum of its divisors excluding itself. Example: 28 = 1 + 2 + 4 + 7 + 14. Return true if n is perfect.',
 ex:[['n = 28','true'],['n = 12','false']],
 sig:{name:'is_perfect',args:[['n','int']],ret:'bool'},
 tests:[[[28],true],[[12],false],[[6],true],[[1],false],[[496],true]],
 hints:['Add every divisor from 1 to n - 1.','Faster: check divisors only up to √n and add both i and n / i.'],
 sol:{py:`def is_perfect(n: int) -> bool:
    if n < 2:
        return False
    total = 1                       # 1 always divides n
    i = 2
    while i * i <= n:
        if n % i == 0:
            total += i
            if i != n // i:         # add the paired divisor once
                total += n // i
        i += 1
    return total == n`,
 java:`static boolean isPerfect(int n) {
    if (n < 2) return false;
    int total = 1;                  // 1 always divides n
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            total += i;
            if (i != n / i) total += n / i;   // paired divisor
        }
    }
    return total == n;
}`,
 cs:`public static bool IsPerfect(int n)
{
    if (n < 2) return false;
    int total = 1;                  // 1 always divides n
    for (int i = 2; i * i <= n; i++)
    {
        if (n % i == 0)
        {
            total += i;
            if (i != n / i) total += n / i;   // paired divisor
        }
    }
    return total == n;
}`},
 why:'Divisors come in pairs (i and n / i), so we only loop to √n and add both. Then we compare the sum with n.',big:'Time O(√n), Space O(1)'},

{id:'n15',cat:'Numbers',lvl:'E',t:'Count Digits',
 q:'Return how many digits the number has. 0 has 1 digit; for negative numbers ignore the minus sign.',
 ex:[['n = 12345','5'],['n = 0','1'],['n = -907','3']],
 sig:{name:'count_digits',args:[['n','int']],ret:'int'},
 tests:[[[12345],5],[[0],1],[[-907],3],[[9],1],[[1000000],7]],
 hints:['0 is a special case with 1 digit.','Keep dividing by 10 and count the steps.'],
 sol:{py:`def count_digits(n: int) -> int:
    n = abs(n)
    if n == 0:
        return 1
    count = 0
    while n > 0:
        n //= 10
        count += 1
    return count`,
 java:`static int countDigits(int n) {
    n = Math.abs(n);
    if (n == 0) return 1;
    int count = 0;
    while (n > 0) {
        n /= 10;
        count++;
    }
    return count;
}`,
 cs:`public static int CountDigits(int n)
{
    n = Math.Abs(n);
    if (n == 0) return 1;
    int count = 0;
    while (n > 0)
    {
        n /= 10;
        count++;
    }
    return count;
}`},
 why:'Each division by 10 removes one digit, so the number of divisions until 0 is the digit count. Zero is handled separately.',big:'Time O(d), Space O(1)'}
]);
