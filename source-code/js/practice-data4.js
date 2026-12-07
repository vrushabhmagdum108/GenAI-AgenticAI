/* Coding practice — batch 4: Matrix (8) + Stack & Queue (8) + Two Pointers & Sliding Window (9).
   Same format as batch 1. Solutions are interview-style: loops, indexing, lists, stacks and dictionaries only. */
window.PRACTICE = (window.PRACTICE || []).concat([
/* ============================ MATRIX ============================ */
{id:'m1',cat:'Matrix (2D Lists)',lvl:'E',t:'Transpose a Matrix',
 q:'Return the transpose of a matrix: row i becomes column i.',
 ex:[['matrix = [[1, 2, 3], [4, 5, 6]]','[[1, 4], [2, 5], [3, 6]]']],
 sig:{name:'transpose',args:[['matrix','int[][]']],ret:'int[][]'},
 tests:[[[[[1,2,3],[4,5,6]]],[[1,4],[2,5],[3,6]]],[[[[1,2],[3,4]]],[[1,3],[2,4]]],[[[[7]]],[[7]]],[[[[1,2,3]]],[[1],[2],[3]]]],
 hints:['The result has as many rows as the input has columns.','result[c][r] = matrix[r][c].'],
 sol:{py:`def transpose(matrix: list[list[int]]) -> list[list[int]]:
    rows, cols = len(matrix), len(matrix[0])
    result = []
    for c in range(cols):
        new_row = []
        for r in range(rows):
            new_row.append(matrix[r][c])   # column c becomes row c
        result.append(new_row)
    return result`,
 java:`static int[][] transpose(int[][] matrix) {
    int rows = matrix.length, cols = matrix[0].length;
    int[][] result = new int[cols][rows];
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            result[c][r] = matrix[r][c];   // column c becomes row c
    return result;
}`,
 cs:`public static int[][] Transpose(int[][] matrix)
{
    int rows = matrix.Length, cols = matrix[0].Length;
    var result = new int[cols][];
    for (int c = 0; c < cols; c++)
    {
        result[c] = new int[rows];
        for (int r = 0; r < rows; r++)
            result[c][r] = matrix[r][c];   // column c becomes row c
    }
    return result;
}`},
 why:'Swapping row and column indexes flips the matrix over its diagonal. A 2 × 3 matrix becomes 3 × 2.',big:'Time O(r·c), Space O(r·c)'},

{id:'m2',cat:'Matrix (2D Lists)',lvl:'E',t:'Diagonal Sum',
 q:'Return the sum of both diagonals of a square matrix. Count the centre cell only once.',
 ex:[['mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]','25  (1+5+9 + 3+7)']],
 sig:{name:'diagonal_sum',args:[['mat','int[][]']],ret:'int'},
 tests:[[[[[1,2,3],[4,5,6],[7,8,9]]],25],[[[[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,1,1,1]]],8],[[[[5]]],5],[[[[1,2],[3,4]]],10]],
 hints:['The main diagonal is mat[i][i]; the other one is mat[i][n-1-i].','When i == n-1-i you are on the centre cell, so add it once.'],
 sol:{py:`def diagonal_sum(mat: list[list[int]]) -> int:
    n = len(mat)
    total = 0
    for i in range(n):
        total += mat[i][i]                 # main diagonal
        if i != n - 1 - i:                 # skip the centre twice
            total += mat[i][n - 1 - i]     # other diagonal
    return total`,
 java:`static int diagonalSum(int[][] mat) {
    int n = mat.length, total = 0;
    for (int i = 0; i < n; i++) {
        total += mat[i][i];                    // main diagonal
        if (i != n - 1 - i) total += mat[i][n - 1 - i];   // other diagonal
    }
    return total;
}`,
 cs:`public static int DiagonalSum(int[][] mat)
{
    int n = mat.Length, total = 0;
    for (int i = 0; i < n; i++)
    {
        total += mat[i][i];                    // main diagonal
        if (i != n - 1 - i) total += mat[i][n - 1 - i];   // other diagonal
    }
    return total;
}`},
 why:'One loop visits both diagonals at the same time. The centre cell only exists when n is odd.',big:'Time O(n), Space O(1)'},

{id:'m3',cat:'Matrix (2D Lists)',lvl:'E',t:'Add Two Matrices',
 q:'Return the sum of two matrices of the same size (add matching cells).',
 ex:[['a = [[1, 2], [3, 4]], b = [[5, 6], [7, 8]]','[[6, 8], [10, 12]]']],
 sig:{name:'add_matrices',args:[['a','int[][]'],['b','int[][]']],ret:'int[][]'},
 tests:[[[[[1,2],[3,4]],[[5,6],[7,8]]],[[6,8],[10,12]]],[[[[0]],[[0]]],[[0]]],[[[[1,-1,2]],[[-1,1,3]]],[[0,0,5]]]],
 hints:['Use two loops, one for rows and one for columns.','result[r][c] = a[r][c] + b[r][c].'],
 sol:{py:`def add_matrices(a: list[list[int]], b: list[list[int]]) -> list[list[int]]:
    result = []
    for r in range(len(a)):
        row = []
        for c in range(len(a[0])):
            row.append(a[r][c] + b[r][c])   # add matching cells
        result.append(row)
    return result`,
 java:`static int[][] addMatrices(int[][] a, int[][] b) {
    int[][] result = new int[a.length][a[0].length];
    for (int r = 0; r < a.length; r++)
        for (int c = 0; c < a[0].length; c++)
            result[r][c] = a[r][c] + b[r][c];   // add matching cells
    return result;
}`,
 cs:`public static int[][] AddMatrices(int[][] a, int[][] b)
{
    var result = new int[a.Length][];
    for (int r = 0; r < a.Length; r++)
    {
        result[r] = new int[a[0].Length];
        for (int c = 0; c < a[0].Length; c++)
            result[r][c] = a[r][c] + b[r][c];   // add matching cells
    }
    return result;
}`},
 why:'Matrix addition is cell by cell, so both matrices must have the same number of rows and columns.',big:'Time O(r·c), Space O(r·c)'},

{id:'m4',cat:'Matrix (2D Lists)',lvl:'M',t:'Multiply Two Matrices',
 q:'Multiply matrix a (r × k) by matrix b (k × c) and return the r × c result.',
 ex:[['a = [[1, 2], [3, 4]], b = [[5, 6], [7, 8]]','[[19, 22], [43, 50]]']],
 sig:{name:'multiply',args:[['a','int[][]'],['b','int[][]']],ret:'int[][]'},
 tests:[[[[[1,2],[3,4]],[[5,6],[7,8]]],[[19,22],[43,50]]],[[[[1,2,3]],[[4],[5],[6]]],[[32]]],[[[[2]],[[3]]],[[6]]],[[[[1,0],[0,1]],[[9,8],[7,6]]],[[9,8],[7,6]]]],
 hints:['Each result cell is a row of a times a column of b.','result[i][j] = sum of a[i][t] * b[t][j] for every t.'],
 sol:{py:`def multiply(a: list[list[int]], b: list[list[int]]) -> list[list[int]]:
    rows, inner, cols = len(a), len(b), len(b[0])
    result = []
    for i in range(rows):
        row = []
        for j in range(cols):
            total = 0
            for t in range(inner):          # row i of a · column j of b
                total += a[i][t] * b[t][j]
            row.append(total)
        result.append(row)
    return result`,
 java:`static int[][] multiply(int[][] a, int[][] b) {
    int rows = a.length, inner = b.length, cols = b[0].length;
    int[][] result = new int[rows][cols];
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            for (int t = 0; t < inner; t++)     // row i of a · column j of b
                result[i][j] += a[i][t] * b[t][j];
    return result;
}`,
 cs:`public static int[][] Multiply(int[][] a, int[][] b)
{
    int rows = a.Length, inner = b.Length, cols = b[0].Length;
    var result = new int[rows][];
    for (int i = 0; i < rows; i++)
    {
        result[i] = new int[cols];
        for (int j = 0; j < cols; j++)
            for (int t = 0; t < inner; t++)     // row i of a · column j of b
                result[i][j] += a[i][t] * b[t][j];
    }
    return result;
}`},
 why:'This is the same dot-product operation that neural networks and attention layers run billions of times on GPUs.',big:'Time O(r·k·c), Space O(r·c)'},

{id:'m5',cat:'Matrix (2D Lists)',lvl:'M',t:'Rotate a Matrix 90° Clockwise',
 q:'Rotate a square matrix 90 degrees clockwise in place and return it.',
 ex:[['matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]','[[7, 4, 1], [8, 5, 2], [9, 6, 3]]']],
 sig:{name:'rotate',args:[['matrix','int[][]']],ret:'int[][]'},
 tests:[[[[[1,2,3],[4,5,6],[7,8,9]]],[[7,4,1],[8,5,2],[9,6,3]]],[[[[1,2],[3,4]]],[[3,1],[4,2]]],[[[[1]]],[[1]]],[[[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]],[[13,9,5,1],[14,10,6,2],[15,11,7,3],[16,12,8,4]]]],
 hints:['First transpose the matrix (swap matrix[i][j] with matrix[j][i]).','Then reverse each row by swapping from both ends.'],
 sol:{py:`def rotate(matrix: list[list[int]]) -> list[list[int]]:
    n = len(matrix)
    # step 1: transpose (swap across the main diagonal)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    # step 2: reverse every row
    for row in matrix:
        left, right = 0, n - 1
        while left < right:
            row[left], row[right] = row[right], row[left]
            left += 1
            right -= 1
    return matrix`,
 java:`static int[][] rotate(int[][] matrix) {
    int n = matrix.length;
    // step 1: transpose (swap across the main diagonal)
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            int t = matrix[i][j]; matrix[i][j] = matrix[j][i]; matrix[j][i] = t;
        }
    // step 2: reverse every row
    for (int[] row : matrix)
        for (int l = 0, r = n - 1; l < r; l++, r--) {
            int t = row[l]; row[l] = row[r]; row[r] = t;
        }
    return matrix;
}`,
 cs:`public static int[][] Rotate(int[][] matrix)
{
    int n = matrix.Length;
    // step 1: transpose (swap across the main diagonal)
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
        {
            int t = matrix[i][j]; matrix[i][j] = matrix[j][i]; matrix[j][i] = t;
        }
    // step 2: reverse every row
    foreach (int[] row in matrix)
        for (int l = 0, r = n - 1; l < r; l++, r--)
        {
            int t = row[l]; row[l] = row[r]; row[r] = t;
        }
    return matrix;
}`},
 why:'Transpose + reverse each row = a clockwise turn, done in place without an extra matrix.',big:'Time O(n²), Space O(1)'},

{id:'m6',cat:'Matrix (2D Lists)',lvl:'M',t:'Spiral Order',
 q:'Return all numbers of a matrix in spiral order: right along the top, down the right side, left along the bottom, up the left side, then repeat inside.',
 ex:[['matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]','[1, 2, 3, 6, 9, 8, 7, 4, 5]']],
 sig:{name:'spiral_order',args:[['matrix','int[][]']],ret:'int[]'},
 tests:[[[[[1,2,3],[4,5,6],[7,8,9]]],[1,2,3,6,9,8,7,4,5]],[[[[1,2,3,4],[5,6,7,8],[9,10,11,12]]],[1,2,3,4,8,12,11,10,9,5,6,7]],[[[[1]]],[1]],[[[[1,2],[3,4]]],[1,2,4,3]],[[[[1],[2],[3]]],[1,2,3]]],
 hints:['Keep four borders: top, bottom, left and right.','After walking one side, move that border inwards. Check the borders still make sense before walking back.'],
 sol:{py:`def spiral_order(matrix: list[list[int]]) -> list[int]:
    result = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):          # top row, left -> right
            result.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):          # right column, top -> bottom
            result.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):  # bottom row, right -> left
                result.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):  # left column, bottom -> top
                result.append(matrix[r][left])
            left += 1
    return result`,
 java:`static int[] spiralOrder(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    int top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) result.add(matrix[top][c]);      // top row
        top++;
        for (int r = top; r <= bottom; r++) result.add(matrix[r][right]);   // right column
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) result.add(matrix[bottom][c]);  // bottom row
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) result.add(matrix[r][left]);   // left column
            left++;
        }
    }
    int[] out = new int[result.size()];
    for (int i = 0; i < out.length; i++) out[i] = result.get(i);
    return out;
}`,
 cs:`public static int[] SpiralOrder(int[][] matrix)
{
    var result = new List<int>();
    int top = 0, bottom = matrix.Length - 1, left = 0, right = matrix[0].Length - 1;
    while (top <= bottom && left <= right)
    {
        for (int c = left; c <= right; c++) result.Add(matrix[top][c]);      // top row
        top++;
        for (int r = top; r <= bottom; r++) result.Add(matrix[r][right]);   // right column
        right--;
        if (top <= bottom)
        {
            for (int c = right; c >= left; c--) result.Add(matrix[bottom][c]);  // bottom row
            bottom--;
        }
        if (left <= right)
        {
            for (int r = bottom; r >= top; r--) result.Add(matrix[r][left]);   // left column
            left++;
        }
    }
    return result.ToArray();
}`},
 why:'Shrinking the four borders after each side makes sure every cell is visited exactly once, even for single rows or columns.',big:'Time O(r·c), Space O(1) besides the output'},

{id:'m7',cat:'Matrix (2D Lists)',lvl:'M',t:'Search a Sorted Matrix',
 q:'Each row is sorted left to right and each column is sorted top to bottom. Return True if the target is in the matrix.',
 ex:[['matrix = [[1, 4, 7], [2, 5, 8], [3, 6, 9]], target = 5','True']],
 sig:{name:'search_matrix',args:[['matrix','int[][]'],['target','int']],ret:'bool'},
 tests:[[[[[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]],5],true],[[[[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]],15],false],[[[[1]],1],true],[[[[1]],2],false],[[[[1,3,5]],5],true]],
 hints:['Start at the top-right corner.','If the number is too big, move left; if it is too small, move down.'],
 sol:{py:`def search_matrix(matrix: list[list[int]], target: int) -> bool:
    r, c = 0, len(matrix[0]) - 1          # start at the top-right corner
    while r < len(matrix) and c >= 0:
        value = matrix[r][c]
        if value == target:
            return True
        if value > target:
            c -= 1     # everything below in this column is even bigger
        else:
            r += 1     # everything left in this row is even smaller
    return False`,
 java:`static boolean searchMatrix(int[][] matrix, int target) {
    int r = 0, c = matrix[0].length - 1;          // start at the top-right corner
    while (r < matrix.length && c >= 0) {
        int value = matrix[r][c];
        if (value == target) return true;
        if (value > target) c--;    // everything below in this column is bigger
        else r++;                   // everything left in this row is smaller
    }
    return false;
}`,
 cs:`public static bool SearchMatrix(int[][] matrix, int target)
{
    int r = 0, c = matrix[0].Length - 1;          // start at the top-right corner
    while (r < matrix.Length && c >= 0)
    {
        int value = matrix[r][c];
        if (value == target) return true;
        if (value > target) c--;    // everything below in this column is bigger
        else r++;                   // everything left in this row is smaller
    }
    return false;
}`},
 why:'From the top-right corner, each comparison removes a whole row or a whole column, so we take at most r + c steps.',big:'Time O(r + c), Space O(1)'},

{id:'m8',cat:'Matrix (2D Lists)',lvl:'M',t:'Set Matrix Zeroes',
 q:'If a cell is 0, set its whole row and whole column to 0. Return the changed matrix.',
 ex:[['matrix = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]','[[1, 0, 1], [0, 0, 0], [1, 0, 1]]']],
 sig:{name:'set_zeroes',args:[['matrix','int[][]']],ret:'int[][]'},
 tests:[[[[[1,1,1],[1,0,1],[1,1,1]]],[[1,0,1],[0,0,0],[1,0,1]]],[[[[0,1,2,0],[3,4,5,2],[1,3,1,5]]],[[0,0,0,0],[0,4,5,0],[0,3,1,0]]],[[[[1,2],[3,4]]],[[1,2],[3,4]]],[[[[0]]],[[0]]]],
 hints:['First find all zero cells, before changing anything.','Remember which rows and which columns must become zero, then do a second pass.'],
 sol:{py:`def set_zeroes(matrix: list[list[int]]) -> list[list[int]]:
    rows, cols = len(matrix), len(matrix[0])
    zero_rows = [False] * rows
    zero_cols = [False] * cols
    # pass 1: remember where the zeros are
    for r in range(rows):
        for c in range(cols):
            if matrix[r][c] == 0:
                zero_rows[r] = True
                zero_cols[c] = True
    # pass 2: clear the marked rows and columns
    for r in range(rows):
        for c in range(cols):
            if zero_rows[r] or zero_cols[c]:
                matrix[r][c] = 0
    return matrix`,
 java:`static int[][] setZeroes(int[][] matrix) {
    int rows = matrix.length, cols = matrix[0].length;
    boolean[] zeroRows = new boolean[rows], zeroCols = new boolean[cols];
    // pass 1: remember where the zeros are
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            if (matrix[r][c] == 0) { zeroRows[r] = true; zeroCols[c] = true; }
    // pass 2: clear the marked rows and columns
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            if (zeroRows[r] || zeroCols[c]) matrix[r][c] = 0;
    return matrix;
}`,
 cs:`public static int[][] SetZeroes(int[][] matrix)
{
    int rows = matrix.Length, cols = matrix[0].Length;
    bool[] zeroRows = new bool[rows], zeroCols = new bool[cols];
    // pass 1: remember where the zeros are
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            if (matrix[r][c] == 0) { zeroRows[r] = true; zeroCols[c] = true; }
    // pass 2: clear the marked rows and columns
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            if (zeroRows[r] || zeroCols[c]) matrix[r][c] = 0;
    return matrix;
}`},
 why:'If we cleared rows while scanning, new zeros would spread wrongly. Marking first and clearing second avoids that.',big:'Time O(r·c), Space O(r + c)'},

/* ============================ STACK & QUEUE ============================ */
{id:'k1',cat:'Stack & Queue',lvl:'E',t:'Remove Adjacent Duplicates',
 q:'Repeatedly remove two equal letters that are next to each other until none are left, and return the final string.',
 ex:[['s = "abbaca"','"ca"']],
 sig:{name:'remove_duplicates',args:[['s','str']],ret:'str'},
 tests:[[['abbaca'],'ca'],[['azxxzy'],'ay'],[['aa'],''],[['abc'],'abc'],[[''],'']],
 hints:['Use a stack of letters.','If the new letter equals the top of the stack, pop it; otherwise push it.'],
 sol:{py:`def remove_duplicates(s: str) -> str:
    stack = []
    for ch in s:
        if stack and stack[-1] == ch:
            stack.pop()          # the pair cancels out
        else:
            stack.append(ch)
    result = ""
    for ch in stack:
        result += ch
    return result`,
 java:`static String removeDuplicates(String s) {
    StringBuilder stack = new StringBuilder();   // used as a stack of letters
    for (char ch : s.toCharArray()) {
        int top = stack.length() - 1;
        if (top >= 0 && stack.charAt(top) == ch) stack.deleteCharAt(top);   // pair cancels
        else stack.append(ch);
    }
    return stack.toString();
}`,
 cs:`public static string RemoveDuplicates(string s)
{
    var stack = new System.Text.StringBuilder();   // used as a stack of letters
    foreach (char ch in s)
    {
        int top = stack.Length - 1;
        if (top >= 0 && stack[top] == ch) stack.Length--;   // pair cancels
        else stack.Append(ch);
    }
    return stack.ToString();
}`},
 why:'The stack always holds the letters that survived so far, so a new pair can form and cancel straight away.',big:'Time O(n), Space O(n)'},

{id:'k2',cat:'Stack & Queue',lvl:'E',t:'Backspace String Compare',
 q:'In each string, "#" means backspace. Return True if both strings are the same after typing them.',
 ex:[['s = "ab#c", t = "ad#c"','True  (both become "ac")'],['s = "a#c", t = "b"','False']],
 sig:{name:'backspace_compare',args:[['s','str'],['t','str']],ret:'bool'},
 tests:[[['ab#c','ad#c'],true],[['ab##','c#d#'],true],[['a#c','b'],false],[['#a','a'],true],[['abc','abc#'],false]],
 hints:['Build the typed text of each string with a stack.','A letter is pushed; "#" pops one letter if there is one.'],
 sol:{py:`def backspace_compare(s: str, t: str) -> bool:
    def typed(text):
        stack = []
        for ch in text:
            if ch == "#":
                if stack:
                    stack.pop()      # backspace removes the last letter
            else:
                stack.append(ch)
        return stack
    return typed(s) == typed(t)`,
 java:`static boolean backspaceCompare(String s, String t) {
    return typed(s).equals(typed(t));
}

static String typed(String text) {
    StringBuilder stack = new StringBuilder();
    for (char ch : text.toCharArray()) {
        if (ch == '#') {
            if (stack.length() > 0) stack.deleteCharAt(stack.length() - 1);   // backspace
        } else stack.append(ch);
    }
    return stack.toString();
}`,
 cs:`public static bool BackspaceCompare(string s, string t)
{
    return Typed(s) == Typed(t);
}

static string Typed(string text)
{
    var stack = new System.Text.StringBuilder();
    foreach (char ch in text)
    {
        if (ch == '#') { if (stack.Length > 0) stack.Length--; }   // backspace
        else stack.Append(ch);
    }
    return stack.ToString();
}`},
 why:'A stack behaves exactly like a text box: typing pushes, backspace pops.',big:'Time O(n + m), Space O(n + m)'},

{id:'k3',cat:'Stack & Queue',lvl:'M',t:'Next Greater Element',
 q:'For each number, find the first bigger number to its right. Use -1 if there is none.',
 ex:[['nums = [4, 5, 2, 25]','[5, 25, 25, -1]']],
 sig:{name:'next_greater',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[4,5,2,25]],[5,25,25,-1]],[[[13,7,6,12]],[-1,12,12,-1]],[[[1,2,3]],[2,3,-1]],[[[3,2,1]],[-1,-1,-1]],[[[]],[]]],
 hints:['Keep a stack of indexes that are still waiting for a bigger number.','When a bigger number arrives, pop every smaller waiting index and give it this answer.'],
 sol:{py:`def next_greater(nums: list[int]) -> list[int]:
    result = [-1] * len(nums)
    stack = []                          # indexes still waiting for an answer
    for i in range(len(nums)):
        while stack and nums[stack[-1]] < nums[i]:
            result[stack.pop()] = nums[i]   # nums[i] is their next greater
        stack.append(i)
    return result`,
 java:`static int[] nextGreater(int[] nums) {
    int[] result = new int[nums.length];
    for (int i = 0; i < result.length; i++) result[i] = -1;
    Deque<Integer> stack = new ArrayDeque<>();   // indexes still waiting
    for (int i = 0; i < nums.length; i++) {
        while (!stack.isEmpty() && nums[stack.peek()] < nums[i])
            result[stack.pop()] = nums[i];       // nums[i] is their next greater
        stack.push(i);
    }
    return result;
}`,
 cs:`public static int[] NextGreater(int[] nums)
{
    var result = new int[nums.Length];
    for (int i = 0; i < result.Length; i++) result[i] = -1;
    var stack = new Stack<int>();                // indexes still waiting
    for (int i = 0; i < nums.Length; i++)
    {
        while (stack.Count > 0 && nums[stack.Peek()] < nums[i])
            result[stack.Pop()] = nums[i];       // nums[i] is their next greater
        stack.Push(i);
    }
    return result;
}`},
 why:'This is the "monotonic stack" pattern. Each index is pushed and popped at most once, so the nested loop is still linear.',big:'Time O(n), Space O(n)'},

