/* Coding practice — batch 2: Lists / Arrays (22) + Dictionaries / Sets (10). */
window.PRACTICE = (window.PRACTICE || []).concat([
/* ============================ LISTS / ARRAYS ============================ */
{id:'l1',cat:'Lists',lvl:'E',t:'Find Largest and Smallest',
 q:'Return [smallest, largest] of a non-empty list of numbers, without using built-in min/max.',
 ex:[['nums = [4, 9, 1, 7]','[1, 9]']],
 sig:{name:'min_max',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[4,9,1,7]],[1,9]],[[[5]],[5,5]],[[[-3,-8,-1]],[-8,-1]],[[[2,2,2]],[2,2]]],
 hints:['Start with the first number as both smallest and largest.','Update them while you loop over the rest.'],
 sol:{py:`def min_max(nums: list[int]) -> list[int]:
    smallest = largest = nums[0]
    for x in nums[1:]:
        if x < smallest:
            smallest = x
        if x > largest:
            largest = x
    return [smallest, largest]`,
 java:`static int[] minMax(int[] nums) {
    int smallest = nums[0], largest = nums[0];
    for (int x : nums) {
        if (x < smallest) smallest = x;
        if (x > largest) largest = x;
    }
    return new int[]{smallest, largest};
}`,
 cs:`public static int[] MinMax(int[] nums)
{
    int smallest = nums[0], largest = nums[0];
    foreach (int x in nums)
    {
        if (x < smallest) smallest = x;
        if (x > largest) largest = x;
    }
    return new int[] { smallest, largest };
}`},
 why:'One pass keeps the best values seen so far. Starting from the first element avoids guessing a "very big" or "very small" starting number.',big:'Time O(n), Space O(1)'},

{id:'l2',cat:'Lists',lvl:'E',t:'Second Largest Element',
 q:'Return the second largest DIFFERENT number in the list. If it does not exist, return -1.',
 ex:[['nums = [10, 5, 8, 10]','8'],['nums = [7, 7]','-1']],
 sig:{name:'second_largest',args:[['nums','int[]']],ret:'int'},
 tests:[[[[10,5,8,10]],8],[[[7,7]],-1],[[[1,2]],1],[[[5]],-1],[[[3,9,9,4,6]],6]],
 hints:['Keep two variables: first (largest) and second.','When a new largest appears, the old largest becomes second.'],
 sol:{py:`def second_largest(nums: list[int]) -> int:
    first = second = None
    for x in nums:
        if first is None or x > first:
            second = first          # old largest moves down
            first = x
        elif x != first and (second is None or x > second):
            second = x
    return second if second is not None else -1`,
 java:`static int secondLargest(int[] nums) {
    Integer first = null, second = null;
    for (int x : nums) {
        if (first == null || x > first) {
            second = first;          // old largest moves down
            first = x;
        } else if (x != first && (second == null || x > second)) {
            second = x;
        }
    }
    return second != null ? second : -1;
}`,
 cs:`public static int SecondLargest(int[] nums)
{
    int? first = null, second = null;
    foreach (int x in nums)
    {
        if (first == null || x > first)
        {
            second = first;          // old largest moves down
            first = x;
        }
        else if (x != first && (second == null || x > second))
        {
            second = x;
        }
    }
    return second ?? -1;
}`},
 why:'We track the top two different values in one pass. Equal values to the largest are skipped, so duplicates do not count as "second".',big:'Time O(n), Space O(1)'},

{id:'l3',cat:'Lists',lvl:'E',t:'Sum and Average',
 q:'Return the average (sum divided by count) of a non-empty list as a decimal number. Calculate the sum yourself with a loop.',
 ex:[['nums = [2, 4, 9]','5.0'],['nums = [1, 2]','1.5']],
 sig:{name:'average',args:[['nums','int[]']],ret:'float'},
 tests:[[[[2,4,9]],5.0],[[[1,2]],1.5],[[[7]],7.0],[[[-2,2]],0.0],[[[1,1,2]],1.3333333333]],
 hints:['Add all the numbers in a loop.','Divide by the count as a decimal (not integer) division.'],
 sol:{py:`def average(nums: list[int]) -> float:
    total = 0
    for x in nums:
        total += x
    return total / len(nums)      # / always gives a decimal in Python 3`,
 java:`static double average(int[] nums) {
    int total = 0;
    for (int x : nums) total += x;
    return (double) total / nums.length;   // cast first, or it does integer division
}`,
 cs:`public static double Average(int[] nums)
{
    int total = 0;
    foreach (int x in nums) total += x;
    return (double)total / nums.Length;    // cast first, or it does integer division
}`},
 why:'Sum with a loop, then divide by the count. In Java and C# we cast to double first, otherwise 3 / 2 would give 1 instead of 1.5.',big:'Time O(n), Space O(1)'},

{id:'l4',cat:'Lists',lvl:'E',t:'Reverse a List (No Slicing)',
 q:'Return the list in reverse order. Do not use slicing or a built-in reverse function — swap the elements yourself.',
 ex:[['nums = [1, 2, 3, 4]','[4, 3, 2, 1]']],
 sig:{name:'reverse_list',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[1,2,3,4]],[4,3,2,1]],[[[5]],[5]],[[[]],[]],[[[1,2,3]],[3,2,1]]],
 hints:['Use two pointers: one at the start, one at the end.','Swap them and move both towards the middle.'],
 sol:{py:`def reverse_list(nums: list[int]) -> list[int]:
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]   # swap
        left += 1
        right -= 1
    return nums`,
 java:`static int[] reverseList(int[] nums) {
    int left = 0, right = nums.length - 1;
    while (left < right) {
        int temp = nums[left];       // swap
        nums[left] = nums[right];
        nums[right] = temp;
        left++;
        right--;
    }
    return nums;
}`,
 cs:`public static int[] ReverseList(int[] nums)
{
    int left = 0, right = nums.Length - 1;
    while (left < right)
    {
        (nums[left], nums[right]) = (nums[right], nums[left]);   // swap
        left++;
        right--;
    }
    return nums;
}`},
 why:'Swapping the outer pair and moving inwards reverses the list in place, using no extra list.',big:'Time O(n), Space O(1)'},

