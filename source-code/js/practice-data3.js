/* Coding practice — batch 3: Sorting & Searching (9) + Recursion (9).
   Same format as batch 1. Solutions are interview-style: loops, indexing and lists only — no sort/sum/min/max/slicing shortcuts. */
window.PRACTICE = (window.PRACTICE || []).concat([
/* ============================ SORTING & SEARCHING ============================ */
{id:'b1',cat:'Sorting & Searching',lvl:'E',t:'Bubble Sort',
 q:'Sort a list of numbers in ascending order using bubble sort (swap neighbours that are in the wrong order). Do not use a built-in sort.',
 ex:[['nums = [5, 1, 4, 2, 8]','[1, 2, 4, 5, 8]']],
 sig:{name:'bubble_sort',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[5,1,4,2,8]],[1,2,4,5,8]],[[[3,2,1]],[1,2,3]],[[[1]],[1]],[[[]],[]],[[[2,2,1,1]],[1,1,2,2]],[[[-3,7,0,-1]],[-3,-1,0,7]]],
 hints:['Compare each pair of neighbours and swap them if the left one is bigger.','After each full pass, the biggest remaining number is at the end. Stop early if a pass makes no swap.'],
 sol:{py:`def bubble_sort(nums: list[int]) -> list[int]:
    n = len(nums)
    for i in range(n - 1):
        swapped = False
        # the last i numbers are already in place
        for j in range(n - 1 - i):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swapped = True
        if not swapped:          # already sorted
            break
    return nums`,
 java:`static int[] bubbleSort(int[] nums) {
    int n = nums.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        // the last i numbers are already in place
        for (int j = 0; j < n - 1 - i; j++) {
            if (nums[j] > nums[j + 1]) {
                int tmp = nums[j]; nums[j] = nums[j + 1]; nums[j + 1] = tmp;
                swapped = true;
            }
        }
        if (!swapped) break;     // already sorted
    }
    return nums;
}`,
 cs:`public static int[] BubbleSort(int[] nums)
{
    int n = nums.Length;
    for (int i = 0; i < n - 1; i++)
    {
        bool swapped = false;
        // the last i numbers are already in place
        for (int j = 0; j < n - 1 - i; j++)
        {
            if (nums[j] > nums[j + 1])
            {
                int tmp = nums[j]; nums[j] = nums[j + 1]; nums[j + 1] = tmp;
                swapped = true;
            }
        }
        if (!swapped) break;     // already sorted
    }
    return nums;
}`},
 why:'Each pass pushes the largest remaining number to the end, like a bubble rising. The swapped flag stops early when the list is already sorted.',big:'Time O(n²), Space O(1)'},

{id:'b2',cat:'Sorting & Searching',lvl:'E',t:'Selection Sort',
 q:'Sort a list in ascending order using selection sort: repeatedly find the smallest remaining number and put it in the next position.',
 ex:[['nums = [64, 25, 12, 22, 11]','[11, 12, 22, 25, 64]']],
 sig:{name:'selection_sort',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[64,25,12,22,11]],[11,12,22,25,64]],[[[3,1,2]],[1,2,3]],[[[]],[]],[[[5]],[5]],[[[4,-2,4,0]],[-2,0,4,4]]],
 hints:['For each position i, look at every number from i to the end and remember the index of the smallest.','Swap that smallest number into position i.'],
 sol:{py:`def selection_sort(nums: list[int]) -> list[int]:
    n = len(nums)
    for i in range(n):
        smallest = i
        # find the index of the smallest number in nums[i..end]
        for j in range(i + 1, n):
            if nums[j] < nums[smallest]:
                smallest = j
        nums[i], nums[smallest] = nums[smallest], nums[i]
    return nums`,
 java:`static int[] selectionSort(int[] nums) {
    int n = nums.length;
    for (int i = 0; i < n; i++) {
        int smallest = i;
        // find the index of the smallest number in nums[i..end]
        for (int j = i + 1; j < n; j++) {
            if (nums[j] < nums[smallest]) smallest = j;
        }
        int tmp = nums[i]; nums[i] = nums[smallest]; nums[smallest] = tmp;
    }
    return nums;
}`,
 cs:`public static int[] SelectionSort(int[] nums)
{
    int n = nums.Length;
    for (int i = 0; i < n; i++)
    {
        int smallest = i;
        // find the index of the smallest number in nums[i..end]
        for (int j = i + 1; j < n; j++)
        {
            if (nums[j] < nums[smallest]) smallest = j;
        }
        int tmp = nums[i]; nums[i] = nums[smallest]; nums[smallest] = tmp;
    }
    return nums;
}`},
 why:'After step i, the first i+1 numbers are the smallest ones in sorted order. It makes at most n swaps, which is useful when swapping is costly.',big:'Time O(n²), Space O(1)'},