{id:'k4',cat:'Stack & Queue',lvl:'M',t:'Daily Temperatures',
 q:'For each day, return how many days you must wait for a warmer temperature. Use 0 if no warmer day comes.',
 ex:[['temps = [73, 74, 75, 71, 69, 72, 76, 73]','[1, 1, 4, 2, 1, 1, 0, 0]']],
 sig:{name:'daily_temperatures',args:[['temps','int[]']],ret:'int[]'},
 tests:[[[[73,74,75,71,69,72,76,73]],[1,1,4,2,1,1,0,0]],[[[30,40,50,60]],[1,1,1,0]],[[[30,60,90]],[1,1,0]],[[[50,40,30]],[0,0,0]],[[[]],[]]],
 hints:['Same idea as Next Greater Element.','Store the index on the stack, and the answer is the difference between the two indexes.'],
 sol:{py:`def daily_temperatures(temps: list[int]) -> list[int]:
    answer = [0] * len(temps)
    stack = []                              # days still waiting for a warmer day
    for day in range(len(temps)):
        while stack and temps[stack[-1]] < temps[day]:
            past = stack.pop()
            answer[past] = day - past       # number of days waited
        stack.append(day)
    return answer`,
 java:`static int[] dailyTemperatures(int[] temps) {
    int[] answer = new int[temps.length];
    Deque<Integer> stack = new ArrayDeque<>();   // days still waiting
    for (int day = 0; day < temps.length; day++) {
        while (!stack.isEmpty() && temps[stack.peek()] < temps[day]) {
            int past = stack.pop();
            answer[past] = day - past;           // number of days waited
        }
        stack.push(day);
    }
    return answer;
}`,
 cs:`public static int[] DailyTemperatures(int[] temps)
{
    var answer = new int[temps.Length];
    var stack = new Stack<int>();                // days still waiting
    for (int day = 0; day < temps.Length; day++)
    {
        while (stack.Count > 0 && temps[stack.Peek()] < temps[day])
        {
            int past = stack.Pop();
            answer[past] = day - past;           // number of days waited
        }
        stack.Push(day);
    }
    return answer;
}`},
 why:'The stack keeps cooler days in decreasing order; a warmer day resolves all of them at once.',big:'Time O(n), Space O(n)'},