{id:'l5',cat:'Lists',lvl:'E',t:'Remove Duplicates (Keep Order)',
 q:'Remove repeated numbers, keeping the first time each number appears, in the original order.',
 ex:[['nums = [3, 1, 3, 2, 1]','[3, 1, 2]']],
 sig:{name:'unique_in_order',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[3,1,3,2,1]],[3,1,2]],[[[1,1,1]],[1]],[[[]],[]],[[[4,5,6]],[4,5,6]]],
 hints:['A set remembers what you have already added.','Add a number to the result only the first time you see it.'],
 sol:{py:`def unique_in_order(nums: list[int]) -> list[int]:
    seen = set()
    result = []
    for x in nums:
        if x not in seen:
            seen.add(x)
            result.append(x)
    return result`,
 java:`static int[] uniqueInOrder(int[] nums) {
    Set<Integer> seen = new LinkedHashSet<>();   // keeps insertion order
    for (int x : nums) seen.add(x);
    return seen.stream().mapToInt(Integer::intValue).toArray();
}`,
 cs:`public static int[] UniqueInOrder(int[] nums)
{
    var seen = new HashSet<int>();
    var result = new List<int>();
    foreach (int x in nums)
    {
        if (seen.Add(x)) result.Add(x);   // Add() is true only the first time
    }
    return result.ToArray();
}`},
 why:'The set tells us instantly whether a number was seen before, and the result list keeps the original order.',big:'Time O(n), Space O(n)'},

{id:'l6',cat:'Lists',lvl:'E',t:'Count Occurrences',
 q:'Return how many times the number x appears in the list.',
 ex:[['nums = [1, 2, 1, 3, 1], x = 1','3']],
 sig:{name:'count_occurrences',args:[['nums','int[]'],['x','int']],ret:'int'},
 tests:[[[[1,2,1,3,1],1],3],[[[1,2,3],5],0],[[[],1],0],[[[7,7],7],2]],
 hints:['Start a counter at 0.','Add 1 every time an element equals x.'],
 sol:{py:`def count_occurrences(nums: list[int], x: int) -> int:
    count = 0
    for n in nums:
        if n == x:
            count += 1
    return count`,
 java:`static int countOccurrences(int[] nums, int x) {
    int count = 0;
    for (int n : nums) if (n == x) count++;
    return count;
}`,
 cs:`public static int CountOccurrences(int[] nums, int x)
{
    int count = 0;
    foreach (int n in nums) if (n == x) count++;
    return count;
}`},
 why:'A simple counter that increases on every match. Every element is checked once.',big:'Time O(n), Space O(1)'},

{id:'l7',cat:'Lists',lvl:'M',t:'Find the Missing Number',
 q:'The list has the numbers 1 to n with exactly one number missing (in any order). Return the missing number.',
 ex:[['nums = [3, 1, 5, 2]   (n = 5)','4']],
 sig:{name:'missing_number',args:[['nums','int[]']],ret:'int'},
 tests:[[[[3,1,5,2]],4],[[[2]],1],[[[1]],2],[[[1,2,3,4,6,7]],5],[[[2,3]],1]],
 hints:['n = length of the list + 1.','The sum 1 + 2 + … + n equals n × (n + 1) / 2.'],
 sol:{py:`def missing_number(nums: list[int]) -> int:
    n = len(nums) + 1                  # one number is missing
    expected = n * (n + 1) // 2        # sum of 1..n
    return expected - sum(nums)`,
 java:`static int missingNumber(int[] nums) {
    int n = nums.length + 1;           // one number is missing
    int expected = n * (n + 1) / 2;    // sum of 1..n
    int actual = 0;
    for (int x : nums) actual += x;
    return expected - actual;
}`,
 cs:`public static int MissingNumber(int[] nums)
{
    int n = nums.Length + 1;           // one number is missing
    int expected = n * (n + 1) / 2;    // sum of 1..n
    int actual = 0;
    foreach (int x in nums) actual += x;
    return expected - actual;
}`},
 why:'We know what the full sum should be (n(n + 1)/2). Subtracting the actual sum leaves exactly the missing number — no sorting needed.',big:'Time O(n), Space O(1)'},

{id:'l8',cat:'Lists',lvl:'E',t:'Find Duplicate Elements',
 q:'Return every number that appears more than once, each only once, sorted in increasing order.',
 ex:[['nums = [4, 3, 2, 7, 8, 2, 3, 1]','[2, 3]']],
 sig:{name:'find_duplicates',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[4,3,2,7,8,2,3,1]],[2,3]],[[[1,2,3]],[]],[[[5,5,5]],[5]],[[[]],[]]],
 hints:['Use one set for "seen" and one for "duplicates".','Sort the duplicates at the end.'],
 sol:{py:`def find_duplicates(nums: list[int]) -> list[int]:
    seen, dups = set(), set()
    for x in nums:
        if x in seen:
            dups.add(x)        # seen before -> duplicate
        else:
            seen.add(x)
    return sorted(dups)`,
 java:`static int[] findDuplicates(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    Set<Integer> dups = new TreeSet<>();   // TreeSet keeps them sorted
    for (int x : nums) {
        if (!seen.add(x)) dups.add(x);     // add() false -> seen before
    }
    return dups.stream().mapToInt(Integer::intValue).toArray();
}`,
 cs:`public static int[] FindDuplicates(int[] nums)
{
    var seen = new HashSet<int>();
    var dups = new SortedSet<int>();       // keeps them sorted
    foreach (int x in nums)
    {
        if (!seen.Add(x)) dups.Add(x);     // Add() false -> seen before
    }
    return dups.ToArray();
}`},
 why:'A number we meet a second time goes into the duplicates set. A set stores each duplicate once, and we sort it at the end.',big:'Time O(n log n), Space O(n)'},

{id:'l9',cat:'Lists',lvl:'E',t:'Move Zeros to the End',
 q:'Move all zeros to the end of the list while keeping the order of the non-zero numbers.',
 ex:[['nums = [0, 1, 0, 3, 12]','[1, 3, 12, 0, 0]']],
 sig:{name:'move_zeros',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[0,1,0,3,12]],[1,3,12,0,0]],[[[0,0]],[0,0]],[[[1,2]],[1,2]],[[[]],[]],[[[0,0,7]],[7,0,0]]],
 hints:['Keep a pointer "pos" for where the next non-zero goes.','Copy non-zeros forward, then fill the rest with zeros.'],
 sol:{py:`def move_zeros(nums: list[int]) -> list[int]:
    pos = 0
    for x in nums:
        if x != 0:
            nums[pos] = x          # put non-zero at the next free place
            pos += 1
    for i in range(pos, len(nums)):
        nums[i] = 0                # fill the rest with zeros
    return nums`,
 java:`static int[] moveZeros(int[] nums) {
    int pos = 0;
    for (int x : nums) {
        if (x != 0) nums[pos++] = x;       // put non-zero at the next free place
    }
    while (pos < nums.length) nums[pos++] = 0;   // fill the rest with zeros
    return nums;
}`,
 cs:`public static int[] MoveZeros(int[] nums)
{
    int pos = 0;
    foreach (int x in nums.ToArray())     // copy so we can write into nums
    {
        if (x != 0) nums[pos++] = x;
    }
    while (pos < nums.Length) nums[pos++] = 0;
    return nums;
}`},
 why:'All non-zero numbers are copied to the front in their original order; whatever space is left at the end becomes zeros.',big:'Time O(n), Space O(1)'},

