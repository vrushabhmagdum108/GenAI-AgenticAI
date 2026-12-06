/* practice-manual.js — interview-style solutions WITHOUT built-in shortcuts.
   Allowed: loops, if, indexing, length, append/add to a list/set/dict, dict/set lookups, ord/chr, int/str conversion.
   Not used: reverse, sort, sum, min/max, split, join, count, find, lower/upper, slicing tricks, LINQ, streams.
   The earlier short versions are kept as p.alt ("short version using built-ins"). */
(function () {
  const M = {
s1:{py:`def reverse_string(s: str) -> str:
    result = ""
    # walk from the last index down to 0
    for i in range(len(s) - 1, -1, -1):
        result += s[i]
    return result`,
java:`static String reverseString(String s) {
    StringBuilder result = new StringBuilder();
    // walk from the last index down to 0
    for (int i = s.length() - 1; i >= 0; i--) {
        result.append(s.charAt(i));
    }
    return result.toString();
}`,
cs:`public static string ReverseString(string s)
{
    var result = new System.Text.StringBuilder();
    // walk from the last index down to 0
    for (int i = s.Length - 1; i >= 0; i--)
    {
        result.Append(s[i]);
    }
    return result.ToString();
}`},
s3:{py:`def is_valid_palindrome(s: str) -> bool:
    def is_letter_or_digit(ch):
        return ("a" <= ch <= "z") or ("A" <= ch <= "Z") or ("0" <= ch <= "9")

    def to_lower(ch):
        if "A" <= ch <= "Z":
            return chr(ord(ch) + 32)     # 'A' (65) -> 'a' (97)
        return ch

    left, right = 0, len(s) - 1
    while left < right:
        if not is_letter_or_digit(s[left]):      # skip symbols/spaces on the left
            left += 1
        elif not is_letter_or_digit(s[right]):   # skip symbols/spaces on the right
            right -= 1
        else:
            if to_lower(s[left]) != to_lower(s[right]):
                return False
            left += 1
            right -= 1
    return True`,
java:`static boolean isValidPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        char a = s.charAt(left), b = s.charAt(right);
        if (!isLetterOrDigit(a)) left++;            // skip on the left
        else if (!isLetterOrDigit(b)) right--;      // skip on the right
        else {
            if (toLower(a) != toLower(b)) return false;
            left++;
            right--;
        }
    }
    return true;
}

static boolean isLetterOrDigit(char ch) {
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9');
}

static char toLower(char ch) {
    return (ch >= 'A' && ch <= 'Z') ? (char) (ch + 32) : ch;   // 'A' -> 'a'
}`,
cs:`public static bool IsValidPalindrome(string s)
{
    int left = 0, right = s.Length - 1;
    while (left < right)
    {
        char a = s[left], b = s[right];
        if (!IsLetterOrDigit(a)) left++;            // skip on the left
        else if (!IsLetterOrDigit(b)) right--;      // skip on the right
        else
        {
            if (ToLower(a) != ToLower(b)) return false;
            left++;
            right--;
        }
    }
    return true;
}

static bool IsLetterOrDigit(char ch)
{
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9');
}

static char ToLower(char ch)
{
    return (ch >= 'A' && ch <= 'Z') ? (char)(ch + 32) : ch;   // 'A' -> 'a'
}`},
s4:{py:`def count_vowels_consonants(s: str) -> list[int]:
    vowels = consonants = 0
    for ch in s:
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) + 32)            # make it lowercase
        if "a" <= ch <= "z":                  # only letters count
            if ch == "a" or ch == "e" or ch == "i" or ch == "o" or ch == "u":
                vowels += 1
            else:
                consonants += 1
    return [vowels, consonants]`,
java:`static int[] countVowelsConsonants(String s) {
    int vowels = 0, consonants = 0;
    for (int i = 0; i < s.length(); i++) {
        char ch = s.charAt(i);
        if (ch >= 'A' && ch <= 'Z') ch = (char) (ch + 32);   // make it lowercase
        if (ch >= 'a' && ch <= 'z') {                         // only letters count
            if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') vowels++;
            else consonants++;
        }
    }
    return new int[]{vowels, consonants};
}`,
cs:`public static int[] CountVowelsConsonants(string s)
{
    int vowels = 0, consonants = 0;
    foreach (char c in s)
    {
        char ch = c;
        if (ch >= 'A' && ch <= 'Z') ch = (char)(ch + 32);    // make it lowercase
        if (ch >= 'a' && ch <= 'z')                           // only letters count
        {
            if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') vowels++;
            else consonants++;
        }
    }
    return new int[] { vowels, consonants };
}`},
s5:{py:`def is_anagram(a: str, b: str) -> bool:
    counts = {}
    for ch in a:                          # add letters of a
        if ch == " ":
            continue
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) + 32)
        counts[ch] = counts.get(ch, 0) + 1
    for ch in b:                          # remove letters of b
        if ch == " ":
            continue
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) + 32)
        counts[ch] = counts.get(ch, 0) - 1
    for ch in counts:                     # every count must be back to 0
        if counts[ch] != 0:
            return False
    return True`,
java:`static boolean isAnagram(String a, String b) {
    int[] counts = new int[128];                 // one counter per ASCII character
    for (int i = 0; i < a.length(); i++) {
        char ch = a.charAt(i);
        if (ch == ' ') continue;
        if (ch >= 'A' && ch <= 'Z') ch = (char) (ch + 32);
        counts[ch]++;                            // add letters of a
    }
    for (int i = 0; i < b.length(); i++) {
        char ch = b.charAt(i);
        if (ch == ' ') continue;
        if (ch >= 'A' && ch <= 'Z') ch = (char) (ch + 32);
        counts[ch]--;                            // remove letters of b
    }
    for (int c : counts) if (c != 0) return false;   // all must be 0
    return true;
}`,
cs:`public static bool IsAnagram(string a, string b)
{
    int[] counts = new int[128];                 // one counter per ASCII character
    foreach (char c in a)
    {
        char ch = c;
        if (ch == ' ') continue;
        if (ch >= 'A' && ch <= 'Z') ch = (char)(ch + 32);
        counts[ch]++;                            // add letters of a
    }
    foreach (char c in b)
    {
        char ch = c;
        if (ch == ' ') continue;
        if (ch >= 'A' && ch <= 'Z') ch = (char)(ch + 32);
        counts[ch]--;                            // remove letters of b
    }
    foreach (int c in counts) if (c != 0) return false;   // all must be 0
    return true;
}`},
s6:{cs:`public static string[] CharFrequency(string s)
{
    var order = new List<char>();               // first-appearance order
    var counts = new Dictionary<char, int>();
    foreach (char ch in s)
    {
        if (!counts.ContainsKey(ch)) { counts[ch] = 0; order.Add(ch); }
        counts[ch]++;
    }
    string[] result = new string[order.Count];
    for (int i = 0; i < order.Count; i++) result[i] = order[i] + ":" + counts[order[i]];
    return result;
}`},
s8:{py:`def remove_duplicates(s: str) -> str:
    seen = set()
    result = ""
    for ch in s:
        if ch not in seen:            # first time we meet this character
            seen.add(ch)
            result += ch
    return result`},
s9:{py:`def reverse_each_word(s: str) -> str:
    result = ""
    word = ""
    for ch in s + " ":                # extra space flushes the last word
        if ch == " ":
            for i in range(len(word) - 1, -1, -1):   # add the word backwards
                result += word[i]
            result += " "
            word = ""
        else:
            word += ch
    return result[:len(result) - 1]   # drop the extra space we added`,
java:`static String reverseEachWord(String s) {
    StringBuilder result = new StringBuilder();
    int start = 0;
    for (int i = 0; i <= s.length(); i++) {
        if (i == s.length() || s.charAt(i) == ' ') {      // end of a word
            for (int j = i - 1; j >= start; j--) result.append(s.charAt(j));
            if (i < s.length()) result.append(' ');
            start = i + 1;
        }
    }
    return result.toString();
}`,
cs:`public static string ReverseEachWord(string s)
{
    var result = new System.Text.StringBuilder();
    int start = 0;
    for (int i = 0; i <= s.Length; i++)
    {
        if (i == s.Length || s[i] == ' ')                 // end of a word
        {
            for (int j = i - 1; j >= start; j--) result.Append(s[j]);
            if (i < s.Length) result.Append(' ');
            start = i + 1;
        }
    }
    return result.ToString();
}`},
s10:{py:`def reverse_words(s: str) -> str:
    words = []
    word = ""
    for ch in s + " ":                # collect words, skipping extra spaces
        if ch == " ":
            if word != "":
                words.append(word)
                word = ""
        else:
            word += ch
    result = ""
    for i in range(len(words) - 1, -1, -1):   # add words from last to first
        result += words[i]
        if i > 0:
            result += " "
    return result`,
java:`static String reverseWords(String s) {
    List<String> words = new ArrayList<>();
    StringBuilder word = new StringBuilder();
    for (int i = 0; i <= s.length(); i++) {
        if (i == s.length() || s.charAt(i) == ' ') {   // a space ends a word
            if (word.length() > 0) { words.add(word.toString()); word.setLength(0); }
        } else {
            word.append(s.charAt(i));
        }
    }
    StringBuilder result = new StringBuilder();
    for (int i = words.size() - 1; i >= 0; i--) {      // last word first
        result.append(words.get(i));
        if (i > 0) result.append(' ');
    }
    return result.toString();
}`,
cs:`public static string ReverseWords(string s)
{
    var words = new List<string>();
    var word = new System.Text.StringBuilder();
    for (int i = 0; i <= s.Length; i++)
    {
        if (i == s.Length || s[i] == ' ')              // a space ends a word
        {
            if (word.Length > 0) { words.Add(word.ToString()); word.Clear(); }
        }
        else word.Append(s[i]);
    }
    var result = new System.Text.StringBuilder();
    for (int i = words.Count - 1; i >= 0; i--)         // last word first
    {
        result.Append(words[i]);
        if (i > 0) result.Append(' ');
    }
    return result.ToString();
}`},
s11:{py:`def capitalize_words(s: str) -> str:
    result = ""
    new_word = True                      # the next letter starts a word
    for ch in s:
        if ch == " ":
            result += ch
            new_word = True
        elif new_word:
            if "a" <= ch <= "z":
                ch = chr(ord(ch) - 32)   # lowercase -> uppercase
            result += ch
            new_word = False
        else:
            if "A" <= ch <= "Z":
                ch = chr(ord(ch) + 32)   # uppercase -> lowercase
            result += ch
    return result`,
java:`static String capitalizeWords(String s) {
    StringBuilder result = new StringBuilder();
    boolean newWord = true;                       // the next letter starts a word
    for (int i = 0; i < s.length(); i++) {
        char ch = s.charAt(i);
        if (ch == ' ') { result.append(ch); newWord = true; }
        else if (newWord) {
            if (ch >= 'a' && ch <= 'z') ch = (char) (ch - 32);   // to uppercase
            result.append(ch);
            newWord = false;
        } else {
            if (ch >= 'A' && ch <= 'Z') ch = (char) (ch + 32);   // to lowercase
            result.append(ch);
        }
    }
    return result.toString();
}`,
cs:`public static string CapitalizeWords(string s)
{
    var result = new System.Text.StringBuilder();
    bool newWord = true;                          // the next letter starts a word
    foreach (char c in s)
    {
        char ch = c;
        if (ch == ' ') { result.Append(ch); newWord = true; }
        else if (newWord)
        {
            if (ch >= 'a' && ch <= 'z') ch = (char)(ch - 32);    // to uppercase
            result.Append(ch);
            newWord = false;
        }
        else
        {
            if (ch >= 'A' && ch <= 'Z') ch = (char)(ch + 32);    // to lowercase
            result.Append(ch);
        }
    }
    return result.ToString();
}`},
s12:{cs:`public static bool IsAllDigits(string s)
{
    if (s.Length == 0) return false;
    foreach (char ch in s)
    {
        if (ch < '0' || ch > '9') return false;   // not a digit
    }
    return true;
}`},
s13:{py:`def count_words(s: str) -> int:
    count = 0
    in_word = False
    for ch in s:
        if ch == " ":
            in_word = False
        elif not in_word:             # a letter right after a space starts a word
            count += 1
            in_word = True
    return count`,
java:`static int countWords(String s) {
    int count = 0;
    boolean inWord = false;
    for (int i = 0; i < s.length(); i++) {
        if (s.charAt(i) == ' ') inWord = false;
        else if (!inWord) { count++; inWord = true; }   // a new word starts
    }
    return count;
}`,
cs:`public static int CountWords(string s)
{
    int count = 0;
    bool inWord = false;
    foreach (char ch in s)
    {
        if (ch == ' ') inWord = false;
        else if (!inWord) { count++; inWord = true; }   // a new word starts
    }
    return count;
}`},
s14:{py:`def longest_common_prefix(words: list[str]) -> str:
    prefix = ""
    i = 0
    while True:
        if i >= len(words[0]):
            return prefix
        ch = words[0][i]
        for w in words:                       # every word must have the same char at i
            if i >= len(w) or w[i] != ch:
                return prefix
        prefix += ch
        i += 1`,
java:`static String longestCommonPrefix(String[] words) {
    StringBuilder prefix = new StringBuilder();
    for (int i = 0; i < words[0].length(); i++) {
        char ch = words[0].charAt(i);
        for (String w : words) {                  // every word needs the same char at i
            if (i >= w.length() || w.charAt(i) != ch) return prefix.toString();
        }
        prefix.append(ch);
    }
    return prefix.toString();
}`,
cs:`public static string LongestCommonPrefix(string[] words)
{
    var prefix = new System.Text.StringBuilder();
    for (int i = 0; i < words[0].Length; i++)
    {
        char ch = words[0][i];
        foreach (string w in words)               // every word needs the same char at i
        {
            if (i >= w.Length || w[i] != ch) return prefix.ToString();
        }
        prefix.Append(ch);
    }
    return prefix.ToString();
}`},
s15:{py:`def compress(s: str) -> str:
    result = ""
    i = 0
    while i < len(s):
        ch = s[i]
        count = 0
        while i < len(s) and s[i] == ch:   # count this run
            count += 1
            i += 1
        result += ch + str(count)
    return result`},
s16:{cs:`public static bool IsValidBrackets(string s)
{
    var stack = new Stack<char>();
    foreach (char ch in s)
    {
        if (ch == '(' || ch == '[' || ch == '{')
        {
            stack.Push(ch);                       // remember the opening bracket
        }
        else
        {
            if (stack.Count == 0) return false;
            char open = stack.Pop();
            if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{'))
                return false;                     // wrong type
        }
    }
    return stack.Count == 0;                      // nothing left open
}`},
s17:{py:`def longest_word(s: str) -> str:
    best = ""
    word = ""
    for ch in s + " ":                 # extra space ends the last word
        if ch == " ":
            if len(word) > len(best):  # strictly longer keeps the first on ties
                best = word
            word = ""
        else:
            word += ch
    return best`,
java:`static String longestWord(String s) {
    String best = "";
    StringBuilder word = new StringBuilder();
    for (int i = 0; i <= s.length(); i++) {
        if (i == s.length() || s.charAt(i) == ' ') {   // end of a word
            if (word.length() > best.length()) best = word.toString();
            word.setLength(0);
        } else {
            word.append(s.charAt(i));
        }
    }
    return best;
}`,
cs:`public static string LongestWord(string s)
{
    string best = "";
    var word = new System.Text.StringBuilder();
    for (int i = 0; i <= s.Length; i++)
    {
        if (i == s.Length || s[i] == ' ')               // end of a word
        {
            if (word.Length > best.Length) best = word.ToString();
            word.Clear();
        }
        else word.Append(s[i]);
    }
    return best;
}`},
s18:{py:`def is_rotation(a: str, b: str) -> bool:
    n = len(a)
    if n != len(b):
        return False
    if n == 0:
        return True
    for start in range(n):              # try every starting point in a
        match = True
        for k in range(n):
            if a[(start + k) % n] != b[k]:
                match = False
                break
        if match:
            return True
    return False`,
java:`static boolean isRotation(String a, String b) {
    int n = a.length();
    if (n != b.length()) return false;
    if (n == 0) return true;
    for (int start = 0; start < n; start++) {          // try every starting point
        int k = 0;
        while (k < n && a.charAt((start + k) % n) == b.charAt(k)) k++;
        if (k == n) return true;                       // all characters matched
    }
    return false;
}`,
cs:`public static bool IsRotation(string a, string b)
{
    int n = a.Length;
    if (n != b.Length) return false;
    if (n == 0) return true;
    for (int start = 0; start < n; start++)            // try every starting point
    {
        int k = 0;
        while (k < n && a[(start + k) % n] == b[k]) k++;
        if (k == n) return true;                       // all characters matched
    }
    return false;
}`},
s19:{py:`def length_of_longest_substring(s: str) -> int:
    last_seen = {}          # character -> last index
    left = 0
    best = 0
    for right in range(len(s)):
        ch = s[right]
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1      # jump past the repeated character
        last_seen[ch] = right
        if right - left + 1 > best:
            best = right - left + 1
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
        if (right - left + 1 > best) best = right - left + 1;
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
        if (lastSeen.ContainsKey(ch) && lastSeen[ch] >= left)
            left = lastSeen[ch] + 1;          // jump past the repeated character
        lastSeen[ch] = right;
        if (right - left + 1 > best) best = right - left + 1;
    }
    return best;
}`},
s20:{py:`def group_anagrams(words: list[str]) -> list[list[str]]:
    groups = {}                             # key -> list of words
    order = []                              # keys in first-seen order
    for w in words:
        counts = [0] * 26                   # how many a..z the word has
        for ch in w:
            counts[ord(ch) - ord("a")] += 1
        key = ""
        for c in counts:                    # e.g. "1,0,0,...": same for all anagrams
            key += str(c) + ","
        if key not in groups:
            groups[key] = []
            order.append(key)
        groups[key].append(w)
    result = []
    for key in order:
        result.append(groups[key])
    return result`,
java:`static List<List<String>> groupAnagrams(String[] words) {
    Map<String, List<String>> groups = new HashMap<>();
    List<String> order = new ArrayList<>();
    for (String w : words) {
        int[] counts = new int[26];                 // how many a..z the word has
        for (int i = 0; i < w.length(); i++) counts[w.charAt(i) - 'a']++;
        StringBuilder key = new StringBuilder();
        for (int c : counts) key.append(c).append(',');   // same for all anagrams
        String k = key.toString();
        if (!groups.containsKey(k)) { groups.put(k, new ArrayList<>()); order.add(k); }
        groups.get(k).add(w);
    }
    List<List<String>> result = new ArrayList<>();
    for (String k : order) result.add(groups.get(k));
    return result;
}`,
cs:`public static List<List<string>> GroupAnagrams(string[] words)
{
    var groups = new Dictionary<string, List<string>>();
    var order = new List<string>();
    foreach (string w in words)
    {
        int[] counts = new int[26];                 // how many a..z the word has
        foreach (char ch in w) counts[ch - 'a']++;
        var key = new System.Text.StringBuilder();
        foreach (int c in counts) key.Append(c).Append(',');   // same for all anagrams
        string k = key.ToString();
        if (!groups.ContainsKey(k)) { groups[k] = new List<string>(); order.Add(k); }
        groups[k].Add(w);
    }
    var result = new List<List<string>>();
    foreach (string k in order) result.Add(groups[k]);
    return result;
}`},
n3:{java:`static int[] primesInRange(int low, int high) {
    int[] temp = new int[high - low + 1 > 0 ? high - low + 1 : 0];
    int count = 0;
    for (int n = low; n <= high; n++) {
        if (n < 2) continue;
        boolean prime = true;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) { prime = false; break; }
        }
        if (prime) temp[count++] = n;
    }
    int[] result = new int[count];                 // copy only the primes found
    for (int i = 0; i < count; i++) result[i] = temp[i];
    return result;
}`,
cs:`public static int[] PrimesInRange(int low, int high)
{
    var primes = new List<int>();
    for (int n = low; n <= high; n++)
    {
        if (n < 2) continue;
        bool prime = true;
        for (int i = 2; i * i <= n; i++)
        {
            if (n % i == 0) { prime = false; break; }
        }
        if (prime) primes.Add(n);
    }
    return primes.ToArray();
}`},
n9:{py:`def is_armstrong(n: int) -> bool:
    # 1) count the digits
    k, temp = 0, n
    while True:
        k += 1
        temp //= 10
        if temp == 0:
            break
    # 2) add each digit to the power k
    total, temp = 0, n
    while temp > 0:
        digit = temp % 10
        power = 1
        for _ in range(k):
            power *= digit
        total += power
        temp //= 10
    return total == n`,
java:`static boolean isArmstrong(int n) {
    int k = 0, temp = n;
    do { k++; temp /= 10; } while (temp > 0);      // 1) count the digits
    int total = 0;
    temp = n;
    while (temp > 0) {                               // 2) digit to the power k
        int digit = temp % 10, power = 1;
        for (int i = 0; i < k; i++) power *= digit;
        total += power;
        temp /= 10;
    }
    return total == n;
}`,
cs:`public static bool IsArmstrong(int n)
{
    int k = 0, temp = n;
    do { k++; temp /= 10; } while (temp > 0);       // 1) count the digits
    int total = 0;
    temp = n;
    while (temp > 0)                                  // 2) digit to the power k
    {
        int digit = temp % 10, power = 1;
        for (int i = 0; i < k; i++) power *= digit;
        total += power;
        temp /= 10;
    }
    return total == n;
}`},
n15:{py:`def count_digits(n: int) -> int:
    if n < 0:
        n = -n                  # ignore the minus sign
    count = 0
    while True:
        count += 1
        n //= 10
        if n == 0:              # 0 itself counts as 1 digit
            break
    return count`,
java:`static int countDigits(int n) {
    if (n < 0) n = -n;          // ignore the minus sign
    int count = 0;
    do {
        count++;
        n /= 10;
    } while (n != 0);           // 0 itself counts as 1 digit
    return count;
}`,
cs:`public static int CountDigits(int n)
{
    if (n < 0) n = -n;          // ignore the minus sign
    int count = 0;
    do
    {
        count++;
        n /= 10;
    } while (n != 0);           // 0 itself counts as 1 digit
    return count;
}`},
l1:{py:`def min_max(nums: list[int]) -> list[int]:
    smallest = largest = nums[0]
    for i in range(1, len(nums)):
        if nums[i] < smallest:
            smallest = nums[i]
        if nums[i] > largest:
            largest = nums[i]
    return [smallest, largest]`},
l5:{java:`static int[] uniqueInOrder(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    int[] temp = new int[nums.length];
    int count = 0;
    for (int x : nums) {
        if (!seen.contains(x)) {     // first time we see x
            seen.add(x);
            temp[count++] = x;
        }
    }
    int[] result = new int[count];
    for (int i = 0; i < count; i++) result[i] = temp[i];
    return result;
}`},
l7:{py:`def missing_number(nums: list[int]) -> int:
    n = len(nums) + 1                  # one number is missing
    expected = n * (n + 1) // 2        # sum of 1..n
    actual = 0
    for x in nums:
        actual += x
    return expected - actual`},
l8:{py:`def find_duplicates(nums: list[int]) -> list[int]:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    dups = []
    for x in counts:
        if counts[x] > 1:
            dups.append(x)
    # insertion sort (small list)
    for i in range(1, len(dups)):
        key = dups[i]
        j = i - 1
        while j >= 0 and dups[j] > key:
            dups[j + 1] = dups[j]
            j -= 1
        dups[j + 1] = key
    return dups`,
java:`static int[] findDuplicates(int[] nums) {
    Map<Integer, Integer> counts = new HashMap<>();
    for (int x : nums) counts.put(x, counts.getOrDefault(x, 0) + 1);
    List<Integer> dups = new ArrayList<>();
    for (int x : counts.keySet()) if (counts.get(x) > 1) dups.add(x);
    int[] result = new int[dups.size()];
    for (int i = 0; i < result.length; i++) result[i] = dups.get(i);
    for (int i = 1; i < result.length; i++) {      // insertion sort
        int key = result[i], j = i - 1;
        while (j >= 0 && result[j] > key) { result[j + 1] = result[j]; j--; }
        result[j + 1] = key;
    }
    return result;
}`,
cs:`public static int[] FindDuplicates(int[] nums)
{
    var counts = new Dictionary<int, int>();
    foreach (int x in nums) counts[x] = counts.ContainsKey(x) ? counts[x] + 1 : 1;
    var dups = new List<int>();
    foreach (var kv in counts) if (kv.Value > 1) dups.Add(kv.Key);
    int[] result = dups.ToArray();
    for (int i = 1; i < result.Length; i++)        // insertion sort
    {
        int key = result[i], j = i - 1;
        while (j >= 0 && result[j] > key) { result[j + 1] = result[j]; j--; }
        result[j + 1] = key;
    }
    return result;
}`},
l10:{py:`def rotate_right(nums: list[int], k: int) -> list[int]:
    n = len(nums)
    if n == 0:
        return nums
    k = k % n                          # rotating n times changes nothing
    result = [0] * n
    for i in range(n):
        result[(i + k) % n] = nums[i]  # each item moves k places right
    return result`},
l12:{py:`def merge_sorted(a: list[int], b: list[int]) -> list[int]:
    i = j = 0
    result = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    while i < len(a):                 # leftovers from a
        result.append(a[i])
        i += 1
    while j < len(b):                 # leftovers from b
        result.append(b[j])
        j += 1
    return result`},
l13:{py:`def intersection_union(a: list[int], b: list[int]) -> list[list[int]]:
    in_a, in_b = {}, {}
    for x in a:
        in_a[x] = True
    for x in b:
        in_b[x] = True
    inter, union = [], []
    for x in in_a:
        union.append(x)
        if x in in_b:
            inter.append(x)            # in both lists
    for x in in_b:
        if x not in in_a:
            union.append(x)            # only in b

    def insertion_sort(arr):
        for i in range(1, len(arr)):
            key, j = arr[i], i - 1
            while j >= 0 and arr[j] > key:
                arr[j + 1] = arr[j]
                j -= 1
            arr[j + 1] = key
        return arr

    return [insertion_sort(inter), insertion_sort(union)]`,
java:`static int[][] intersectionUnion(int[] a, int[] b) {
    Set<Integer> inA = new HashSet<>(), inB = new HashSet<>();
    for (int x : a) inA.add(x);
    for (int x : b) inB.add(x);
    List<Integer> inter = new ArrayList<>(), union = new ArrayList<>();
    for (int x : inA) { union.add(x); if (inB.contains(x)) inter.add(x); }
    for (int x : inB) if (!inA.contains(x)) union.add(x);
    return new int[][]{ sorted(inter), sorted(union) };
}

static int[] sorted(List<Integer> list) {            // copy + insertion sort
    int[] arr = new int[list.size()];
    for (int i = 0; i < arr.length; i++) arr[i] = list.get(i);
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
        arr[j + 1] = key;
    }
    return arr;
}`,
cs:`public static int[][] IntersectionUnion(int[] a, int[] b)
{
    var inA = new HashSet<int>(); var inB = new HashSet<int>();
    foreach (int x in a) inA.Add(x);
    foreach (int x in b) inB.Add(x);
    var inter = new List<int>(); var union = new List<int>();
    foreach (int x in inA) { union.Add(x); if (inB.Contains(x)) inter.Add(x); }
    foreach (int x in inB) if (!inA.Contains(x)) union.Add(x);
    return new int[][] { Sorted(inter), Sorted(union) };
}

static int[] Sorted(List<int> list)                  // copy + insertion sort
{
    int[] arr = list.ToArray();
    for (int i = 1; i < arr.Length; i++)
    {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
        arr[j + 1] = key;
    }
    return arr;
}`},
l16:{java:`static int[] flatten(int[][] lists) {
    int total = 0;
    for (int[] inner : lists) total += inner.length;   // final size
    int[] result = new int[total];
    int k = 0;
    for (int[] inner : lists) {
        for (int x : inner) result[k++] = x;
    }
    return result;
}`,
cs:`public static int[] Flatten(int[][] lists)
{
    int total = 0;
    foreach (int[] inner in lists) total += inner.Length;   // final size
    int[] result = new int[total];
    int k = 0;
    foreach (int[] inner in lists)
    {
        foreach (int x in inner) result[k++] = x;
    }
    return result;
}`},
l17:{py:`def chunk_list(nums: list[int], size: int) -> list[list[int]]:
    result = []
    chunk = []
    for x in nums:
        chunk.append(x)
        if len(chunk) == size:       # chunk is full
            result.append(chunk)
            chunk = []
    if chunk:                        # last, smaller chunk
        result.append(chunk)
    return result`,
java:`static int[][] chunkList(int[] nums, int size) {
    int count = (nums.length + size - 1) / size;   // number of chunks (round up)
    int[][] result = new int[count][];
    for (int c = 0; c < count; c++) {
        int start = c * size;
        int end = start + size < nums.length ? start + size : nums.length;
        result[c] = new int[end - start];
        for (int i = start; i < end; i++) result[c][i - start] = nums[i];
    }
    return result;
}`,
cs:`public static int[][] ChunkList(int[] nums, int size)
{
    int count = (nums.Length + size - 1) / size;   // number of chunks (round up)
    int[][] result = new int[count][];
    for (int c = 0; c < count; c++)
    {
        int start = c * size;
        int end = start + size < nums.Length ? start + size : nums.Length;
        result[c] = new int[end - start];
        for (int i = start; i < end; i++) result[c][i - start] = nums[i];
    }
    return result;
}`},
l19:{py:`def max_subarray_sum(nums: list[int]) -> int:
    current = best = nums[0]
    for i in range(1, len(nums)):
        x = nums[i]
        if current + x > x:
            current = current + x      # extending helps
        else:
            current = x                # start again at x
        if current > best:
            best = current
    return best`,
java:`static int maxSubarraySum(int[] nums) {
    int current = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        int x = nums[i];
        current = (current + x > x) ? current + x : x;   // extend or start again
        if (current > best) best = current;
    }
    return best;
}`,
cs:`public static int MaxSubarraySum(int[] nums)
{
    int current = nums[0], best = nums[0];
    for (int i = 1; i < nums.Length; i++)
    {
        int x = nums[i];
        current = (current + x > x) ? current + x : x;   // extend or start again
        if (current > best) best = current;
    }
    return best;
}`},
l20:{py:`def leaders(nums: list[int]) -> list[int]:
    found = []
    max_right = None
    for i in range(len(nums) - 1, -1, -1):     # right to left
        if max_right is None or nums[i] > max_right:
            found.append(nums[i])
            max_right = nums[i]
    result = []
    for i in range(len(found) - 1, -1, -1):    # back to original order
        result.append(found[i])
    return result`,
java:`static int[] leaders(int[] nums) {
    int[] temp = new int[nums.length];
    int count = 0;
    int maxRight = Integer.MIN_VALUE;
    for (int i = nums.length - 1; i >= 0; i--) {    // right to left
        if (nums[i] > maxRight) {
            temp[count++] = nums[i];
            maxRight = nums[i];
        }
    }
    int[] result = new int[count];
    for (int i = 0; i < count; i++) result[i] = temp[count - 1 - i];   // original order
    return result;
}`},
l21:{java:`static int[] separateEvenOdd(int[] nums) {
    int[] result = new int[nums.length];
    int k = 0;
    for (int x : nums) if (x % 2 == 0) result[k++] = x;   // evens first
    for (int x : nums) if (x % 2 != 0) result[k++] = x;   // then odds
    return result;
}`,
cs:`public static int[] SeparateEvenOdd(int[] nums)
{
    int[] result = new int[nums.Length];
    int k = 0;
    foreach (int x in nums) if (x % 2 == 0) result[k++] = x;   // evens first
    foreach (int x in nums) if (x % 2 != 0) result[k++] = x;   // then odds
    return result;
}`},
d1:{py:`def word_frequency(s: str) -> list[str]:
    counts = {}
    word = ""
    for ch in s + " ":                     # extra space ends the last word
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) + 32)         # lowercase
        if ch == " ":
            if word != "":
                counts[word] = counts.get(word, 0) + 1
                word = ""
        else:
            word += ch
    result = []
    for w in counts:                       # dict keeps first-seen order
        result.append(w + ":" + str(counts[w]))
    return result`,
java:`static String[] wordFrequency(String s) {
    Map<String, Integer> counts = new LinkedHashMap<>();   // keeps first-seen order
    StringBuilder word = new StringBuilder();
    for (int i = 0; i <= s.length(); i++) {
        char ch = i < s.length() ? s.charAt(i) : ' ';
        if (ch >= 'A' && ch <= 'Z') ch = (char) (ch + 32);  // lowercase
        if (ch == ' ') {
            if (word.length() > 0) {
                String w = word.toString();
                counts.put(w, counts.getOrDefault(w, 0) + 1);
                word.setLength(0);
            }
        } else word.append(ch);
    }
    String[] result = new String[counts.size()];
    int k = 0;
    for (Map.Entry<String, Integer> e : counts.entrySet()) result[k++] = e.getKey() + ":" + e.getValue();
    return result;
}`,
cs:`public static string[] WordFrequency(string s)
{
    var order = new List<string>();
    var counts = new Dictionary<string, int>();
    var word = new System.Text.StringBuilder();
    for (int i = 0; i <= s.Length; i++)
    {
        char ch = i < s.Length ? s[i] : ' ';
        if (ch >= 'A' && ch <= 'Z') ch = (char)(ch + 32);   // lowercase
        if (ch == ' ')
        {
            if (word.Length > 0)
            {
                string w = word.ToString();
                if (!counts.ContainsKey(w)) { counts[w] = 0; order.Add(w); }
                counts[w]++;
                word.Clear();
            }
        }
        else word.Append(ch);
    }
    string[] result = new string[order.Count];
    for (int i = 0; i < order.Count; i++) result[i] = order[i] + ":" + counts[order[i]];
    return result;
}`},
d2:{cs:`public static int MostCommon(int[] nums)
{
    var counts = new Dictionary<int, int>();
    foreach (int x in nums) counts[x] = counts.ContainsKey(x) ? counts[x] + 1 : 1;
    int best = 0, bestCount = 0;
    foreach (var kv in counts)
    {
        if (kv.Value > bestCount || (kv.Value == bestCount && kv.Key < best))
        {
            best = kv.Key;
            bestCount = kv.Value;
        }
    }
    return best;
}`},
d3:{py:`def merge_dicts(a: list[str], b: list[str]) -> list[str]:
    merged = {}
    for item in a + b:                  # b comes later, so its values win
        i = 0
        while item[i] != ":":           # find the colon
            i += 1
        key, value = item[:i], item[i + 1:]
        merged[key] = value
    keys = []
    for k in merged:
        keys.append(k)
    for i in range(1, len(keys)):       # insertion sort of the keys
        cur, j = keys[i], i - 1
        while j >= 0 and keys[j] > cur:
            keys[j + 1] = keys[j]
            j -= 1
        keys[j + 1] = cur
    result = []
    for k in keys:
        result.append(k + ":" + merged[k])
    return result`,
java:`static String[] mergeDicts(String[] a, String[] b) {
    Map<String, String> merged = new HashMap<>();
    for (String item : a) put(merged, item);
    for (String item : b) put(merged, item);       // b comes later, so it wins
    String[] keys = merged.keySet().toArray(new String[0]);
    for (int i = 1; i < keys.length; i++) {        // insertion sort of the keys
        String cur = keys[i];
        int j = i - 1;
        while (j >= 0 && keys[j].compareTo(cur) > 0) { keys[j + 1] = keys[j]; j--; }
        keys[j + 1] = cur;
    }
    String[] result = new String[keys.length];
    for (int i = 0; i < keys.length; i++) result[i] = keys[i] + ":" + merged.get(keys[i]);
    return result;
}

static void put(Map<String, String> map, String item) {
    int i = 0;
    while (item.charAt(i) != ':') i++;             // find the colon
    map.put(item.substring(0, i), item.substring(i + 1));
}`,
cs:`public static string[] MergeDicts(string[] a, string[] b)
{
    var merged = new Dictionary<string, string>();
    foreach (string item in a) Put(merged, item);
    foreach (string item in b) Put(merged, item);  // b comes later, so it wins
    var keys = new List<string>(merged.Keys);
    for (int i = 1; i < keys.Count; i++)           // insertion sort of the keys
    {
        string cur = keys[i];
        int j = i - 1;
        while (j >= 0 && string.CompareOrdinal(keys[j], cur) > 0) { keys[j + 1] = keys[j]; j--; }
        keys[j + 1] = cur;
    }
    string[] result = new string[keys.Count];
    for (int i = 0; i < keys.Count; i++) result[i] = keys[i] + ":" + merged[keys[i]];
    return result;
}

static void Put(Dictionary<string, string> map, string item)
{
    int i = 0;
    while (item[i] != ':') i++;                    // find the colon
    map[item.Substring(0, i)] = item.Substring(i + 1);
}`},
d4:{py:`def invert_dict(items: list[str]) -> list[str]:
    inverted = {}
    for item in items:
        i = 0
        while item[i] != ":":           # find the colon
            i += 1
        key, value = item[:i], item[i + 1:]
        inverted[value] = key           # swap
    keys = []
    for k in inverted:
        keys.append(k)
    for i in range(1, len(keys)):       # insertion sort of the new keys
        cur, j = keys[i], i - 1
        while j >= 0 and keys[j] > cur:
            keys[j + 1] = keys[j]
            j -= 1
        keys[j + 1] = cur
    result = []
    for k in keys:
        result.append(k + ":" + inverted[k])
    return result`,
java:`static String[] invertDict(String[] items) {
    Map<String, String> inverted = new HashMap<>();
    for (String item : items) {
        int i = 0;
        while (item.charAt(i) != ':') i++;          // find the colon
        inverted.put(item.substring(i + 1), item.substring(0, i));   // swap
    }
    String[] keys = inverted.keySet().toArray(new String[0]);
    for (int i = 1; i < keys.length; i++) {         // insertion sort
        String cur = keys[i];
        int j = i - 1;
        while (j >= 0 && keys[j].compareTo(cur) > 0) { keys[j + 1] = keys[j]; j--; }
        keys[j + 1] = cur;
    }
    String[] result = new String[keys.length];
    for (int i = 0; i < keys.length; i++) result[i] = keys[i] + ":" + inverted.get(keys[i]);
    return result;
}`,
cs:`public static string[] InvertDict(string[] items)
{
    var inverted = new Dictionary<string, string>();
    foreach (string item in items)
    {
        int i = 0;
        while (item[i] != ':') i++;                 // find the colon
        inverted[item.Substring(i + 1)] = item.Substring(0, i);   // swap
    }
    var keys = new List<string>(inverted.Keys);
    for (int i = 1; i < keys.Count; i++)            // insertion sort
    {
        string cur = keys[i];
        int j = i - 1;
        while (j >= 0 && string.CompareOrdinal(keys[j], cur) > 0) { keys[j + 1] = keys[j]; j--; }
        keys[j + 1] = cur;
    }
    string[] result = new string[keys.Count];
    for (int i = 0; i < keys.Count; i++) result[i] = keys[i] + ":" + inverted[keys[i]];
    return result;
}`},
d5:{py:`def sort_by_score(names: list[str], scores: list[int]) -> list[str]:
    order = []
    for i in range(len(names)):
        order.append(i)                  # sort the positions, not the names

    def comes_first(i, j):               # True if i should be before j
        if scores[i] != scores[j]:
            return scores[i] > scores[j] # higher score first
        return names[i] < names[j]       # tie: A to Z

    for a in range(1, len(order)):       # insertion sort
        cur, b = order[a], a - 1
        while b >= 0 and comes_first(cur, order[b]):
            order[b + 1] = order[b]
            b -= 1
        order[b + 1] = cur
    result = []
    for i in order:
        result.append(names[i])
    return result`,
java:`static String[] sortByScore(String[] names, int[] scores) {
    int n = names.length;
    int[] order = new int[n];
    for (int i = 0; i < n; i++) order[i] = i;          // sort positions, not names
    for (int a = 1; a < n; a++) {                     // insertion sort
        int cur = order[a], b = a - 1;
        while (b >= 0 && comesFirst(cur, order[b], names, scores)) { order[b + 1] = order[b]; b--; }
        order[b + 1] = cur;
    }
    String[] result = new String[n];
    for (int i = 0; i < n; i++) result[i] = names[order[i]];
    return result;
}

static boolean comesFirst(int i, int j, String[] names, int[] scores) {
    if (scores[i] != scores[j]) return scores[i] > scores[j];   // higher score first
    return names[i].compareTo(names[j]) < 0;                     // tie: A to Z
}`,
cs:`public static string[] SortByScore(string[] names, int[] scores)
{
    int n = names.Length;
    int[] order = new int[n];
    for (int i = 0; i < n; i++) order[i] = i;          // sort positions, not names
    for (int a = 1; a < n; a++)                       // insertion sort
    {
        int cur = order[a], b = a - 1;
        while (b >= 0 && ComesFirst(cur, order[b], names, scores)) { order[b + 1] = order[b]; b--; }
        order[b + 1] = cur;
    }
    string[] result = new string[n];
    for (int i = 0; i < n; i++) result[i] = names[order[i]];
    return result;
}

static bool ComesFirst(int i, int j, string[] names, int[] scores)
{
    if (scores[i] != scores[j]) return scores[i] > scores[j];          // higher score first
    return string.CompareOrdinal(names[i], names[j]) < 0;              // tie: A to Z
}`},
d6:{py:`def common_elements(a: list[int], b: list[int]) -> list[int]:
    in_b = {}
    for x in b:
        in_b[x] = True
    result = []
    added = {}
    for x in a:
        if x in in_b and x not in added:   # in both lists, not added yet
            result.append(x)
            added[x] = True
    for i in range(1, len(result)):        # insertion sort
        key, j = result[i], i - 1
        while j >= 0 and result[j] > key:
            result[j + 1] = result[j]
            j -= 1
        result[j + 1] = key
    return result`,
java:`static int[] commonElements(int[] a, int[] b) {
    Set<Integer> inB = new HashSet<>(), added = new HashSet<>();
    for (int x : b) inB.add(x);
    int[] temp = new int[a.length];
    int count = 0;
    for (int x : a) {
        if (inB.contains(x) && !added.contains(x)) { temp[count++] = x; added.add(x); }
    }
    int[] result = new int[count];
    for (int i = 0; i < count; i++) result[i] = temp[i];
    for (int i = 1; i < count; i++) {              // insertion sort
        int key = result[i], j = i - 1;
        while (j >= 0 && result[j] > key) { result[j + 1] = result[j]; j--; }
        result[j + 1] = key;
    }
    return result;
}`,
cs:`public static int[] CommonElements(int[] a, int[] b)
{
    var inB = new HashSet<int>(); var added = new HashSet<int>();
    foreach (int x in b) inB.Add(x);
    var list = new List<int>();
    foreach (int x in a)
    {
        if (inB.Contains(x) && !added.Contains(x)) { list.Add(x); added.Add(x); }
    }
    int[] result = list.ToArray();
    for (int i = 1; i < result.Length; i++)        // insertion sort
    {
        int key = result[i], j = i - 1;
        while (j >= 0 && result[j] > key) { result[j + 1] = result[j]; j--; }
        result[j + 1] = key;
    }
    return result;
}`},
d8:{py:`def group_by_first_letter(words: list[str]) -> list[str]:
    groups = {}                            # letter -> "word1,word2"
    for w in words:
        first = w[0]
        if first in groups:
            groups[first] += "," + w
        else:
            groups[first] = w
    letters = []
    for letter in groups:
        letters.append(letter)
    for i in range(1, len(letters)):       # insertion sort of the letters
        cur, j = letters[i], i - 1
        while j >= 0 and letters[j] > cur:
            letters[j + 1] = letters[j]
            j -= 1
        letters[j + 1] = cur
    result = []
    for letter in letters:
        result.append(letter + ":" + groups[letter])
    return result`,
java:`static String[] groupByFirstLetter(String[] words) {
    Map<Character, String> groups = new HashMap<>();   // letter -> "word1,word2"
    for (String w : words) {
        char first = w.charAt(0);
        groups.put(first, groups.containsKey(first) ? groups.get(first) + "," + w : w);
    }
    char[] letters = new char[groups.size()];
    int k = 0;
    for (char c : groups.keySet()) letters[k++] = c;
    for (int i = 1; i < letters.length; i++) {         // insertion sort
        char cur = letters[i];
        int j = i - 1;
        while (j >= 0 && letters[j] > cur) { letters[j + 1] = letters[j]; j--; }
        letters[j + 1] = cur;
    }
    String[] result = new String[letters.length];
    for (int i = 0; i < letters.length; i++) result[i] = letters[i] + ":" + groups.get(letters[i]);
    return result;
}`,
cs:`public static string[] GroupByFirstLetter(string[] words)
{
    var groups = new Dictionary<char, string>();       // letter -> "word1,word2"
    foreach (string w in words)
    {
        char first = w[0];
        groups[first] = groups.ContainsKey(first) ? groups[first] + "," + w : w;
    }
    var letters = new List<char>(groups.Keys);
    for (int i = 1; i < letters.Count; i++)            // insertion sort
    {
        char cur = letters[i];
        int j = i - 1;
        while (j >= 0 && letters[j] > cur) { letters[j + 1] = letters[j]; j--; }
        letters[j + 1] = cur;
    }
    string[] result = new string[letters.Count];
    for (int i = 0; i < letters.Count; i++) result[i] = letters[i] + ":" + groups[letters[i]];
    return result;
}`},
d9:{py:`def count_char_types(s: str) -> list[int]:
    letters = digits = spaces = others = 0
    for ch in s:
        if ("a" <= ch <= "z") or ("A" <= ch <= "Z"):
            letters += 1
        elif "0" <= ch <= "9":
            digits += 1
        elif ch == " ":
            spaces += 1
        else:
            others += 1
    return [letters, digits, spaces, others]`,
java:`static int[] countCharTypes(String s) {
    int letters = 0, digits = 0, spaces = 0, others = 0;
    for (int i = 0; i < s.length(); i++) {
        char ch = s.charAt(i);
        if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) letters++;
        else if (ch >= '0' && ch <= '9') digits++;
        else if (ch == ' ') spaces++;
        else others++;
    }
    return new int[]{letters, digits, spaces, others};
}`,
cs:`public static int[] CountCharTypes(string s)
{
    int letters = 0, digits = 0, spaces = 0, others = 0;
    foreach (char ch in s)
    {
        if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) letters++;
        else if (ch >= '0' && ch <= '9') digits++;
        else if (ch == ' ') spaces++;
        else others++;
    }
    return new int[] { letters, digits, spaces, others };
}`}
  ,d7:{py:`def all_unique(nums: list[int]) -> bool:
    seen = set()
    for x in nums:
        if x in seen:            # met this number before
            return False
        seen.add(x)
    return True`}
  };
  (window.PRACTICE || []).forEach(p => {
    const m = M[p.id]; if (!m) return;
    p.alt = Object.assign({}, p.sol);
    p.sol = Object.assign({}, p.sol, m);
  });
})();