{id:'k5',cat:'Stack & Queue',lvl:'M',t:'Evaluate Reverse Polish Notation',
 q:'Evaluate an expression written in Reverse Polish Notation (operators come after their numbers). Division truncates towards zero.',
 ex:[['tokens = ["2", "1", "+", "3", "*"]','9  ((2 + 1) * 3)']],
 sig:{name:'eval_rpn',args:[['tokens','str[]']],ret:'int'},
 tests:[[[['2','1','+','3','*']],9],[[['4','13','5','/','+']],6],[[['10','6','9','3','+','-11','*','/','*','17','+','5','+']],22],[[['7']],7],[[['3','4','-']],-1]],
 hints:['Push numbers onto a stack.','On an operator, pop the right number first, then the left number, and push the result.'],
 sol:{py:`def eval_rpn(tokens: list[str]) -> int:
    stack = []
    for tok in tokens:
        if tok in ("+", "-", "*", "/"):
            right = stack.pop()          # popped first = right operand
            left = stack.pop()
            if tok == "+":
                stack.append(left + right)
            elif tok == "-":
                stack.append(left - right)
            elif tok == "*":
                stack.append(left * right)
            else:
                stack.append(int(left / right))   # truncate towards zero
        else:
            stack.append(int(tok))
    return stack[-1]`,
 java:`static int evalRpn(String[] tokens) {
    Deque<Integer> stack = new ArrayDeque<>();
    for (String tok : tokens) {
        if (tok.equals("+") || tok.equals("-") || tok.equals("*") || tok.equals("/")) {
            int right = stack.pop(), left = stack.pop();   // right is popped first
            if (tok.equals("+")) stack.push(left + right);
            else if (tok.equals("-")) stack.push(left - right);
            else if (tok.equals("*")) stack.push(left * right);
            else stack.push(left / right);                 // Java truncates towards zero
        } else {
            stack.push(Integer.parseInt(tok));
        }
    }
    return stack.peek();
}`,
 cs:`public static int EvalRpn(string[] tokens)
{
    var stack = new Stack<int>();
    foreach (string tok in tokens)
    {
        if (tok == "+" || tok == "-" || tok == "*" || tok == "/")
        {
            int right = stack.Pop(), left = stack.Pop();   // right is popped first
            if (tok == "+") stack.Push(left + right);
            else if (tok == "-") stack.Push(left - right);
            else if (tok == "*") stack.Push(left * right);
            else stack.Push(left / right);                 // C# truncates towards zero
        }
        else stack.Push(int.Parse(tok));
    }
    return stack.Peek();
}`},
 why:'Postfix expressions need no brackets: a stack always has the two most recent values ready for the next operator. Calculators and compilers use this.',big:'Time O(n), Space O(n)'},