{id:'l10',cat:'Lists',lvl:'M',t:'Rotate a List',
 q:'Rotate the list to the right by k steps. k can be bigger than the length of the list.',
 ex:[['nums = [1, 2, 3, 4, 5], k = 2','[4, 5, 1, 2, 3]']],
 sig:{name:'rotate_right',args:[['nums','int[]'],['k','int']],ret:'int[]'},
 tests:[[[[1,2,3,4,5],2],[4,5,1,2,3]],[[[1,2,3],0],[1,2,3]],[[[1,2,3],4],[3,1,2]],[[[],3],[]],[[[9],5],[9]]],
 hints:['Rotating by the list length gives the same list, so use k % n.','The last k elements come first, then the rest.'],
 sol:{py:`def rotate_right(nums: list[int], k: int) -> list[int]:
    n = len(nums)
    if n == 0:
        return nums
    k = k % n                       # rotating n times changes nothing
    return nums[n - k:] + nums[:n - k]`,
 java:`static int[] rotateRight(int[] nums, int k) {
    int n = nums.length;
    if (n == 0) return nums;
    k = k % n;                      // rotating n times changes nothing
    int[] result = new int[n];
    for (int i = 0; i < n; i++) {
        result[(i + k) % n] = nums[i];   // each item moves k places right
    }
    return result;
}`,
 cs:`public static int[] RotateRight(int[] nums, int k)
{
    int n = nums.Length;
    if (n == 0) return nums;
    k = k % n;                      // rotating n times changes nothing
    int[] result = new int[n];
    for (int i = 0; i < n; i++)
    {
        result[(i + k) % n] = nums[i];   // each item moves k places right
    }
    return result;
}`},
 why:'Each element moves to index (i + k) % n — the % wraps it around to the start. Taking k % n first handles very large k.',big:'Time O(n), Space O(n)'},

{id:'l11',cat:'Lists',lvl:'E',t:'Check if a List is Sorted',
 q:'Return true if the list is sorted in non-decreasing order (each number is ≤ the next one).',
 ex:[['nums = [1, 2, 2, 5]','true'],['nums = [3, 1, 2]','false']],
 sig:{name:'is_sorted',args:[['nums','int[]']],ret:'bool'},
 tests:[[[[1,2,2,5]],true],[[[3,1,2]],false],[[[]],true],[[[7]],true],[[[1,3,2,4]],false]],
 hints:['Compare each element with the next one.','If any element is bigger than the next, it is not sorted.'],
 sol:{py:`def is_sorted(nums: list[int]) -> bool:
    for i in range(len(nums) - 1):
        if nums[i] > nums[i + 1]:
            return False
    return True`,
 java:`static boolean isSorted(int[] nums) {
    for (int i = 0; i < nums.length - 1; i++) {
        if (nums[i] > nums[i + 1]) return false;
    }
    return true;
}`,
 cs:`public static bool IsSorted(int[] nums)
{
    for (int i = 0; i < nums.Length - 1; i++)
    {
        if (nums[i] > nums[i + 1]) return false;
    }
    return true;
}`},
 why:'A list is sorted exactly when every neighbour pair is in order, so one pass over neighbour pairs is enough.',big:'Time O(n), Space O(1)'},

{id:'l12',cat:'Lists',lvl:'E',t:'Merge Two Sorted Lists',
 q:'Both lists are sorted. Merge them into one sorted list without calling a sort function.',
 ex:[['a = [1, 4, 7], b = [2, 3, 8]','[1, 2, 3, 4, 7, 8]']],
 sig:{name:'merge_sorted',args:[['a','int[]'],['b','int[]']],ret:'int[]'},
 tests:[[[[1,4,7],[2,3,8]],[1,2,3,4,7,8]],[[[],[1,2]],[1,2]],[[[5],[]],[5]],[[[1,1],[1]],[1,1,1]]],
 hints:['Use one pointer for each list.','Take the smaller front element each time; then add what is left.'],
 sol:{py:`def merge_sorted(a: list[int], b: list[int]) -> list[int]:
    i = j = 0
    result = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i]); i += 1
        else:
            result.append(b[j]); j += 1
    result.extend(a[i:])        # leftovers (already sorted)
    result.extend(b[j:])
    return result`,
 java:`static int[] mergeSorted(int[] a, int[] b) {
    int[] result = new int[a.length + b.length];
    int i = 0, j = 0, k = 0;
    while (i < a.length && j < b.length) {
        result[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];   // take the smaller
    }
    while (i < a.length) result[k++] = a[i++];   // leftovers
    while (j < b.length) result[k++] = b[j++];
    return result;
}`,
 cs:`public static int[] MergeSorted(int[] a, int[] b)
{
    int[] result = new int[a.Length + b.Length];
    int i = 0, j = 0, k = 0;
    while (i < a.Length && j < b.Length)
    {
        result[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];   // take the smaller
    }
    while (i < a.Length) result[k++] = a[i++];   // leftovers
    while (j < b.Length) result[k++] = b[j++];
    return result;
}`},
 why:'The smallest remaining item is always at the front of one of the two lists, so comparing the two fronts builds the merged list in order.',big:'Time O(n + m), Space O(n + m)'},