{id:'b3',cat:'Sorting & Searching',lvl:'E',t:'Insertion Sort',
 q:'Sort a list in ascending order using insertion sort: take each number and insert it into its correct place among the numbers before it.',
 ex:[['nums = [12, 11, 13, 5, 6]','[5, 6, 11, 12, 13]']],
 sig:{name:'insertion_sort',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[12,11,13,5,6]],[5,6,11,12,13]],[[[1,2,3]],[1,2,3]],[[[3,2,1]],[1,2,3]],[[[]],[]],[[[0,-1,0]],[-1,0,0]]],
 hints:['Keep the left part of the list sorted.','Pick the next number, shift bigger numbers one step right, then drop it into the gap.'],
 sol:{py:`def insertion_sort(nums: list[int]) -> list[int]:
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        # shift bigger numbers one place to the right
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key        # drop the number into the gap
    return nums`,
 java:`static int[] insertionSort(int[] nums) {
    for (int i = 1; i < nums.length; i++) {
        int key = nums[i];
        int j = i - 1;
        // shift bigger numbers one place to the right
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j];
            j--;
        }
        nums[j + 1] = key;       // drop the number into the gap
    }
    return nums;
}`,
 cs:`public static int[] InsertionSort(int[] nums)
{
    for (int i = 1; i < nums.Length; i++)
    {
        int key = nums[i];
        int j = i - 1;
        // shift bigger numbers one place to the right
        while (j >= 0 && nums[j] > key)
        {
            nums[j + 1] = nums[j];
            j--;
        }
        nums[j + 1] = key;       // drop the number into the gap
    }
    return nums;
}`},
 why:'It works like sorting playing cards in your hand. It is very fast on lists that are already almost sorted.',big:'Time O(n²) worst, O(n) if nearly sorted · Space O(1)'},

{id:'b4',cat:'Sorting & Searching',lvl:'E',t:'Binary Search',
 q:'Given a sorted list and a target, return the index of the target, or -1 if it is not in the list. Use binary search.',
 ex:[['nums = [1, 3, 5, 7, 9], target = 7','3'],['nums = [1, 3, 5], target = 4','-1']],
 sig:{name:'binary_search',args:[['nums','int[]'],['target','int']],ret:'int'},
 tests:[[[[1,3,5,7,9],7],3],[[[1,3,5],4],-1],[[[],1],-1],[[[2],2],0],[[[1,2,3,4,5,6],1],0],[[[1,2,3,4,5,6],6],5]],
 hints:['Look at the middle element first.','If the target is bigger, search only the right half; if smaller, search only the left half.'],
 sol:{py:`def binary_search(nums: list[int], target: int) -> int:
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            low = mid + 1        # target is in the right half
        else:
            high = mid - 1       # target is in the left half
    return -1`,
 java:`static int binarySearch(int[] nums, int target) {
    int low = 0, high = nums.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;   // avoids overflow
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) low = mid + 1;   // right half
        else high = mid - 1;                     // left half
    }
    return -1;
}`,
 cs:`public static int BinarySearch(int[] nums, int target)
{
    int low = 0, high = nums.Length - 1;
    while (low <= high)
    {
        int mid = low + (high - low) / 2;   // avoids overflow
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) low = mid + 1;   // right half
        else high = mid - 1;                     // left half
    }
    return -1;
}`},
 why:'Each step throws away half of the remaining list, so even a million items need only about 20 checks.',big:'Time O(log n), Space O(1)'},