{id:'k6',cat:'Stack & Queue',lvl:'M',t:'Decode String',
 q:'Decode a string where k[text] means text repeated k times. Brackets can be nested.',
 ex:[['s = "3[a]2[bc]"','"aaabcbc"'],['s = "3[a2[c]]"','"accaccacc"']],
 sig:{name:'decode_string',args:[['s','str']],ret:'str'},
 tests:[[['3[a]2[bc]'],'aaabcbc'],[['3[a2[c]]'],'accaccacc'],[['2[abc]3[cd]ef'],'abcabccdcdcdef'],[['abc'],'abc'],[['10[a]'],'aaaaaaaaaa']],
 hints:['Use two stacks: one for counts and one for the text built before each "[".','On "]", pop the count and the previous text, and add the current text count times.'],
 sol:{py:`def decode_string(s: str) -> str:
    counts, texts = [], []
    current, k = "", 0
    for ch in s:
        if "0" <= ch <= "9":
            k = k * 10 + (ord(ch) - ord("0"))   # numbers can have many digits
        elif ch == "[":
            counts.append(k)
            texts.append(current)               # save the text so far
            current, k = "", 0
        elif ch == "]":
            repeat = counts.pop()
            piece = ""
            for _ in range(repeat):
                piece += current
            current = texts.pop() + piece
        else:
            current += ch
    return current`,
 java:`static String decodeString(String s) {
    Deque<Integer> counts = new ArrayDeque<>();
    Deque<StringBuilder> texts = new ArrayDeque<>();
    StringBuilder current = new StringBuilder();
    int k = 0;
    for (char ch : s.toCharArray()) {
        if (ch >= '0' && ch <= '9') k = k * 10 + (ch - '0');   // many digits
        else if (ch == '[') {
            counts.push(k); texts.push(current);                // save the text so far
            current = new StringBuilder(); k = 0;
        } else if (ch == ']') {
            int repeat = counts.pop();
            StringBuilder prev = texts.pop();
            for (int i = 0; i < repeat; i++) prev.append(current);
            current = prev;
        } else current.append(ch);
    }
    return current.toString();
}`,
 cs:`public static string DecodeString(string s)
{
    var counts = new Stack<int>();
    var texts = new Stack<System.Text.StringBuilder>();
    var current = new System.Text.StringBuilder();
    int k = 0;
    foreach (char ch in s)
    {
        if (ch >= '0' && ch <= '9') k = k * 10 + (ch - '0');   // many digits
        else if (ch == '[')
        {
            counts.Push(k); texts.Push(current);                // save the text so far
            current = new System.Text.StringBuilder(); k = 0;
        }
        else if (ch == ']')
        {
            int repeat = counts.Pop();
            var prev = texts.Pop();
            for (int i = 0; i < repeat; i++) prev.Append(current);
            current = prev;
        }
        else current.Append(ch);
    }
    return current.ToString();
}`},
 why:'Each "[" starts a new level, and the stacks remember the outer level so nested brackets are rebuilt from the inside out.',big:'Time O(length of output), Space O(n)'},