{id:'l13',cat:'Lists',lvl:'E',t:'Intersection and Union',
 q:'Return [intersection, union] of two lists: numbers in both lists, and numbers in either list. Each without duplicates and sorted.',
 ex:[['a = [1, 2, 2, 3], b = [2, 3, 4]','[[2, 3], [1, 2, 3, 4]]']],
 sig:{name:'intersection_union',args:[['a','int[]'],['b','int[]']],ret:'int[][]'},
 tests:[[[[1,2,2,3],[2,3,4]],[[2,3],[1,2,3,4]]],[[[1],[2]],[[],[1,2]]],[[[],[]],[[],[]]],[[[5,5],[5]],[[5],[5]]]],
 hints:['Turn both lists into sets.','Set & set = intersection, set | set = union. Sort each.'],
 sol:{py:`def intersection_union(a: list[int], b: list[int]) -> list[list[int]]:
    sa, sb = set(a), set(b)
    return [sorted(sa & sb), sorted(sa | sb)]`,
 java:`static int[][] intersectionUnion(int[] a, int[] b) {
    Set<Integer> sa = new TreeSet<>(), sb = new TreeSet<>();
    for (int x : a) sa.add(x);
    for (int x : b) sb.add(x);
    Set<Integer> inter = new TreeSet<>(sa);
    inter.retainAll(sb);                 // keep only common numbers
    Set<Integer> union = new TreeSet<>(sa);
    union.addAll(sb);                    // add everything from b
    return new int[][]{
        inter.stream().mapToInt(Integer::intValue).toArray(),
        union.stream().mapToInt(Integer::intValue).toArray()
    };
}`,
 cs:`public static int[][] IntersectionUnion(int[] a, int[] b)
{
    var inter = a.Intersect(b).OrderBy(x => x).ToArray();   // common numbers
    var union = a.Union(b).OrderBy(x => x).ToArray();       // all numbers
    return new int[][] { inter, union };
}`},
 why:'Sets remove duplicates and give fast "is it in the other list?" checks. Intersection keeps common items; union keeps all items.',big:'Time O((n + m) log(n + m)), Space O(n + m)'},

{id:'l14',cat:'Lists',lvl:'E',t:'Two Sum',
 q:'Return the indexes [i, j] (i < j) of the two numbers that add up to target. There is exactly one answer.',
 ex:[['nums = [2, 7, 11, 15], target = 9','[0, 1]']],
 sig:{name:'two_sum',args:[['nums','int[]'],['target','int']],ret:'int[]'},
 tests:[[[[2,7,11,15],9],[0,1]],[[[3,2,4],6],[1,2]],[[[3,3],6],[0,1]],[[[1,5,9,4],13],[2,3]]],
 hints:['For each number, the partner you need is target - number.','A dictionary from value to index finds the partner instantly.'],
 sol:{py:`def two_sum(nums: list[int], target: int) -> list[int]:
    index_of = {}                       # value -> index
    for i, x in enumerate(nums):
        need = target - x
        if need in index_of:            # partner seen earlier
            return [index_of[need], i]
        index_of[x] = i
    return []`,
 java:`static int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> indexOf = new HashMap<>();   // value -> index
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (indexOf.containsKey(need)) return new int[]{indexOf.get(need), i};
        indexOf.put(nums[i], i);
    }
    return new int[0];
}`,
 cs:`public static int[] TwoSum(int[] nums, int target)
{
    var indexOf = new Dictionary<int, int>();   // value -> index
    for (int i = 0; i < nums.Length; i++)
    {
        int need = target - nums[i];
        if (indexOf.TryGetValue(need, out int j)) return new int[] { j, i };
        indexOf[nums[i]] = i;
    }
    return new int[0];
}`},
 why:'Instead of trying every pair (slow), we remember each number we pass. For the current number we just ask: "have I seen target minus me?"',big:'Time O(n), Space O(n)'},

{id:'l15',cat:'Lists',lvl:'E',t:'Pair With a Given Sum',
 q:'Return true if any two different elements of the list add up to target.',
 ex:[['nums = [8, 4, 1, 6], target = 10','true (4 + 6)'],['nums = [1, 2], target = 5','false']],
 sig:{name:'has_pair_with_sum',args:[['nums','int[]'],['target','int']],ret:'bool'},
 tests:[[[[8,4,1,6],10],true],[[[1,2],5],false],[[[5],10],false],[[[5,5],10],true],[[[],0],false]],
 hints:['Keep a set of numbers you have already seen.','For each number check whether target - number is in the set.'],
 sol:{py:`def has_pair_with_sum(nums: list[int], target: int) -> bool:
    seen = set()
    for x in nums:
        if target - x in seen:
            return True
        seen.add(x)
    return False`,
 java:`static boolean hasPairWithSum(int[] nums, int target) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (seen.contains(target - x)) return true;
        seen.add(x);
    }
    return false;
}`,
 cs:`public static bool HasPairWithSum(int[] nums, int target)
{
    var seen = new HashSet<int>();
    foreach (int x in nums)
    {
        if (seen.Contains(target - x)) return true;
        seen.Add(x);
    }
    return false;
}`},
 why:'Same idea as Two Sum, but we only need yes/no. Adding a number after checking it makes sure we never pair an element with itself.',big:'Time O(n), Space O(n)'},

{id:'l16',cat:'Lists',lvl:'E',t:'Flatten a List of Lists',
 q:'Turn a list of lists into one flat list, keeping the order.',
 ex:[['lists = [[1, 2], [3], [], [4, 5]]','[1, 2, 3, 4, 5]']],
 sig:{name:'flatten',args:[['lists','int[][]']],ret:'int[]'},
 tests:[[[[[1,2],[3],[],[4,5]]],[1,2,3,4,5]],[[[]],[]],[[[[7]]],[7]],[[[[],[]]],[]]],
 hints:['Loop over the outer list.','For each inner list, add all its items to the result.'],
 sol:{py:`def flatten(lists: list[list[int]]) -> list[int]:
    result = []
    for inner in lists:
        for x in inner:
            result.append(x)
    return result`,
 java:`static int[] flatten(int[][] lists) {
    List<Integer> result = new ArrayList<>();
    for (int[] inner : lists) {
        for (int x : inner) result.add(x);
    }
    return result.stream().mapToInt(Integer::intValue).toArray();
}`,
 cs:`public static int[] Flatten(int[][] lists)
{
    return lists.SelectMany(inner => inner).ToArray();   // join all inner lists
}`},
 why:'Two loops visit every inner list and every item inside it, appending them in order.',big:'Time O(total items), Space O(total items)'},

{id:'l17',cat:'Lists',lvl:'E',t:'Split a List into Chunks',
 q:'Split the list into pieces of the given size. The last piece may be smaller.',
 ex:[['nums = [1, 2, 3, 4, 5], size = 2','[[1, 2], [3, 4], [5]]']],
 sig:{name:'chunk_list',args:[['nums','int[]'],['size','int']],ret:'int[][]'},
 tests:[[[[1,2,3,4,5],2],[[1,2],[3,4],[5]]],[[[1,2,3],3],[[1,2,3]]],[[[],2],[]],[[[1,2,3],5],[[1,2,3]]]],
 hints:['Jump through the list in steps of size.','Each chunk goes from i to i + size (or the end).'],
 sol:{py:`def chunk_list(nums: list[int], size: int) -> list[list[int]]:
    return [nums[i:i + size] for i in range(0, len(nums), size)]`,
 java:`static int[][] chunkList(int[] nums, int size) {
    int count = (nums.length + size - 1) / size;   // number of chunks (round up)
    int[][] result = new int[count][];
    for (int c = 0; c < count; c++) {
        int start = c * size, end = Math.min(start + size, nums.length);
        result[c] = Arrays.copyOfRange(nums, start, end);
    }
    return result;
}`,
 cs:`public static int[][] ChunkList(int[] nums, int size)
{
    var result = new List<int[]>();
    for (int i = 0; i < nums.Length; i += size)
    {
        result.Add(nums.Skip(i).Take(size).ToArray());
    }
    return result.ToArray();
}`},
 why:'We step through the list size items at a time and copy each slice. The last slice simply stops at the end of the list.',big:'Time O(n), Space O(n)'},