{id:'b5',cat:'Sorting & Searching',lvl:'M',t:'First and Last Position',
 q:'Given a sorted list and a target, return [first index, last index] of the target. Return [-1, -1] if it is not found.',
 ex:[['nums = [5, 7, 7, 8, 8, 10], target = 8','[3, 4]']],
 sig:{name:'search_range',args:[['nums','int[]'],['target','int']],ret:'int[]'},
 tests:[[[[5,7,7,8,8,10],8],[3,4]],[[[5,7,7,8,8,10],6],[-1,-1]],[[[],0],[-1,-1]],[[[2,2,2],2],[0,2]],[[[1],1],[0,0]]],
 hints:['Run binary search twice.','When you find the target, do not stop: keep going left for the first index, or right for the last index.'],
 sol:{py:`def search_range(nums: list[int], target: int) -> list[int]:
    def find(go_left):
        low, high, found = 0, len(nums) - 1, -1
        while low <= high:
            mid = (low + high) // 2
            if nums[mid] == target:
                found = mid
                if go_left:
                    high = mid - 1   # keep looking to the left
                else:
                    low = mid + 1    # keep looking to the right
            elif nums[mid] < target:
                low = mid + 1
            else:
                high = mid - 1
        return found
    return [find(True), find(False)]`,
 java:`static int[] searchRange(int[] nums, int target) {
    return new int[]{find(nums, target, true), find(nums, target, false)};
}

static int find(int[] nums, int target, boolean goLeft) {
    int low = 0, high = nums.length - 1, found = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) {
            found = mid;
            if (goLeft) high = mid - 1;   // keep looking to the left
            else low = mid + 1;           // keep looking to the right
        } else if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return found;
}`,
 cs:`public static int[] SearchRange(int[] nums, int target)
{
    return new int[] { Find(nums, target, true), Find(nums, target, false) };
}

static int Find(int[] nums, int target, bool goLeft)
{
    int low = 0, high = nums.Length - 1, found = -1;
    while (low <= high)
    {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target)
        {
            found = mid;
            if (goLeft) high = mid - 1;   // keep looking to the left
            else low = mid + 1;           // keep looking to the right
        }
        else if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return found;
}`},
 why:'Two binary searches find the left edge and the right edge of the block of equal numbers, still in logarithmic time.',big:'Time O(log n), Space O(1)'},

{id:'b6',cat:'Sorting & Searching',lvl:'E',t:'Search Insert Position',
 q:'Given a sorted list and a target, return its index if found. Otherwise return the index where it would be inserted to keep the list sorted.',
 ex:[['nums = [1, 3, 5, 6], target = 5','2'],['nums = [1, 3, 5, 6], target = 2','1']],
 sig:{name:'search_insert',args:[['nums','int[]'],['target','int']],ret:'int'},
 tests:[[[[1,3,5,6],5],2],[[[1,3,5,6],2],1],[[[1,3,5,6],7],4],[[[1,3,5,6],0],0],[[[],3],0]],
 hints:['Use binary search.','When the loop ends without finding the target, "low" is exactly the insert position.'],
 sol:{py:`def search_insert(nums: list[int], target: int) -> int:
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return low       # first position with a bigger number`,
 java:`static int searchInsert(int[] nums, int target) {
    int low = 0, high = nums.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return low;      // first position with a bigger number
}`,
 cs:`public static int SearchInsert(int[] nums, int target)
{
    int low = 0, high = nums.Length - 1;
    while (low <= high)
    {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return low;      // first position with a bigger number
}`},
 why:'When binary search fails, low has moved just past every smaller number, so it points to where the target belongs.',big:'Time O(log n), Space O(1)'},