{id:'k7',cat:'Stack & Queue',lvl:'E',t:'Minimum Add to Make Parentheses Valid',
 q:'Return the minimum number of "(" or ")" you must add to make a bracket string valid.',
 ex:[['s = "())"','1'],['s = "((("','3']],
 sig:{name:'min_add_to_make_valid',args:[['s','str']],ret:'int'},
 tests:[[['())'],1],[['((('],3],[['()'],0],[['()))(('],4],[[''],0]],
 hints:['Count how many "(" are still open (this works like a stack size).','A ")" with nothing open needs one extra "(". Whatever stays open at the end needs ")".'],
 sol:{py:`def min_add_to_make_valid(s: str) -> int:
    open_count = 0      # unmatched "(" so far (the stack size)
    added = 0           # brackets we must add
    for ch in s:
        if ch == "(":
            open_count += 1
        elif open_count > 0:
            open_count -= 1     # this ")" closes an open "("
        else:
            added += 1          # ")" with nothing to close
    return added + open_count`,
 java:`static int minAddToMakeValid(String s) {
    int open = 0, added = 0;   // open = stack size of unmatched "("
    for (char ch : s.toCharArray()) {
        if (ch == '(') open++;
        else if (open > 0) open--;   // closes an open "("
        else added++;                // ")" with nothing to close
    }
    return added + open;
}`,
 cs:`public static int MinAddToMakeValid(string s)
{
    int open = 0, added = 0;   // open = stack size of unmatched "("
    foreach (char ch in s)
    {
        if (ch == '(') open++;
        else if (open > 0) open--;   // closes an open "("
        else added++;                // ")" with nothing to close
    }
    return added + open;
}`},
 why:'With only one bracket type, a counter replaces the stack: it holds how many "(" are waiting to be closed.',big:'Time O(n), Space O(1)'},