{id:'l18',cat:'Lists',lvl:'M',t:'Majority Element',
 q:'The list has one number that appears more than half the time. Return it, using O(1) extra memory.',
 ex:[['nums = [2, 2, 1, 1, 1, 2, 2]','2']],
 sig:{name:'majority_element',args:[['nums','int[]']],ret:'int'},
 tests:[[[[2,2,1,1,1,2,2]],2],[[[3,3,4]],3],[[[1]],1],[[[5,6,5,6,5]],5]],
 hints:['Boyer–Moore voting: keep a candidate and a counter.','Same number: counter + 1. Different: counter - 1. At 0, take a new candidate.'],
 sol:{py:`def majority_element(nums: list[int]) -> int:
    candidate, count = None, 0
    for x in nums:
        if count == 0:
            candidate = x          # start a new candidate
        count += 1 if x == candidate else -1
    return candidate`,
 java:`static int majorityElement(int[] nums) {
    int candidate = 0, count = 0;
    for (int x : nums) {
        if (count == 0) candidate = x;       // start a new candidate
        count += (x == candidate) ? 1 : -1;
    }
    return candidate;
}`,
 cs:`public static int MajorityElement(int[] nums)
{
    int candidate = 0, count = 0;
    foreach (int x in nums)
    {
        if (count == 0) candidate = x;       // start a new candidate
        count += (x == candidate) ? 1 : -1;
    }
    return candidate;
}`},
 why:'Each different number "cancels" one vote of the candidate. The majority has more than half the votes, so it is the one left standing at the end.',big:'Time O(n), Space O(1)'},

{id:'l19',cat:'Lists',lvl:'H',t:"Maximum Subarray Sum (Kadane's Algorithm)",
 q:'Return the largest sum of any non-empty continuous part (subarray) of the list. Numbers can be negative.',
 ex:[['nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]','6  (from [4, -1, 2, 1])']],
 sig:{name:'max_subarray_sum',args:[['nums','int[]']],ret:'int'},
 tests:[[[[-2,1,-3,4,-1,2,1,-5,4]],6],[[[1]],1],[[[-3,-1,-2]],-1],[[[5,4,-1,7,8]],23],[[[2,-1,2]],3]],
 hints:['At each element decide: continue the current part, or start fresh here.','current = max(x, current + x); best = max(best, current).'],
 sol:{py:`def max_subarray_sum(nums: list[int]) -> int:
    current = best = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)   # extend, or start again at x
        best = max(best, current)
    return best`,
 java:`static int maxSubarraySum(int[] nums) {
    int current = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        current = Math.max(nums[i], current + nums[i]);   // extend, or start again
        best = Math.max(best, current);
    }
    return best;
}`,
 cs:`public static int MaxSubarraySum(int[] nums)
{
    int current = nums[0], best = nums[0];
    for (int i = 1; i < nums.Length; i++)
    {
        current = Math.Max(nums[i], current + nums[i]);   // extend, or start again
        best = Math.Max(best, current);
    }
    return best;
}`},
 why:'If the running sum becomes worse than the current number alone, a negative past only hurts — so we start again. Keeping the best running sum gives the answer in one pass.',big:'Time O(n), Space O(1)'},

{id:'l20',cat:'Lists',lvl:'M',t:'Leaders in an Array',
 q:'A leader is bigger than every element to its right (the last element is always a leader). Return all leaders in their original order.',
 ex:[['nums = [16, 17, 4, 3, 5, 2]','[17, 5, 2]']],
 sig:{name:'leaders',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[16,17,4,3,5,2]],[17,5,2]],[[[1,2,3]],[3]],[[[3,2,1]],[3,2,1]],[[[]],[]],[[[5,5]],[5]]],
 hints:['Walk from right to left, remembering the biggest value so far.','An element bigger than that maximum is a leader.'],
 sol:{py:`def leaders(nums: list[int]) -> list[int]:
    result = []
    max_right = float("-inf")
    for x in reversed(nums):          # right to left
        if x > max_right:
            result.append(x)
            max_right = x
    return result[::-1]               # back to original order`,
 java:`static int[] leaders(int[] nums) {
    LinkedList<Integer> result = new LinkedList<>();
    int maxRight = Integer.MIN_VALUE;
    for (int i = nums.length - 1; i >= 0; i--) {    // right to left
        if (nums[i] > maxRight) {
            result.addFirst(nums[i]);               // keep original order
            maxRight = nums[i];
        }
    }
    return result.stream().mapToInt(Integer::intValue).toArray();
}`,
 cs:`public static int[] Leaders(int[] nums)
{
    var result = new List<int>();
    int maxRight = int.MinValue;
    for (int i = nums.Length - 1; i >= 0; i--)      // right to left
    {
        if (nums[i] > maxRight)
        {
            result.Insert(0, nums[i]);              // keep original order
            maxRight = nums[i];
        }
    }
    return result.ToArray();
}`},
 why:'Going from the right, we always know the biggest value to the right of the current element, so each check is instant instead of scanning again.',big:'Time O(n), Space O(n)'},

{id:'l21',cat:'Lists',lvl:'E',t:'Separate Even and Odd Numbers',
 q:'Return a list with all even numbers first and then all odd numbers, each group in its original order.',
 ex:[['nums = [3, 8, 5, 2, 7]','[8, 2, 3, 5, 7]']],
 sig:{name:'separate_even_odd',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[3,8,5,2,7]],[8,2,3,5,7]],[[[2,4]],[2,4]],[[[1,3]],[1,3]],[[[]],[]],[[[0,-1,-2]],[0,-2,-1]]],
 hints:['Make two lists: evens and odds.','Join them: evens + odds.'],
 sol:{py:`def separate_even_odd(nums: list[int]) -> list[int]:
    evens = [x for x in nums if x % 2 == 0]
    odds = [x for x in nums if x % 2 != 0]
    return evens + odds`,
 java:`static int[] separateEvenOdd(int[] nums) {
    List<Integer> result = new ArrayList<>();
    for (int x : nums) if (x % 2 == 0) result.add(x);   // evens first
    for (int x : nums) if (x % 2 != 0) result.add(x);   // then odds
    return result.stream().mapToInt(Integer::intValue).toArray();
}`,
 cs:`public static int[] SeparateEvenOdd(int[] nums)
{
    var evens = nums.Where(x => x % 2 == 0);
    var odds = nums.Where(x => x % 2 != 0);
    return evens.Concat(odds).ToArray();
}`},
 why:'Two simple filters keep the original order inside each group; joining them puts evens before odds. (Negative odd numbers give % 2 = -1, so we test != 0.)',big:'Time O(n), Space O(n)'},