{id:'b7',cat:'Sorting & Searching',lvl:'M',t:'Sort 0s, 1s and 2s',
 q:'A list contains only 0, 1 and 2. Sort it in one pass without counting or a built-in sort (Dutch National Flag problem).',
 ex:[['nums = [2, 0, 2, 1, 1, 0]','[0, 0, 1, 1, 2, 2]']],
 sig:{name:'sort_colors',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[2,0,2,1,1,0]],[0,0,1,1,2,2]],[[[2,0,1]],[0,1,2]],[[[0]],[0]],[[[]],[]],[[[1,1,1]],[1,1,1]],[[[2,2,0,0]],[0,0,2,2]]],
 hints:['Use three pointers: low (next place for 0), mid (current), high (next place for 2).','A 0 is swapped to low, a 2 is swapped to high, and a 1 just moves mid forward.'],
 sol:{py:`def sort_colors(nums: list[int]) -> list[int]:
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:  # 2: send it to the end, check the swapped-in number next
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
    return nums`,
 java:`static int[] sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            int t = nums[low]; nums[low] = nums[mid]; nums[mid] = t;
            low++; mid++;
        } else if (nums[mid] == 1) {
            mid++;
        } else {   // 2: send it to the end, check the swapped-in number next
            int t = nums[mid]; nums[mid] = nums[high]; nums[high] = t;
            high--;
        }
    }
    return nums;
}`,
 cs:`public static int[] SortColors(int[] nums)
{
    int low = 0, mid = 0, high = nums.Length - 1;
    while (mid <= high)
    {
        if (nums[mid] == 0)
        {
            int t = nums[low]; nums[low] = nums[mid]; nums[mid] = t;
            low++; mid++;
        }
        else if (nums[mid] == 1) mid++;
        else   // 2: send it to the end, check the swapped-in number next
        {
            int t = nums[mid]; nums[mid] = nums[high]; nums[high] = t;
            high--;
        }
    }
    return nums;
}`},
 why:'Everything before low is 0, everything after high is 2, and the middle is sorted as mid moves, so one pass is enough.',big:'Time O(n), Space O(1)'},

{id:'b8',cat:'Sorting & Searching',lvl:'M',t:'Kth Smallest Element',
 q:'Return the k-th smallest number in an unsorted list (k starts at 1). Do not use a built-in sort.',
 ex:[['nums = [7, 10, 4, 3, 20, 15], k = 3','7']],
 sig:{name:'kth_smallest',args:[['nums','int[]'],['k','int']],ret:'int'},
 tests:[[[[7,10,4,3,20,15],3],7],[[[7,10,4,3,20,15],1],3],[[[7,10,4,3,20,15],6],20],[[[5],1],5],[[[2,1,2,1],2],1]],
 hints:['You only need the first k positions in order.','Run k rounds of selection sort: each round moves the next smallest number into place.'],
 sol:{py:`def kth_smallest(nums: list[int], k: int) -> int:
    # k rounds of selection sort place the k smallest numbers at the front
    for i in range(k):
        smallest = i
        for j in range(i + 1, len(nums)):
            if nums[j] < nums[smallest]:
                smallest = j
        nums[i], nums[smallest] = nums[smallest], nums[i]
    return nums[k - 1]`,
 java:`static int kthSmallest(int[] nums, int k) {
    // k rounds of selection sort place the k smallest numbers at the front
    for (int i = 0; i < k; i++) {
        int smallest = i;
        for (int j = i + 1; j < nums.length; j++) {
            if (nums[j] < nums[smallest]) smallest = j;
        }
        int t = nums[i]; nums[i] = nums[smallest]; nums[smallest] = t;
    }
    return nums[k - 1];
}`,
 cs:`public static int KthSmallest(int[] nums, int k)
{
    // k rounds of selection sort place the k smallest numbers at the front
    for (int i = 0; i < k; i++)
    {
        int smallest = i;
        for (int j = i + 1; j < nums.Length; j++)
        {
            if (nums[j] < nums[smallest]) smallest = j;
        }
        int t = nums[i]; nums[i] = nums[smallest]; nums[smallest] = t;
    }
    return nums[k - 1];
}`},
 why:'We stop selection sort after k rounds instead of sorting everything. For large inputs, a heap or Quickselect is faster.',big:'Time O(n·k), Space O(1)'},

