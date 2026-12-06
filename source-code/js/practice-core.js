/* practice-core.js — turns a problem's signature into starter code, full programs and hidden test drivers
   for Python, Java and C#. Used by the Practice page (and by the offline checker). */
(function (root) {
  const camel = s => s.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
  const pascal = s => { const c = camel(s); return c[0].toUpperCase() + c.slice(1); };
  const NAME = { py: s => s, java: camel, cs: pascal };
  const TY = {
    py: { float: 'float', int: 'int', str: 'str', bool: 'bool', 'int[]': 'list[int]', 'str[]': 'list[str]', 'str[][]': 'list[list[str]]', 'int[][]': 'list[list[int]]' },
    java: { float: 'double', int: 'int', str: 'String', bool: 'boolean', 'int[]': 'int[]', 'str[]': 'String[]', 'str[][]': 'List<List<String>>', 'int[][]': 'int[][]' },
    cs: { float: 'double', int: 'int', str: 'string', bool: 'bool', 'int[]': 'int[]', 'str[]': 'string[]', 'str[][]': 'List<List<string>>', 'int[][]': 'int[][]' }
  };
  const DEF = {
    py: { float: '0.0', int: '0', str: '""', bool: 'False', 'int[]': '[]', 'str[]': '[]', 'str[][]': '[]', 'int[][]': '[]' },
    java: { float: '0.0', int: '0', str: '""', bool: 'false', 'int[]': 'new int[0]', 'str[]': 'new String[0]', 'str[][]': 'new ArrayList<>()', 'int[][]': 'new int[0][]' },
    cs: { float: '0.0', int: '0', str: '""', bool: 'false', 'int[]': 'new int[0]', 'str[]': 'new string[0]', 'str[][]': 'new List<List<string>>()', 'int[][]': 'new int[0][]' }
  };
  const q = s => JSON.stringify(s);
  function lit(lang, type, v) {
    if (type === 'str') return q(v);
    if (type === 'bool') return lang === 'py' ? (v ? 'True' : 'False') : String(v);
    if (type === 'int' || type === 'float') return String(v);
    if (type === 'int[]') return lang === 'py' ? '[' + v.join(', ') + ']' : 'new int[]{' + v.join(', ') + '}';
    if (type === 'str[]') return lang === 'py' ? '[' + v.map(q).join(', ') + ']' : (lang === 'java' ? 'new String[]{' : 'new string[]{') + v.map(q).join(', ') + '}';
    if (type === 'int[][]') return lang === 'py' ? '[' + v.map(r => '[' + r.join(', ') + ']').join(', ') + ']'
      : lang === 'java' ? 'new int[][]{' + v.map(r => '{' + r.join(', ') + '}').join(', ') + '}' : 'new int[][]{' + v.map(r => 'new int[]{' + r.join(', ') + '}').join(', ') + '}';
    return String(v);
  }
  const ind = (s, n) => s.split('\n').map(l => l ? ' '.repeat(n) + l : l).join('\n');
  const callArgs = (lang, p, args) => p.sig.args.map((a, i) => lit(lang, a[1], args[i])).join(', ');
  /* how to print a returned value in a readable way */
  function show(lang, type, expr) {
    if (lang === 'py') return `print(${expr})`;
    if (lang === 'java') {
      if (type === 'int[]' || type === 'str[]') return `System.out.println(Arrays.toString(${expr}));`;
      if (type === 'int[][]') return `System.out.println(Arrays.deepToString(${expr}));`;
      return `System.out.println(${expr});`;
    }
    if (type === 'int[]' || type === 'str[]') return `Console.WriteLine("[" + string.Join(", ", ${expr}) + "]");`;
    if (type === 'str[][]') return `Console.WriteLine("[" + string.Join(", ", ${expr}.Select(g => "[" + string.Join(", ", g) + "]")) + "]");`;
    if (type === 'int[][]') return `Console.WriteLine("[" + string.Join(", ", ${expr}.Select(r => "[" + string.Join(", ", r) + "]")) + "]");`;
    if (type === 'bool') return `Console.WriteLine(${expr} ? "true" : "false");`;
    return `Console.WriteLine(${expr});`;
  }
  function stubFn(lang, p) {
    const n = NAME[lang](p.sig.name), r = p.sig.ret, A = p.sig.args;
    if (lang === 'py') return `def ${n}(${A.map(a => a[0] + ': ' + TY.py[a[1]]).join(', ')}) -> ${TY.py[r]}:\n    # Write your code here\n    return ${DEF.py[r]}`;
    if (lang === 'java') return `static ${TY.java[r]} ${n}(${A.map(a => TY.java[a[1]] + ' ' + camel(a[0])).join(', ')}) {\n    // Write your code here\n    return ${DEF.java[r]};\n}`;
    return `public static ${TY.cs[r]} ${n}(${A.map(a => TY.cs[a[1]] + ' ' + camel(a[0])).join(', ')})\n{\n    // Write your code here\n    return ${DEF.cs[r]};\n}`;
  }
  /* a complete runnable program around a function (starter or solution) */
  function program(lang, p, fn) {
    if (p.mode === 'out') return fn;   // full programs (patterns etc.)
    const t = p.tests[0], n = NAME[lang](p.sig.name), call = `${n}(${callArgs(lang, p, t[0])})`;
    if (lang === 'py') return `${fn}\n\n\n# Try it with the example:\nif __name__ == "__main__":\n    ${show('py', p.sig.ret, call)}`;
    if (lang === 'java') return `import java.util.*;\n\npublic class Main {\n\n${ind(fn, 4)}\n\n    public static void main(String[] args) {\n        // Try it with the example:\n        ${show('java', p.sig.ret, call)}\n    }\n}`;
    return `using System;\nusing System.Linq;\nusing System.Collections.Generic;\n\n// Try it with the example:\n${show('cs', p.sig.ret, 'Solution.' + call)}\n\npublic class Solution\n{\n${ind(fn, 4)}\n}`;
  }
  const starter = (lang, p) => p.mode === 'out' ? (p.start && p.start[lang]) || '' : program(lang, p, stubFn(lang, p));
  const solution = (lang, p) => program(lang, p, p.sol[lang]);
  /* hidden test driver: runs every test and prints one JSON line starting with @@R */
  function driver(lang, p, code) {
    if (p.mode === 'out') return code;
    const n = NAME[lang](p.sig.name);
    if (lang === 'py') {
      return `${code}\n\nimport json as __j\n__T = __j.loads(${q(JSON.stringify(p.tests.map(t => t[0])))})\n__R = []\nfor __a in __T:\n    try:\n        __R.append({"ok": True, "v": ${n}(*__a)})\n    except Exception as __e:\n        __R.append({"ok": False, "v": type(__e).__name__ + ": " + str(__e)})\nprint("@@R" + __j.dumps(__R))`;
    }
    if (lang === 'java') {
      const body = code.replace(/public\s+class\s+Main\b/, 'class UserSol');
      const calls = p.tests.map(t => `        try { sb.append(sb.length() > 1 ? "," : "").append("{\\"ok\\":true,\\"v\\":").append(J.j(UserSol.${n}(${callArgs('java', p, t[0])}))).append("}"); }\n        catch (Throwable e) { sb.append(sb.length() > 1 ? "," : "").append("{\\"ok\\":false,\\"v\\":").append(J.j(e.toString())).append("}"); }`).join('\n');
      return `${body}\n\nclass J {\n    static String j(Object o) {\n        if (o == null) return "null";\n        if (o instanceof String) { String s = (String) o; StringBuilder b = new StringBuilder("\\""); for (char c : s.toCharArray()) { if (c == '"' || c == '\\\\') b.append('\\\\').append(c); else if (c == '\\n') b.append("\\\\n"); else if (c < 32) b.append(String.format("\\\\u%04x", (int) c)); else b.append(c); } return b.append("\\"").toString(); }\n        if (o instanceof Character) return j(String.valueOf(o));\n        if (o instanceof int[]) { int[] a = (int[]) o; StringBuilder b = new StringBuilder("["); for (int i = 0; i < a.length; i++) b.append(i > 0 ? "," : "").append(a[i]); return b.append("]").toString(); }\n        if (o instanceof Object[]) { Object[] a = (Object[]) o; StringBuilder b = new StringBuilder("["); for (int i = 0; i < a.length; i++) b.append(i > 0 ? "," : "").append(j(a[i])); return b.append("]").toString(); }\n        if (o instanceof Iterable) { StringBuilder b = new StringBuilder("["); boolean f = true; for (Object x : (Iterable<?>) o) { b.append(f ? "" : ",").append(j(x)); f = false; } return b.append("]").toString(); }\n        return String.valueOf(o);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder("[");\n${calls}\n        System.out.println("@@R" + sb + "]");\n    }\n}`;
    }
    /* C#: keep the user's usings + class Solution, replace top-level statements with the driver */
    const usings = (code.match(/^\s*using\s+[\w.]+\s*;\s*$/gm) || []).join('\n');
    const ci = code.search(/(public\s+)?(static\s+)?class\s+Solution\b/);
    const cls = ci >= 0 ? code.slice(ci) : code;
    const calls = p.tests.map(t => `try { __r.Add("{\\"ok\\":true,\\"v\\":" + __J.J(Solution.${n}(${callArgs('cs', p, t[0])})) + "}"); }\ncatch (Exception __e) { __r.Add("{\\"ok\\":false,\\"v\\":" + __J.J(__e.GetType().Name + ": " + __e.Message) + "}"); }`).join('\n');
    return `using System;\nusing System.Linq;\nusing System.Collections.Generic;\n${usings}\nvar __r = new List<string>();\n${calls}\nConsole.WriteLine("@@R[" + string.Join(",", __r) + "]");\n\n${cls}\n\nstatic class __J\n{\n    public static string J(object o)\n    {\n        if (o == null) return "null";\n        if (o is string s) { var b = new System.Text.StringBuilder("\\""); foreach (char c in s) { if (c == '"' || c == '\\\\') b.Append('\\\\').Append(c); else if (c == '\\n') b.Append("\\\\n"); else if (c < 32) b.Append("\\\\u").Append(((int)c).ToString("x4")); else b.Append(c); } return b.Append('"').ToString(); }\n        if (o is char ch) return J(ch.ToString());\n        if (o is bool bo) return bo ? "true" : "false";\n        if (o is double d) return d.ToString(System.Globalization.CultureInfo.InvariantCulture);\n        if (o is System.Collections.IEnumerable e) { var parts = new List<string>(); foreach (var x in e) parts.Add(J(x)); return "[" + string.Join(",", parts) + "]"; }\n        return Convert.ToString(o, System.Globalization.CultureInfo.InvariantCulture);\n    }\n}`;
  }
  /* compare a returned value with the expected one */
  function same(a, b, mode) {
    if (mode === 'groups' && Array.isArray(a) && Array.isArray(b)) {
      const norm = x => x.map(g => [...g].sort().join('\u0001')).sort().join('\u0002');
      return norm(a) === norm(b);
    }
    if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-6;
    if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => same(x, b[i]));
    return a === b;
  }
  function grade(p, stdout) {
    if (p.mode === 'out') {
      const norm = s => s.replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
      const ok = norm(stdout) === norm(p.expect);
      return { ok, results: [{ ok, input: '(program output)', exp: p.expect, got: stdout }] };
    }
    const line = stdout.split('\n').reverse().find(l => l.startsWith('@@R'));
    if (!line) return { ok: false, error: 'The tests could not run. Check your code compiles and the function name is unchanged.' };
    let R; try { R = JSON.parse(line.slice(3)); } catch (e) { return { ok: false, error: 'Could not read the test results.' }; }
    const results = p.tests.map((t, i) => {
      const r = R[i] || { ok: false, v: 'no result' };
      return { ok: r.ok && same(r.v, t[1], p.cmp), input: p.sig.args.map((a, k) => a[0] + ' = ' + JSON.stringify(t[0][k])).join(', '), exp: JSON.stringify(t[1]), got: r.ok ? JSON.stringify(r.v) : '⚠ ' + r.v };
    });
    return { ok: results.every(r => r.ok), results };
  }
  root.PracticeCore = { NAME, starter, solution, driver, grade, program };
  if (typeof module !== 'undefined') module.exports = root.PracticeCore;
})(typeof window !== 'undefined' ? window : globalThis);