{id:'k8',cat:'Stack & Queue',lvl:'E',t:'Reverse the First K Elements of a Queue',
 q:'Treat the list as a queue (front = index 0). Reverse the order of the first k elements and keep the rest in the same order.',
 ex:[['queue = [1, 2, 3, 4, 5], k = 3','[3, 2, 1, 4, 5]']],
 sig:{name:'reverse_first_k',args:[['queue','int[]'],['k','int']],ret:'int[]'},
 tests:[[[[1,2,3,4,5],3],[3,2,1,4,5]],[[[10,20,30],3],[30,20,10]],[[[1,2,3],1],[1,2,3]],[[[5,6],0],[5,6]]],
 hints:['Take the first k items from the queue and push them onto a stack.','Pop the stack (reversed order), then add the remaining queue items.'],
 sol:{py:`def reverse_first_k(queue: list[int], k: int) -> list[int]:
    stack = []
    for i in range(k):              # dequeue the first k into a stack
        stack.append(queue[i])
    result = []
    while stack:                    # popping gives them in reverse
        result.append(stack.pop())
    for i in range(k, len(queue)):  # the rest keep their order
        result.append(queue[i])
    return result`,
 java:`static int[] reverseFirstK(int[] queue, int k) {
    Deque<Integer> q = new ArrayDeque<>();
    for (int x : queue) q.addLast(x);          // build a real queue
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < k; i++) stack.push(q.pollFirst());   // first k onto a stack
    int[] result = new int[queue.length];
    int i = 0;
    while (!stack.isEmpty()) result[i++] = stack.pop();      // reversed
    while (!q.isEmpty()) result[i++] = q.pollFirst();        // rest in order
    return result;
}`,
 cs:`public static int[] ReverseFirstK(int[] queue, int k)
{
    var q = new Queue<int>(queue);             // build a real queue
    var stack = new Stack<int>();
    for (int i = 0; i < k; i++) stack.Push(q.Dequeue());     // first k onto a stack
    var result = new List<int>();
    while (stack.Count > 0) result.Add(stack.Pop());         // reversed
    while (q.Count > 0) result.Add(q.Dequeue());             // rest in order
    return result.ToArray();
}`},
 why:'A stack reverses order (last in, first out) and a queue keeps order (first in, first out). Combining them reverses only part of the data.',big:'Time O(n), Space O(k)'},

/* ============================ TWO POINTERS & SLIDING WINDOW ============================ */
{id:'w1',cat:'Two Pointers & Sliding Window',lvl:'E',t:'Two Sum in a Sorted List',
 q:'The list is sorted. Return the indexes [i, j] (i < j) of two numbers that add up to the target. There is exactly one answer.',
 ex:[['nums = [2, 7, 11, 15], target = 9','[0, 1]']],
 sig:{name:'two_sum_sorted',args:[['nums','int[]'],['target','int']],ret:'int[]'},
 tests:[[[[2,7,11,15],9],[0,1]],[[[2,3,4],6],[0,2]],[[[-1,0],-1],[0,1]],[[[1,2,3,4,6],10],[3,4]]],
 hints:['Put one pointer at the start and one at the end.','If the sum is too small, move the left pointer right; if too big, move the right pointer left.'],
 sol:{py:`def two_sum_sorted(nums: list[int], target: int) -> list[int]:
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return [left, right]
        if total < target:
            left += 1        # need a bigger sum
        else:
            right -= 1       # need a smaller sum
    return [-1, -1]`,
 java:`static int[] twoSumSorted(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left < right) {
        int total = nums[left] + nums[right];
        if (total == target) return new int[]{left, right};
        if (total < target) left++;    // need a bigger sum
        else right--;                  // need a smaller sum
    }
    return new int[]{-1, -1};
}`,
 cs:`public static int[] TwoSumSorted(int[] nums, int target)
{
    int left = 0, right = nums.Length - 1;
    while (left < right)
    {
        int total = nums[left] + nums[right];
        if (total == target) return new int[] { left, right };
        if (total < target) left++;    // need a bigger sum
        else right--;                  // need a smaller sum
    }
    return new int[] { -1, -1 };
}`},
 why:'Because the list is sorted, moving a pointer always changes the sum in a known direction, so no dictionary is needed.',big:'Time O(n), Space O(1)'},

{id:'w2',cat:'Two Pointers & Sliding Window',lvl:'E',t:'Remove Duplicates from a Sorted List',
 q:'Remove repeated numbers from a sorted list in place and return how many unique numbers are left.',
 ex:[['nums = [0, 0, 1, 1, 1, 2, 2, 3]','4  (0, 1, 2, 3)']],
 sig:{name:'remove_sorted_duplicates',args:[['nums','int[]']],ret:'int'},
 tests:[[[[0,0,1,1,1,2,2,3]],4],[[[1,1,2]],2],[[[]],0],[[[5]],1],[[[1,2,3]],3]],
 hints:['A slow pointer marks where the next unique number goes.','A fast pointer scans; copy a number only when it differs from the last unique one.'],
 sol:{py:`def remove_sorted_duplicates(nums: list[int]) -> int:
    if len(nums) == 0:
        return 0
    slow = 0                         # last position of a unique number
    for fast in range(1, len(nums)):
        if nums[fast] != nums[slow]:
            slow += 1
            nums[slow] = nums[fast]  # move the new unique number forward
    return slow + 1`,
 java:`static int removeSortedDuplicates(int[] nums) {
    if (nums.length == 0) return 0;
    int slow = 0;                        // last position of a unique number
    for (int fast = 1; fast < nums.length; fast++) {
        if (nums[fast] != nums[slow]) nums[++slow] = nums[fast];
    }
    return slow + 1;
}`,
 cs:`public static int RemoveSortedDuplicates(int[] nums)
{
    if (nums.Length == 0) return 0;
    int slow = 0;                        // last position of a unique number
    for (int fast = 1; fast < nums.Length; fast++)
    {
        if (nums[fast] != nums[slow]) nums[++slow] = nums[fast];
    }
    return slow + 1;
}`},
 why:'In a sorted list, duplicates sit next to each other, so comparing with the last kept number is enough.',big:'Time O(n), Space O(1)'},