{id:'b9',cat:'Sorting & Searching',lvl:'M',t:'Integer Square Root',
 q:'Return the square root of a non-negative number, rounded down, without using a built-in square root function.',
 ex:[['x = 8','2'],['x = 16','4']],
 sig:{name:'my_sqrt',args:[['x','int']],ret:'int'},
 tests:[[[8],2],[[16],4],[[0],0],[[1],1],[[15],3],[[2147395599],46339]],
 hints:['The answer is between 0 and x, and the squares are in sorted order.','Binary search for the largest number whose square is not bigger than x.'],
 sol:{py:`def my_sqrt(x: int) -> int:
    low, high, answer = 0, x, 0
    while low <= high:
        mid = (low + high) // 2
        if mid * mid <= x:
            answer = mid      # mid works, try a bigger one
            low = mid + 1
        else:
            high = mid - 1
    return answer`,
 java:`static int mySqrt(int x) {
    long low = 0, high = x, answer = 0;   // long avoids overflow of mid * mid
    while (low <= high) {
        long mid = (low + high) / 2;
        if (mid * mid <= x) {
            answer = mid;     // mid works, try a bigger one
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return (int) answer;
}`,
 cs:`public static int MySqrt(int x)
{
    long low = 0, high = x, answer = 0;   // long avoids overflow of mid * mid
    while (low <= high)
    {
        long mid = (low + high) / 2;
        if (mid * mid <= x)
        {
            answer = mid;     // mid works, try a bigger one
            low = mid + 1;
        }
        else high = mid - 1;
    }
    return (int)answer;
}`},
 why:'Binary search works on any yes/no question that flips once — here, "is mid² ≤ x?".',big:'Time O(log x), Space O(1)'},

/* ============================ RECURSION ============================ */
{id:'r1',cat:'Recursion',lvl:'E',t:'Power of a Number',
 q:'Return x raised to the power n (n ≥ 0) using recursion, without the ** operator or a power function.',
 ex:[['x = 2, n = 10','1024'],['x = 5, n = 0','1']],
 sig:{name:'power',args:[['x','int'],['n','int']],ret:'int'},
 tests:[[[2,10],1024],[[5,0],1],[[3,3],27],[[-2,3],-8],[[7,1],7],[[2,15],32768]],
 hints:['Base case: anything to the power 0 is 1.','Fast version: x^n = (x^(n/2))², times x once more if n is odd.'],
 sol:{py:`def power(x: int, n: int) -> int:
    if n == 0:                     # base case
        return 1
    half = power(x, n // 2)        # solve the smaller problem once
    if n % 2 == 0:
        return half * half
    return half * half * x`,
 java:`static int power(int x, int n) {
    if (n == 0) return 1;              // base case
    int half = power(x, n / 2);        // solve the smaller problem once
    return n % 2 == 0 ? half * half : half * half * x;
}`,
 cs:`public static int Power(int x, int n)
{
    if (n == 0) return 1;              // base case
    int half = Power(x, n / 2);        // solve the smaller problem once
    return n % 2 == 0 ? half * half : half * half * x;
}`},
 why:'Halving n each call needs only about log n calls instead of n multiplications. This is called fast exponentiation.',big:'Time O(log n), Space O(log n) for the call stack'},

{id:'r2',cat:'Recursion',lvl:'E',t:'Sum of First N Numbers',
 q:'Return 1 + 2 + ... + n using recursion (no loop and no formula).',
 ex:[['n = 5','15']],
 sig:{name:'sum_to_n',args:[['n','int']],ret:'int'},
 tests:[[[5],15],[[1],1],[[0],0],[[10],55],[[100],5050]],
 hints:['Base case: the sum up to 0 is 0.','sum(n) = n + sum(n - 1).'],
 sol:{py:`def sum_to_n(n: int) -> int:
    if n <= 0:                 # base case
        return 0
    return n + sum_to_n(n - 1) # n plus the sum of the smaller problem`,
 java:`static int sumToN(int n) {
    if (n <= 0) return 0;          // base case
    return n + sumToN(n - 1);      // n plus the sum of the smaller problem
}`,
 cs:`public static int SumToN(int n)
{
    if (n <= 0) return 0;          // base case
    return n + SumToN(n - 1);      // n plus the sum of the smaller problem
}`},
 why:'Every recursive function needs a base case that stops it and a step that moves towards the base case.',big:'Time O(n), Space O(n) for the call stack'},