{id:'l22',cat:'Lists',lvl:'E',t:'Index of First Occurrence',
 q:'Return the index of the first time x appears in the list, or -1 if it is not there.',
 ex:[['nums = [5, 3, 7, 3], x = 3','1']],
 sig:{name:'find_index',args:[['nums','int[]'],['x','int']],ret:'int'},
 tests:[[[[5,3,7,3],3],1],[[[1,2],9],-1],[[[],1],-1],[[[4],4],0]],
 hints:['Loop with the index.','Return as soon as you find x.'],
 sol:{py:`def find_index(nums: list[int], x: int) -> int:
    for i in range(len(nums)):
        if nums[i] == x:
            return i
    return -1`,
 java:`static int findIndex(int[] nums, int x) {
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] == x) return i;
    }
    return -1;
}`,
 cs:`public static int FindIndex(int[] nums, int x)
{
    for (int i = 0; i < nums.Length; i++)
    {
        if (nums[i] == x) return i;
    }
    return -1;
}`},
 why:'Linear search: check items from the start and stop at the first match. If the loop ends, x is not in the list.',big:'Time O(n), Space O(1)'},

/* ============================ DICTIONARIES / SETS ============================ */
{id:'d1',cat:'Dictionaries',lvl:'E',t:'Word Frequency',
 q:'Count each word in a sentence (lowercase, words separated by spaces). Return "word:count" items in the order the words first appear.',
 ex:[['s = "the cat and the hat"','["the:2", "cat:1", "and:1", "hat:1"]']],
 sig:{name:'word_frequency',args:[['s','str']],ret:'str[]'},
 tests:[[['the cat and the hat'],['the:2','cat:1','and:1','hat:1']],[['a a a'],['a:3']],[[''],[]],[['To be or not To be'],['to:2','be:2','or:1','not:1']]],
 hints:['Lowercase the sentence and split it into words.','Use a dictionary word → count (it keeps insertion order).'],
 sol:{py:`def word_frequency(s: str) -> list[str]:
    counts = {}
    for word in s.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return [f"{w}:{n}" for w, n in counts.items()]`,
 java:`static String[] wordFrequency(String s) {
    Map<String, Integer> counts = new LinkedHashMap<>();   // keeps order
    for (String word : s.toLowerCase().trim().split("\\\\s+")) {
        if (word.isEmpty()) continue;
        counts.put(word, counts.getOrDefault(word, 0) + 1);
    }
    List<String> result = new ArrayList<>();
    for (Map.Entry<String, Integer> e : counts.entrySet()) result.add(e.getKey() + ":" + e.getValue());
    return result.toArray(new String[0]);
}`,
 cs:`public static string[] WordFrequency(string s)
{
    var order = new List<string>();
    var counts = new Dictionary<string, int>();
    foreach (string word in s.ToLower().Split(' ', StringSplitOptions.RemoveEmptyEntries))
    {
        if (!counts.ContainsKey(word)) { counts[word] = 0; order.Add(word); }
        counts[word]++;
    }
    return order.Select(w => w + ":" + counts[w]).ToArray();
}`},
 why:'A dictionary maps each word to how many times we have seen it. Lowercasing first makes "To" and "to" the same word.',big:'Time O(n), Space O(k) for k different words'},

{id:'d2',cat:'Dictionaries',lvl:'E',t:'Most Common Element',
 q:'Return the number that appears most often. If two or more numbers are tied, return the smallest of them.',
 ex:[['nums = [1, 3, 3, 2, 1, 3]','3'],['nums = [4, 5, 4, 5]','4']],
 sig:{name:'most_common',args:[['nums','int[]']],ret:'int'},
 tests:[[[[1,3,3,2,1,3]],3],[[[4,5,4,5]],4],[[[7]],7],[[[9,8,8,9,1]],8]],
 hints:['Count every number in a dictionary.','Pick the highest count; on a tie pick the smaller number.'],
 sol:{py:`def most_common(nums: list[int]) -> int:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    best = None
    for x, c in counts.items():
        if best is None or c > counts[best] or (c == counts[best] and x < best):
            best = x
    return best`,
 java:`static int mostCommon(int[] nums) {
    Map<Integer, Integer> counts = new HashMap<>();
    for (int x : nums) counts.put(x, counts.getOrDefault(x, 0) + 1);
    int best = 0, bestCount = 0;
    for (Map.Entry<Integer, Integer> e : counts.entrySet()) {
        int x = e.getKey(), c = e.getValue();
        if (c > bestCount || (c == bestCount && x < best)) { best = x; bestCount = c; }
    }
    return best;
}`,
 cs:`public static int MostCommon(int[] nums)
{
    return nums.GroupBy(x => x)
               .OrderByDescending(g => g.Count())   // most frequent first
               .ThenBy(g => g.Key)                  // tie -> smaller number
               .First().Key;
}`},
 why:'First count everything, then choose the number with the highest count. The tie rule makes the answer always the same.',big:'Time O(n), Space O(k)'},