{id:'w3',cat:'Two Pointers & Sliding Window',lvl:'E',t:'Squares of a Sorted List',
 q:'Given a sorted list that may contain negatives, return the squares of every number in sorted order. Do not use a built-in sort.',
 ex:[['nums = [-4, -1, 0, 3, 10]','[0, 1, 9, 16, 100]']],
 sig:{name:'sorted_squares',args:[['nums','int[]']],ret:'int[]'},
 tests:[[[[-4,-1,0,3,10]],[0,1,9,16,100]],[[[-7,-3,2,3,11]],[4,9,9,49,121]],[[[1,2,3]],[1,4,9]],[[[-3,-2,-1]],[1,4,9]],[[[]],[]]],
 hints:['The biggest square is at one of the two ends of the list.','Fill the result from the back, taking the bigger square from the left or the right end.'],
 sol:{py:`def sorted_squares(nums: list[int]) -> list[int]:
    n = len(nums)
    result = [0] * n
    left, right = 0, n - 1
    for pos in range(n - 1, -1, -1):        # fill from the biggest
        a, b = nums[left] * nums[left], nums[right] * nums[right]
        if a > b:
            result[pos] = a
            left += 1
        else:
            result[pos] = b
            right -= 1
    return result`,
 java:`static int[] sortedSquares(int[] nums) {
    int n = nums.length, left = 0, right = n - 1;
    int[] result = new int[n];
    for (int pos = n - 1; pos >= 0; pos--) {    // fill from the biggest
        int a = nums[left] * nums[left], b = nums[right] * nums[right];
        if (a > b) { result[pos] = a; left++; }
        else { result[pos] = b; right--; }
    }
    return result;
}`,
 cs:`public static int[] SortedSquares(int[] nums)
{
    int n = nums.Length, left = 0, right = n - 1;
    var result = new int[n];
    for (int pos = n - 1; pos >= 0; pos--)      // fill from the biggest
    {
        int a = nums[left] * nums[left], b = nums[right] * nums[right];
        if (a > b) { result[pos] = a; left++; }
        else { result[pos] = b; right--; }
    }
    return result;
}`},
 why:'Large negative numbers have large squares, so the largest squares are always at the two ends — two pointers merge them in one pass.',big:'Time O(n), Space O(n)'},

{id:'w4',cat:'Two Pointers & Sliding Window',lvl:'M',t:'Container With Most Water',
 q:'Each number is the height of a vertical line. Pick two lines that, with the x-axis, hold the most water and return that amount.',
 ex:[['height = [1, 8, 6, 2, 5, 4, 8, 3, 7]','49']],
 sig:{name:'max_area',args:[['height','int[]']],ret:'int'},
 tests:[[[[1,8,6,2,5,4,8,3,7]],49],[[[1,1]],1],[[[4,3,2,1,4]],16],[[[1,2,1]],2]],
 hints:['Water = width × the shorter line.','Start with the widest pair and always move the pointer at the shorter line inwards.'],
 sol:{py:`def max_area(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    best = 0
    while left < right:
        shorter = height[left] if height[left] < height[right] else height[right]
        area = shorter * (right - left)
        if area > best:
            best = area
        # the shorter line limits the water, so move it
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best`,
 java:`static int maxArea(int[] height) {
    int left = 0, right = height.length - 1, best = 0;
    while (left < right) {
        int shorter = height[left] < height[right] ? height[left] : height[right];
        int area = shorter * (right - left);
        if (area > best) best = area;
        if (height[left] < height[right]) left++;   // move the shorter line
        else right--;
    }
    return best;
}`,
 cs:`public static int MaxArea(int[] height)
{
    int left = 0, right = height.Length - 1, best = 0;
    while (left < right)
    {
        int shorter = height[left] < height[right] ? height[left] : height[right];
        int area = shorter * (right - left);
        if (area > best) best = area;
        if (height[left] < height[right]) left++;   // move the shorter line
        else right--;
    }
    return best;
}`},
 why:'Moving the taller line can never help, because the shorter line still limits the height while the width shrinks.',big:'Time O(n), Space O(1)'},

{id:'w5',cat:'Two Pointers & Sliding Window',lvl:'E',t:'Maximum Sum of K Consecutive Numbers',
 q:'Return the largest sum of any k numbers that sit next to each other in the list.',
 ex:[['nums = [2, 1, 5, 1, 3, 2], k = 3','9  (5 + 1 + 3)']],
 sig:{name:'max_sum_k',args:[['nums','int[]'],['k','int']],ret:'int'},
 tests:[[[[2,1,5,1,3,2],3],9],[[[2,3,4,1,5],2],7],[[[5],1],5],[[[-1,-2,-3],2],-3],[[[1,2,3,4],4],10]],
 hints:['Add up the first k numbers to make the first window.','Slide the window: add the new number on the right and subtract the one leaving on the left.'],
 sol:{py:`def max_sum_k(nums: list[int], k: int) -> int:
    window = 0
    for i in range(k):                 # first window
        window += nums[i]
    best = window
    for i in range(k, len(nums)):
        window += nums[i] - nums[i - k]    # slide by one step
        if window > best:
            best = window
    return best`,
 java:`static int maxSumK(int[] nums, int k) {
    int window = 0;
    for (int i = 0; i < k; i++) window += nums[i];   // first window
    int best = window;
    for (int i = k; i < nums.length; i++) {
        window += nums[i] - nums[i - k];             // slide by one step
        if (window > best) best = window;
    }
    return best;
}`,
 cs:`public static int MaxSumK(int[] nums, int k)
{
    int window = 0;
    for (int i = 0; i < k; i++) window += nums[i];   // first window
    int best = window;
    for (int i = k; i < nums.Length; i++)
    {
        window += nums[i] - nums[i - k];             // slide by one step
        if (window > best) best = window;
    }
    return best;
}`},
 why:'A fixed-size sliding window reuses the previous sum instead of adding k numbers again for every position.',big:'Time O(n), Space O(1)'},

{id:'w6',cat:'Two Pointers & Sliding Window',lvl:'E',t:'Max Consecutive Ones',
 q:'Return the length of the longest run of 1s in a list of 0s and 1s.',
 ex:[['nums = [1, 1, 0, 1, 1, 1]','3']],
 sig:{name:'max_consecutive_ones',args:[['nums','int[]']],ret:'int'},
 tests:[[[[1,1,0,1,1,1]],3],[[[1,0,1,1,0,1]],2],[[[0,0]],0],[[[1]],1],[[[]],0]],
 hints:['Keep a counter for the current run of 1s.','Reset it to 0 when you see a 0, and remember the best value.'],
 sol:{py:`def max_consecutive_ones(nums: list[int]) -> int:
    best = current = 0
    for x in nums:
        if x == 1:
            current += 1             # the window grows
            if current > best:
                best = current
        else:
            current = 0              # a 0 closes the window
    return best`,
 java:`static int maxConsecutiveOnes(int[] nums) {
    int best = 0, current = 0;
    for (int x : nums) {
        if (x == 1) { current++; if (current > best) best = current; }   // grows
        else current = 0;                                                 // closes
    }
    return best;
}`,
 cs:`public static int MaxConsecutiveOnes(int[] nums)
{
    int best = 0, current = 0;
    foreach (int x in nums)
    {
        if (x == 1) { current++; if (current > best) best = current; }   // grows
        else current = 0;                                                 // closes
    }
    return best;
}`},
 why:'This is the simplest variable window: it grows on 1 and restarts on 0.',big:'Time O(n), Space O(1)'},