{id:'r3',cat:'Recursion',lvl:'E',t:'Sum of a List Recursively',
 q:'Return the sum of all numbers in a list using recursion (no loop, no built-in sum).',
 ex:[['nums = [1, 2, 3, 4]','10']],
 sig:{name:'list_sum',args:[['nums','int[]']],ret:'int'},
 tests:[[[[1,2,3,4]],10],[[[]],0],[[[5]],5],[[[-1,1,-2,2]],0],[[[10,20,30]],60]],
 hints:['Pass the current index into a helper function.','Base case: when the index reaches the end, return 0.'],
 sol:{py:`def list_sum(nums: list[int]) -> int:
    def helper(i):
        if i == len(nums):         # base case: no numbers left
            return 0
        return nums[i] + helper(i + 1)
    return helper(0)`,
 java:`static int listSum(int[] nums) {
    return helper(nums, 0);
}

static int helper(int[] nums, int i) {
    if (i == nums.length) return 0;     // base case: no numbers left
    return nums[i] + helper(nums, i + 1);
}`,
 cs:`public static int ListSum(int[] nums)
{
    return Helper(nums, 0);
}

static int Helper(int[] nums, int i)
{
    if (i == nums.Length) return 0;     // base case: no numbers left
    return nums[i] + Helper(nums, i + 1);
}`},
 why:'Passing an index instead of slicing the list avoids copying it on every call.',big:'Time O(n), Space O(n) for the call stack'},

{id:'r4',cat:'Recursion',lvl:'E',t:'Decimal to Binary',
 q:'Convert a non-negative number to its binary string using recursion, without a built-in converter.',
 ex:[['n = 10','"1010"'],['n = 0','"0"']],
 sig:{name:'to_binary',args:[['n','int']],ret:'str'},
 tests:[[[10],'1010'],[[0],'0'],[[1],'1'],[[2],'10'],[[255],'11111111'],[[37],'100101']],
 hints:['The last binary digit is n % 2.','The other digits are the binary of n // 2.'],
 sol:{py:`def to_binary(n: int) -> str:
    if n < 2:                          # base case: 0 or 1
        return str(n)
    return to_binary(n // 2) + str(n % 2)`,
 java:`static String toBinary(int n) {
    if (n < 2) return String.valueOf(n);       // base case: 0 or 1
    return toBinary(n / 2) + (n % 2);
}`,
 cs:`public static string ToBinary(int n)
{
    if (n < 2) return n.ToString();            // base case: 0 or 1
    return ToBinary(n / 2) + (n % 2);
}`},
 why:'Dividing by 2 removes the last binary digit, and the remainder is that digit. Recursion builds the digits from left to right.',big:'Time O(log n), Space O(log n)'},

{id:'r5',cat:'Recursion',lvl:'E',t:'Count Down',
 q:'Return a list of numbers from n down to 1 using recursion.',
 ex:[['n = 5','[5, 4, 3, 2, 1]']],
 sig:{name:'count_down',args:[['n','int']],ret:'int[]'},
 tests:[[[5],[5,4,3,2,1]],[[1],[1]],[[0],[]],[[3],[3,2,1]]],
 hints:['Add n to the list, then call the function for n - 1.','Stop when n reaches 0.'],
 sol:{py:`def count_down(n: int) -> list[int]:
    result = []
    def go(k):
        if k == 0:             # base case
            return
        result.append(k)
        go(k - 1)
    go(n)
    return result`,
 java:`static int[] countDown(int n) {
    int[] result = new int[n];
    fill(result, 0, n);
    return result;
}

static void fill(int[] result, int i, int k) {
    if (k == 0) return;        // base case
    result[i] = k;
    fill(result, i + 1, k - 1);
}`,
 cs:`public static int[] CountDown(int n)
{
    var result = new List<int>();
    Go(result, n);
    return result.ToArray();
}

static void Go(List<int> result, int k)
{
    if (k == 0) return;        // base case
    result.Add(k);
    Go(result, k - 1);
}`},
 why:'The value is added before the recursive call, so the numbers come out in decreasing order.',big:'Time O(n), Space O(n)'},