{id:'d3',cat:'Dictionaries',lvl:'E',t:'Merge Two Dictionaries',
 q:'Each dictionary is given as "key:value" items. Merge them: if a key is in both, the value from b wins. Return "key:value" items sorted by key.',
 ex:[['a = ["x:1", "y:2"], b = ["y:9", "z:3"]','["x:1", "y:9", "z:3"]']],
 sig:{name:'merge_dicts',args:[['a','str[]'],['b','str[]']],ret:'str[]'},
 tests:[[[['x:1','y:2'],['y:9','z:3']],['x:1','y:9','z:3']],[[[],['k:5']],['k:5']],[[['b:1','a:2'],[]],['a:2','b:1']],[[['p:1'],['p:2']],['p:2']]],
 hints:['Turn each list into a dictionary by splitting on ":".','Update the first dictionary with the second, then sort the keys.'],
 sol:{py:`def merge_dicts(a: list[str], b: list[str]) -> list[str]:
    merged = {}
    for item in a + b:                 # b comes later, so its values win
        key, value = item.split(":")
        merged[key] = value
    return [f"{k}:{merged[k]}" for k in sorted(merged)]`,
 java:`static String[] mergeDicts(String[] a, String[] b) {
    Map<String, String> merged = new TreeMap<>();   // TreeMap sorts keys
    for (String item : a) { String[] p = item.split(":"); merged.put(p[0], p[1]); }
    for (String item : b) { String[] p = item.split(":"); merged.put(p[0], p[1]); }   // b wins
    List<String> result = new ArrayList<>();
    for (Map.Entry<String, String> e : merged.entrySet()) result.add(e.getKey() + ":" + e.getValue());
    return result.toArray(new String[0]);
}`,
 cs:`public static string[] MergeDicts(string[] a, string[] b)
{
    var merged = new SortedDictionary<string, string>(StringComparer.Ordinal);   // sorted keys
    foreach (string item in a.Concat(b))         // b comes later, so it wins
    {
        var p = item.Split(':');
        merged[p[0]] = p[1];
    }
    return merged.Select(kv => kv.Key + ":" + kv.Value).ToArray();
}`},
 why:'Writing a key a second time replaces its value, so adding b after a makes b win. A sorted map (or sorting the keys) gives the final order.',big:'Time O(n log n), Space O(n)'},

{id:'d4',cat:'Dictionaries',lvl:'E',t:'Invert a Dictionary',
 q:'Swap keys and values of a dictionary given as "key:value" items (values are unique). Return "value:key" items sorted by the new key.',
 ex:[['items = ["a:1", "b:2", "c:3"]','["1:a", "2:b", "3:c"]']],
 sig:{name:'invert_dict',args:[['items','str[]']],ret:'str[]'},
 tests:[[[['a:1','b:2','c:3']],['1:a','2:b','3:c']],[[['x:z','y:w']],['w:y','z:x']],[[[]],[]]],
 hints:['Split each item into key and value.','Store value → key, then sort by the new keys.'],
 sol:{py:`def invert_dict(items: list[str]) -> list[str]:
    inverted = {}
    for item in items:
        key, value = item.split(":")
        inverted[value] = key            # swap
    return [f"{k}:{inverted[k]}" for k in sorted(inverted)]`,
 java:`static String[] invertDict(String[] items) {
    Map<String, String> inverted = new TreeMap<>();   // sorted by new key
    for (String item : items) {
        String[] p = item.split(":");
        inverted.put(p[1], p[0]);                     // swap
    }
    List<String> result = new ArrayList<>();
    for (Map.Entry<String, String> e : inverted.entrySet()) result.add(e.getKey() + ":" + e.getValue());
    return result.toArray(new String[0]);
}`,
 cs:`public static string[] InvertDict(string[] items)
{
    var inverted = new SortedDictionary<string, string>(StringComparer.Ordinal);
    foreach (string item in items)
    {
        var p = item.Split(':');
        inverted[p[1]] = p[0];                        // swap
    }
    return inverted.Select(kv => kv.Key + ":" + kv.Value).ToArray();
}`},
 why:'Reading each pair and storing it the other way round inverts the dictionary. Because values are unique, no key is lost.',big:'Time O(n log n), Space O(n)'},

{id:'d5',cat:'Dictionaries',lvl:'E',t:'Sort a Dictionary by Value',
 q:'names[i] has score scores[i]. Return the names sorted by score from highest to lowest; if scores are equal, sort those names A to Z.',
 ex:[['names = ["Ana", "Ben", "Cid"], scores = [80, 95, 80]','["Ben", "Ana", "Cid"]']],
 sig:{name:'sort_by_score',args:[['names','str[]'],['scores','int[]']],ret:'str[]'},
 tests:[[[['Ana','Ben','Cid'],[80,95,80]],['Ben','Ana','Cid']],[[['Zoe'],[1]],['Zoe']],[[['b','a','c'],[5,5,5]],['a','b','c']],[[['x','y'],[1,2]],['y','x']]],
 hints:['Make a dictionary name → score.','Sort by (-score, name).'],
 sol:{py:`def sort_by_score(names: list[str], scores: list[int]) -> list[str]:
    score_of = dict(zip(names, scores))
    # minus score = highest first; name breaks ties A to Z
    return sorted(score_of, key=lambda n: (-score_of[n], n))`,
 java:`static String[] sortByScore(String[] names, int[] scores) {
    Map<String, Integer> scoreOf = new HashMap<>();
    for (int i = 0; i < names.length; i++) scoreOf.put(names[i], scores[i]);
    List<String> result = new ArrayList<>(scoreOf.keySet());
    result.sort((x, y) -> !scoreOf.get(x).equals(scoreOf.get(y))
            ? scoreOf.get(y) - scoreOf.get(x)    // highest score first
            : x.compareTo(y));                   // tie: A to Z
    return result.toArray(new String[0]);
}`,
 cs:`public static string[] SortByScore(string[] names, int[] scores)
{
    var scoreOf = new Dictionary<string, int>();
    for (int i = 0; i < names.Length; i++) scoreOf[names[i]] = scores[i];
    return scoreOf.Keys
        .OrderByDescending(n => scoreOf[n])        // highest score first
        .ThenBy(n => n, StringComparer.Ordinal)    // tie: A to Z
        .ToArray();
}`},
 why:'A dictionary links names to scores. Sorting with two rules (score descending, then name ascending) gives one clear order.',big:'Time O(n log n), Space O(n)'},

{id:'d6',cat:'Dictionaries',lvl:'E',t:'Common Elements Using Sets',
 q:'Return the numbers that appear in both lists, without duplicates, sorted.',
 ex:[['a = [1, 2, 2, 5], b = [2, 5, 7]','[2, 5]']],
 sig:{name:'common_elements',args:[['a','int[]'],['b','int[]']],ret:'int[]'},
 tests:[[[[1,2,2,5],[2,5,7]],[2,5]],[[[1],[2]],[]],[[[],[1]],[]],[[[3,1,2],[2,3,1]],[1,2,3]]],
 hints:['Convert both lists to sets.','The intersection of two sets contains the common items.'],
 sol:{py:`def common_elements(a: list[int], b: list[int]) -> list[int]:
    return sorted(set(a) & set(b))     # & = intersection`,
 java:`static int[] commonElements(int[] a, int[] b) {
    Set<Integer> sb = new HashSet<>();
    for (int x : b) sb.add(x);
    Set<Integer> common = new TreeSet<>();   // sorted, no duplicates
    for (int x : a) if (sb.contains(x)) common.add(x);
    return common.stream().mapToInt(Integer::intValue).toArray();
}`,
 cs:`public static int[] CommonElements(int[] a, int[] b)
{
    var common = new HashSet<int>(a);
    common.IntersectWith(b);           // keep only numbers also in b
    return common.OrderBy(x => x).ToArray();
}`},
 why:'Sets drop duplicates and can test membership instantly, so the intersection finds common numbers quickly.',big:'Time O(n + m), plus O(k log k) to sort'},