{id:'w7',cat:'Two Pointers & Sliding Window',lvl:'M',t:'Minimum Size Subarray Sum',
 q:'Return the length of the shortest run of consecutive numbers whose sum is at least the target. Return 0 if there is none. All numbers are positive.',
 ex:[['target = 7, nums = [2, 3, 1, 2, 4, 3]','2  ([4, 3])']],
 sig:{name:'min_subarray_len',args:[['target','int'],['nums','int[]']],ret:'int'},
 tests:[[[7,[2,3,1,2,4,3]],2],[[4,[1,4,4]],1],[[11,[1,1,1,1,1,1,1,1]],0],[[15,[1,2,3,4,5]],5],[[3,[]],0]],
 hints:['Grow the window by moving the right pointer and adding numbers.','While the sum is big enough, record the length and shrink from the left.'],
 sol:{py:`def min_subarray_len(target: int, nums: list[int]) -> int:
    left = 0
    window = 0
    best = len(nums) + 1               # "infinity"
    for right in range(len(nums)):
        window += nums[right]          # grow the window
        while window >= target:        # shrink while it is still valid
            if right - left + 1 < best:
                best = right - left + 1
            window -= nums[left]
            left += 1
    return 0 if best == len(nums) + 1 else best`,
 java:`static int minSubarrayLen(int target, int[] nums) {
    int left = 0, window = 0, best = nums.length + 1;   // "infinity"
    for (int right = 0; right < nums.length; right++) {
        window += nums[right];                          // grow the window
        while (window >= target) {                      // shrink while valid
            if (right - left + 1 < best) best = right - left + 1;
            window -= nums[left++];
        }
    }
    return best == nums.length + 1 ? 0 : best;
}`,
 cs:`public static int MinSubarrayLen(int target, int[] nums)
{
    int left = 0, window = 0, best = nums.Length + 1;   // "infinity"
    for (int right = 0; right < nums.Length; right++)
    {
        window += nums[right];                          // grow the window
        while (window >= target)                        // shrink while valid
        {
            if (right - left + 1 < best) best = right - left + 1;
            window -= nums[left++];
        }
    }
    return best == nums.Length + 1 ? 0 : best;
}`},
 why:'A variable-size window: the right pointer grows it and the left pointer shrinks it. Each number enters and leaves once.',big:'Time O(n), Space O(1)'},

{id:'w8',cat:'Two Pointers & Sliding Window',lvl:'E',t:'Reverse Only the Vowels',
 q:'Reverse only the vowels (a, e, i, o, u in either case) in a string and keep every other character in place.',
 ex:[['s = "hello"','"holle"'],['s = "GenAI"','"GInAe"']],
 sig:{name:'reverse_vowels',args:[['s','str']],ret:'str'},
 tests:[[['hello'],'holle'],[['GenAI'],'GInAe'],[['leetcode'],'leotcede'],[['xyz'],'xyz'],[[''],'']],
 hints:['Put one pointer at each end of the string.','Move each pointer until it reaches a vowel, then swap the two vowels.'],
 sol:{py:`def reverse_vowels(s: str) -> str:
    vowels = {"a", "e", "i", "o", "u", "A", "E", "I", "O", "U"}
    chars = []
    for ch in s:
        chars.append(ch)               # strings cannot be changed, lists can
    left, right = 0, len(chars) - 1
    while left < right:
        if chars[left] not in vowels:
            left += 1
        elif chars[right] not in vowels:
            right -= 1
        else:
            chars[left], chars[right] = chars[right], chars[left]
            left += 1
            right -= 1
    result = ""
    for ch in chars:
        result += ch
    return result`,
 java:`static String reverseVowels(String s) {
    char[] chars = s.toCharArray();
    int left = 0, right = chars.length - 1;
    while (left < right) {
        if (!isVowel(chars[left])) left++;
        else if (!isVowel(chars[right])) right--;
        else {
            char t = chars[left]; chars[left] = chars[right]; chars[right] = t;
            left++; right--;
        }
    }
    return new String(chars);
}

static boolean isVowel(char c) {
    switch (c) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U': return true;
        default: return false;
    }
}`,
 cs:`public static string ReverseVowels(string s)
{
    char[] chars = s.ToCharArray();
    int left = 0, right = chars.Length - 1;
    while (left < right)
    {
        if (!IsVowel(chars[left])) left++;
        else if (!IsVowel(chars[right])) right--;
        else
        {
            char t = chars[left]; chars[left] = chars[right]; chars[right] = t;
            left++; right--;
        }
    }
    return new string(chars);
}

static bool IsVowel(char c)
{
    switch (c)
    {
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U': return true;
        default: return false;
    }
}`},
 why:'Two pointers walk towards each other and only stop on vowels, so all other characters never move.',big:'Time O(n), Space O(n)'},

{id:'w9',cat:'Two Pointers & Sliding Window',lvl:'E',t:'Is Subsequence',
 q:'Return True if s is a subsequence of t: all letters of s appear in t in the same order (not necessarily next to each other).',
 ex:[['s = "abc", t = "ahbgdc"','True'],['s = "axc", t = "ahbgdc"','False']],
 sig:{name:'is_subsequence',args:[['s','str'],['t','str']],ret:'bool'},
 tests:[[['abc','ahbgdc'],true],[['axc','ahbgdc'],false],[['','abc'],true],[['abc',''],false],[['ace','abcde'],true]],
 hints:['Use one pointer in s and one in t.','Always move the pointer in t; move the pointer in s only when the letters match.'],
 sol:{py:`def is_subsequence(s: str, t: str) -> bool:
    i = 0                       # pointer in s
    for ch in t:                # pointer in t always moves
        if i < len(s) and s[i] == ch:
            i += 1              # matched the next letter of s
    return i == len(s)`,
 java:`static boolean isSubsequence(String s, String t) {
    int i = 0;                                  // pointer in s
    for (int j = 0; j < t.length(); j++) {      // pointer in t always moves
        if (i < s.length() && s.charAt(i) == t.charAt(j)) i++;
    }
    return i == s.length();
}`,
 cs:`public static bool IsSubsequence(string s, string t)
{
    int i = 0;                                  // pointer in s
    foreach (char ch in t)                      // pointer in t always moves
    {
        if (i < s.Length && s[i] == ch) i++;
    }
    return i == s.Length;
}`},
 why:'Matching letters greedily from left to right is always safe, so one pass over t is enough.',big:'Time O(n + m), Space O(1)'}
]);