{id:'r6',cat:'Recursion',lvl:'M',t:'Climbing Stairs',
 q:'You can climb 1 or 2 steps at a time. Return the number of different ways to reach the top of n stairs.',
 ex:[['n = 3','3  (1+1+1, 1+2, 2+1)'],['n = 5','8']],
 sig:{name:'climb_stairs',args:[['n','int']],ret:'int'},
 tests:[[[1],1],[[2],2],[[3],3],[[5],8],[[10],89],[[30],1346269]],
 hints:['To reach step n, your last move came from step n-1 or step n-2.','ways(n) = ways(n-1) + ways(n-2). Save answers in a dictionary (memoization) so each n is solved once.'],
 sol:{py:`def climb_stairs(n: int) -> int:
    memo = {}
    def ways(k):
        if k <= 2:                 # base cases: 1 way for 1 step, 2 ways for 2 steps
            return k
        if k in memo:
            return memo[k]
        memo[k] = ways(k - 1) + ways(k - 2)
        return memo[k]
    return ways(n)`,
 java:`static int climbStairs(int n) {
    return ways(n, new HashMap<>());
}

static int ways(int k, Map<Integer, Integer> memo) {
    if (k <= 2) return k;                   // base cases
    if (memo.containsKey(k)) return memo.get(k);
    int r = ways(k - 1, memo) + ways(k - 2, memo);
    memo.put(k, r);
    return r;
}`,
 cs:`public static int ClimbStairs(int n)
{
    return Ways(n, new Dictionary<int, int>());
}

static int Ways(int k, Dictionary<int, int> memo)
{
    if (k <= 2) return k;                   // base cases
    if (memo.ContainsKey(k)) return memo[k];
    int r = Ways(k - 1, memo) + Ways(k - 2, memo);
    memo[k] = r;
    return r;
}`},
 why:'Without the memo dictionary the same steps are solved again and again (exponential time). Memoization makes it linear.',big:'Time O(n), Space O(n)'},

{id:'r7',cat:'Recursion',lvl:'M',t:'Tower of Hanoi Moves',
 q:'Return the minimum number of moves needed to move n disks from one rod to another in the Tower of Hanoi puzzle. Solve it with recursion.',
 ex:[['n = 3','7']],
 sig:{name:'hanoi_moves',args:[['n','int']],ret:'int'},
 tests:[[[1],1],[[2],3],[[3],7],[[0],0],[[10],1023]],
 hints:['Move n-1 disks to the spare rod, move the biggest disk, then move the n-1 disks on top of it.','moves(n) = moves(n-1) + 1 + moves(n-1).'],
 sol:{py:`def hanoi_moves(n: int) -> int:
    if n == 0:                         # no disks, no moves
        return 0
    # move n-1 away, move the largest disk, move n-1 back on top
    return hanoi_moves(n - 1) + 1 + hanoi_moves(n - 1)`,
 java:`static int hanoiMoves(int n) {
    if (n == 0) return 0;              // no disks, no moves
    // move n-1 away, move the largest disk, move n-1 back on top
    return hanoiMoves(n - 1) + 1 + hanoiMoves(n - 1);
}`,
 cs:`public static int HanoiMoves(int n)
{
    if (n == 0) return 0;              // no disks, no moves
    // move n-1 away, move the largest disk, move n-1 back on top
    return HanoiMoves(n - 1) + 1 + HanoiMoves(n - 1);
}`},
 why:'The recursion follows the real moves. The answer works out to 2ⁿ − 1, which shows how fast recursive problems can grow.',big:'Time O(2ⁿ), Space O(n)'},