{id:'d7',cat:'Dictionaries',lvl:'E',t:'Check All Elements Are Unique',
 q:'Return true if no number appears twice in the list.',
 ex:[['nums = [1, 5, 3]','true'],['nums = [1, 5, 1]','false']],
 sig:{name:'all_unique',args:[['nums','int[]']],ret:'bool'},
 tests:[[[[1,5,3]],true],[[[1,5,1]],false],[[[]],true],[[[2,2]],false]],
 hints:['A set keeps only one copy of each value.','If the set is smaller than the list, there was a duplicate.'],
 sol:{py:`def all_unique(nums: list[int]) -> bool:
    return len(set(nums)) == len(nums)`,
 java:`static boolean allUnique(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) return false;   // add() false -> already there
    }
    return true;
}`,
 cs:`public static bool AllUnique(int[] nums)
{
    var seen = new HashSet<int>();
    foreach (int x in nums)
    {
        if (!seen.Add(x)) return false;   // Add() false -> already there
    }
    return true;
}`},
 why:'A set cannot hold the same value twice. Either compare sizes, or stop as soon as adding a value fails.',big:'Time O(n), Space O(n)'},

{id:'d8',cat:'Dictionaries',lvl:'M',t:'Group Words by First Letter',
 q:'Group words by their first letter. Return items like "a:apple,avocado", sorted by letter; words keep their original order inside a group.',
 ex:[['words = ["apple", "bat", "avocado", "ball"]','["a:apple,avocado", "b:bat,ball"]']],
 sig:{name:'group_by_first_letter',args:[['words','str[]']],ret:'str[]'},
 tests:[[[['apple','bat','avocado','ball']],['a:apple,avocado','b:bat,ball']],[[['cat']],['c:cat']],[[[]],[]],[[['zoo','ant','zip']],['a:ant','z:zoo,zip']]],
 hints:['Use a dictionary letter → list of words.','Sort the letters and join each list with commas.'],
 sol:{py:`def group_by_first_letter(words: list[str]) -> list[str]:
    groups = {}
    for w in words:
        groups.setdefault(w[0], []).append(w)
    return [f"{letter}:{','.join(groups[letter])}" for letter in sorted(groups)]`,
 java:`static String[] groupByFirstLetter(String[] words) {
    Map<Character, List<String>> groups = new TreeMap<>();   // sorted letters
    for (String w : words) {
        groups.computeIfAbsent(w.charAt(0), k -> new ArrayList<>()).add(w);
    }
    List<String> result = new ArrayList<>();
    for (Map.Entry<Character, List<String>> e : groups.entrySet()) {
        result.add(e.getKey() + ":" + String.join(",", e.getValue()));
    }
    return result.toArray(new String[0]);
}`,
 cs:`public static string[] GroupByFirstLetter(string[] words)
{
    return words.GroupBy(w => w[0])
                .OrderBy(g => g.Key)
                .Select(g => g.Key + ":" + string.Join(",", g))
                .ToArray();
}`},
 why:'The first letter is the dictionary key and each key holds a list of words. Sorting the keys and joining the lists gives the result.',big:'Time O(n log n), Space O(n)'},

{id:'d9',cat:'Dictionaries',lvl:'E',t:'Count Character Types',
 q:'Return [letters, digits, spaces, others] — how many characters of each type are in the string.',
 ex:[['s = "Hi 2 you!"','[5, 1, 2, 1]']],
 sig:{name:'count_char_types',args:[['s','str']],ret:'int[]'},
 tests:[[['Hi 2 you!'],[5,1,2,1]],[[''],[0,0,0,0]],[['abc'],[3,0,0,0]],[['12 @#'],[0,2,1,2]]],
 hints:['Use isalpha / isdigit (Python) or Character.isLetter / isDigit.','Anything that is not a letter, digit or space is "other".'],
 sol:{py:`def count_char_types(s: str) -> list[int]:
    counts = {"letters": 0, "digits": 0, "spaces": 0, "others": 0}
    for ch in s:
        if ch.isalpha():
            counts["letters"] += 1
        elif ch.isdigit():
            counts["digits"] += 1
        elif ch == " ":
            counts["spaces"] += 1
        else:
            counts["others"] += 1
    return list(counts.values())`,
 java:`static int[] countCharTypes(String s) {
    int letters = 0, digits = 0, spaces = 0, others = 0;
    for (char ch : s.toCharArray()) {
        if (Character.isLetter(ch)) letters++;
        else if (Character.isDigit(ch)) digits++;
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
        if (char.IsLetter(ch)) letters++;
        else if (char.IsDigit(ch)) digits++;
        else if (ch == ' ') spaces++;
        else others++;
    }
    return new int[] { letters, digits, spaces, others };
}`},
 why:'Each character falls into exactly one group, checked in order: letter, digit, space, otherwise "other".',big:'Time O(n), Space O(1)'},

{id:'d10',cat:'Dictionaries',lvl:'M',t:'First Repeating Element',
 q:'Read the list from left to right and return the first number you meet for the second time. Return -1 if nothing repeats.',
 ex:[['nums = [3, 1, 4, 1, 3]','1'],['nums = [1, 2, 3]','-1']],
 sig:{name:'first_repeating',args:[['nums','int[]']],ret:'int'},
 tests:[[[[3,1,4,1,3]],1],[[[1,2,3]],-1],[[[5,5]],5],[[[]],-1],[[[2,7,9,7,2]],7]],
 hints:['Keep a set of numbers already seen.','The first number that is already in the set is the answer.'],
 sol:{py:`def first_repeating(nums: list[int]) -> int:
    seen = set()
    for x in nums:
        if x in seen:          # meeting it the second time
            return x
        seen.add(x)
    return -1`,
 java:`static int firstRepeating(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) return x;   // second time we meet it
    }
    return -1;
}`,
 cs:`public static int FirstRepeating(int[] nums)
{
    var seen = new HashSet<int>();
    foreach (int x in nums)
    {
        if (!seen.Add(x)) return x;   // second time we meet it
    }
    return -1;
}`},
 why:'We stop at the earliest position where a value has already been seen — that is the first repeat while reading left to right.',big:'Time O(n), Space O(n)'}
]);