{id:'r8',cat:'Recursion',lvl:'M',t:'Generate All Subsets',
 q:'Return every subset of a list of distinct numbers. For each number, first include it and then skip it, so [1, 2] gives [[], [1], [1, 2], [2]] in that order (start with the empty subset, then grow from left to right).',
 ex:[['nums = [1, 2, 3]','[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]']],
 sig:{name:'subsets',args:[['nums','int[]']],ret:'int[][]'},
 tests:[[[[1,2,3]],[[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]]],[[[]],[[]]],[[[5]],[[],[5]]],[[[1,2]],[[],[1],[1,2],[2]]]],
 hints:['Backtracking: save the current subset, then try adding each later number one by one.','After the recursive call, remove the number again (undo) and try the next one.'],
 sol:{py:`def subsets(nums: list[int]) -> list[list[int]]:
    result = []
    current = []
    def backtrack(start):
        result.append(list(current))       # save a copy of this subset
        for i in range(start, len(nums)):
            current.append(nums[i])        # choose
            backtrack(i + 1)               # explore
            current.pop()                  # undo the choice
    backtrack(0)
    return result`,
 java:`static int[][] subsets(int[] nums) {
    List<int[]> result = new ArrayList<>();
    backtrack(nums, 0, new ArrayList<>(), result);
    return result.toArray(new int[0][]);
}

static void backtrack(int[] nums, int start, List<Integer> current, List<int[]> result) {
    int[] copy = new int[current.size()];       // save a copy of this subset
    for (int i = 0; i < copy.length; i++) copy[i] = current.get(i);
    result.add(copy);
    for (int i = start; i < nums.length; i++) {
        current.add(nums[i]);                   // choose
        backtrack(nums, i + 1, current, result); // explore
        current.remove(current.size() - 1);     // undo the choice
    }
}`,
 cs:`public static int[][] Subsets(int[] nums)
{
    var result = new List<int[]>();
    Backtrack(nums, 0, new List<int>(), result);
    return result.ToArray();
}

static void Backtrack(int[] nums, int start, List<int> current, List<int[]> result)
{
    result.Add(current.ToArray());              // save a copy of this subset
    for (int i = start; i < nums.Length; i++)
    {
        current.Add(nums[i]);                   // choose
        Backtrack(nums, i + 1, current, result); // explore
        current.RemoveAt(current.Count - 1);    // undo the choice
    }
}`},
 why:'Choose, explore, undo is the backtracking pattern used for subsets, permutations, combinations and puzzles like N-Queens.',big:'Time O(n · 2ⁿ), Space O(n) besides the output'},

{id:'r9',cat:'Recursion',lvl:'M',t:'Permutations of a String',
 q:'Return all arrangements of a string with distinct letters. Build them by picking each unused letter in order from left to right, so "ab" gives ["ab", "ba"].',
 ex:[['s = "abc"','["abc", "acb", "bac", "bca", "cab", "cba"]']],
 sig:{name:'permutations',args:[['s','str']],ret:'str[]'},
 tests:[[['abc'],['abc','acb','bac','bca','cab','cba']],[['ab'],['ab','ba']],[['a'],['a']],[['xyz'],['xyz','xzy','yxz','yzx','zxy','zyx']]],
 hints:['Keep a list of which letters are already used.','When the current word has the full length, save it; otherwise try every unused letter, then undo.'],
 sol:{py:`def permutations(s: str) -> list[str]:
    result = []
    used = [False] * len(s)
    def build(current):
        if len(current) == len(s):         # a full arrangement
            result.append(current)
            return
        for i in range(len(s)):
            if not used[i]:
                used[i] = True             # choose
                build(current + s[i])      # explore
                used[i] = False            # undo
    build("")
    return result`,
 java:`static String[] permutations(String s) {
    List<String> result = new ArrayList<>();
    build(s, "", new boolean[s.length()], result);
    return result.toArray(new String[0]);
}

static void build(String s, String current, boolean[] used, List<String> result) {
    if (current.length() == s.length()) {       // a full arrangement
        result.add(current);
        return;
    }
    for (int i = 0; i < s.length(); i++) {
        if (!used[i]) {
            used[i] = true;                     // choose
            build(s, current + s.charAt(i), used, result);   // explore
            used[i] = false;                    // undo
        }
    }
}`,
 cs:`public static string[] Permutations(string s)
{
    var result = new List<string>();
    Build(s, "", new bool[s.Length], result);
    return result.ToArray();
}

static void Build(string s, string current, bool[] used, List<string> result)
{
    if (current.Length == s.Length)             // a full arrangement
    {
        result.Add(current);
        return;
    }
    for (int i = 0; i < s.Length; i++)
    {
        if (!used[i])
        {
            used[i] = true;                     // choose
            Build(s, current + s[i], used, result);   // explore
            used[i] = false;                    // undo
        }
    }
}`},
 why:'A string of n letters has n! arrangements. The used array makes sure every letter appears exactly once in each arrangement.',big:'Time O(n · n!), Space O(n) besides the output'}
]);
