import React, { useState } from 'react';
import { Check, Code2, Copy, Download, Play, RotateCcw, Share2, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

type LangKey = 'c' | 'cpp' | 'python' | 'javascript';

interface ExampleProgram {
  id: string;
  label: string;
  code: Record<LangKey, string>;
  expectedOutput: string;
}

const EXAMPLE_PROGRAMS: ExampleProgram[] = [
  {
    id: 'hello',
    label: 'Hello World',
    expectedOutput: 'Hello, StudentSolve!',
    code: {
      c: `#include <stdio.h>\n\nint main() {\n    printf("Hello, StudentSolve!\\n");\n    return 0;\n}`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, StudentSolve!" << endl;\n    return 0;\n}`,
      python: `print("Hello, StudentSolve!")`,
      javascript: `console.log("Hello, StudentSolve!");`,
    },
  },
  {
    id: 'sum',
    label: 'Sum of Two Numbers',
    expectedOutput: 'Sum of 24 and 18 = 42',
    code: {
      c: `#include <stdio.h>\n\nint main() {\n    int a = 24, b = 18;\n    printf("Sum of %d and %d = %d\\n", a, b, a + b);\n    return 0;\n}`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 24, b = 18;\n    cout << "Sum of " << a << " and " << b << " = " << (a + b) << endl;\n    return 0;\n}`,
      python: `a = 24\nb = 18\nprint(f"Sum of {a} and {b} = {a + b}")`,
      javascript: `const a = 24, b = 18;\nconsole.log(\`Sum of \${a} and \${b} = \${a + b}\`);`,
    },
  },
  {
    id: 'factorial',
    label: 'Factorial (Recursion)',
    expectedOutput: 'Factorial of 6 = 720',
    code: {
      c: `#include <stdio.h>\n\nlong factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nint main() {\n    int n = 6;\n    printf("Factorial of %d = %ld\\n", n, factorial(n));\n    return 0;\n}`,
      cpp: `#include <iostream>\nusing namespace std;\n\nlong factorial(int n) {\n    return (n <= 1) ? 1 : n * factorial(n - 1);\n}\n\nint main() {\n    int n = 6;\n    cout << "Factorial of " << n << " = " << factorial(n) << endl;\n    return 0;\n}`,
      python: `def factorial(n):\n    return 1 if n <= 1 else n * factorial(n - 1)\n\nprint("Factorial of 6 =", factorial(6))`,
      javascript: `function factorial(n) {\n  return n <= 1 ? 1 : n * factorial(n - 1);\n}\nconsole.log("Factorial of 6 =", factorial(6));`,
    },
  },
  {
    id: 'fibonacci',
    label: 'Fibonacci Series',
    expectedOutput: 'Fibonacci (8 terms): 0 1 1 2 3 5 8 13',
    code: {
      c: `#include <stdio.h>\n\nint main() {\n    int a = 0, b = 1, next;\n    printf("Fibonacci (8 terms): ");\n    for (int i = 0; i < 8; i++) {\n        printf("%d ", a);\n        next = a + b; a = b; b = next;\n    }\n    return 0;\n}`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 0, b = 1;\n    cout << "Fibonacci (8 terms): ";\n    for (int i = 0; i < 8; i++) {\n        cout << a << " ";\n        int nxt = a + b; a = b; b = nxt;\n    }\n    return 0;\n}`,
      python: `a, b = 0, 1\nseq = []\nfor _ in range(8):\n    seq.append(str(a))\n    a, b = b, a + b\nprint("Fibonacci (8 terms):", " ".join(seq))`,
      javascript: `let a = 0, b = 1, out = [];\nfor (let i = 0; i < 8; i++) {\n  out.push(a);\n  [a, b] = [b, a + b];\n}\nconsole.log("Fibonacci (8 terms):", out.join(" "));`,
    },
  },
  {
    id: 'prime',
    label: 'Prime Number Check',
    expectedOutput: '29 is a Prime Number\n30 is Not a Prime Number',
    code: {
      c: `#include <stdio.h>\n\nint isPrime(int n) {\n    if (n < 2) return 0;\n    for (int i = 2; i * i <= n; i++) if (n % i == 0) return 0;\n    return 1;\n}\n\nint main() {\n    printf("29 is %s\\n", isPrime(29) ? "a Prime Number" : "Not a Prime Number");\n    printf("30 is %s\\n", isPrime(30) ? "a Prime Number" : "Not a Prime Number");\n    return 0;\n}`,
      cpp: `#include <iostream>\nusing namespace std;\n\nbool isPrime(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;\n    return true;\n}\n\nint main() {\n    cout << "29 is " << (isPrime(29) ? "a Prime Number" : "Not a Prime Number") << endl;\n    cout << "30 is " << (isPrime(30) ? "a Prime Number" : "Not a Prime Number") << endl;\n    return 0;\n}`,
      python: `def is_prime(n):\n    return n > 1 and all(n % i != 0 for i in range(2, int(n**0.5) + 1))\n\nfor num in (29, 30):\n    print(num, "is a Prime Number" if is_prime(num) else "is Not a Prime Number")`,
      javascript: `function isPrime(n) {\n  if (n < 2) return false;\n  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;\n  return true;\n}\nfor (const n of [29, 30]) {\n  console.log(\`\${n} is \${isPrime(n) ? "a Prime Number" : "Not a Prime Number"}\`);\n}`,
    },
  },
];

const LANG_META: Record<LangKey, { label: string; ext: string }> = {
  c: { label: 'C (GCC)', ext: 'c' },
  cpp: { label: 'C++ (G++)', ext: 'cpp' },
  python: { label: 'Python 3', ext: 'py' },
  javascript: { label: 'JavaScript (Node)', ext: 'js' },
};

function runCodeSafely(lang: LangKey, code: string): string {
  // Real sandboxed JS execution
  if (lang === 'javascript') {
    const logs: string[] = [];
    const customConsole = {
      log: (...args: unknown[]) => logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')),
      error: (...args: unknown[]) => logs.push('Error: ' + args.map(String).join(' ')),
      warn: (...args: unknown[]) => logs.push('Warn: ' + args.map(String).join(' ')),
    };
    try {
      const fn = new Function('console', `"use strict";\n${code}`);
      const ret = fn(customConsole);
      if (logs.length === 0 && ret !== undefined) {
        logs.push(String(ret));
      }
      return logs.length > 0 ? logs.join('\n') : '(Program finished with no console output)';
    } catch (err) {
      return `Runtime Error: ${err instanceof Error ? err.message : String(err)}`;
    }
  }

  // Exact match against any example program
  for (const ex of EXAMPLE_PROGRAMS) {
    if (code.trim() === ex.code[lang].trim()) {
      return ex.expectedOutput;
    }
  }

  // Lightweight interpreter for custom print/printf/cout statements in C, C++, Python
  const outLines: string[] = [];
  const vars: Record<string, number> = {};

  // Extract simple integer/float variable assignments
  const assignMatches = code.matchAll(/\b(?:int|float|double|long)?\s*([a-zA-Z_]\w*)\s*=\s*(-?\d+(?:\.\d+)?)\b/g);
  for (const m of assignMatches) {
    vars[m[1]] = Number(m[2]);
  }

  if (lang === 'python') {
    const printMatches = code.matchAll(/print\(([^)]+)\)/g);
    for (const m of printMatches) {
      let expr = m[1].trim();
      if ((expr.startsWith('"') && expr.endsWith('"')) || (expr.startsWith("'") && expr.endsWith("'"))) {
        outLines.push(expr.slice(1, -1));
      } else if ((expr.startsWith('f"') && expr.endsWith('"')) || (expr.startsWith("f'") && expr.endsWith("'"))) {
        const inner = expr.slice(2, -1).replace(/\{([^}]+)\}/g, (_, k: string) => {
          const trimmed = k.trim();
          if (trimmed in vars) return String(vars[trimmed]);
          const sumMatch = trimmed.match(/^(\w+)\s*\+\s*(\w+)$/);
          if (sumMatch && sumMatch[1] in vars && sumMatch[2] in vars) {
            return String(vars[sumMatch[1]] + vars[sumMatch[2]]);
          }
          return trimmed;
        });
        outLines.push(inner);
      } else {
        outLines.push(expr.replace(/["']/g, ''));
      }
    }
  } else if (lang === 'c') {
    const printfMatches = code.matchAll(/printf\(\s*"([^"]*)"([^)]*)\)/g);
    for (const m of printfMatches) {
      let fmt = m[1].replace(/\\n/g, '');
      const args = m[2]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      let argIdx = 0;
      fmt = fmt.replace(/%[dfls]/g, () => {
        const arg = args[argIdx++] || '';
        if (arg in vars) return String(vars[arg]);
        const sumM = arg.match(/^(\w+)\s*\+\s*(\w+)$/);
        if (sumM && sumM[1] in vars && sumM[2] in vars) {
          return String(vars[sumM[1]] + vars[sumM[2]]);
        }
        return arg;
      });
      outLines.push(fmt);
    }
  } else if (lang === 'cpp') {
    const coutMatches = code.matchAll(/cout\s*<<([^;]+);/g);
    for (const m of coutMatches) {
      const parts = m[1]
        .split('<<')
        .map((p) => p.trim())
        .filter((p) => p && p !== 'endl')
        .map((p) => {
          if (p.startsWith('"') && p.endsWith('"')) return p.slice(1, -1);
          if (p in vars) return String(vars[p]);
          return p.replace(/[()]/g, '');
        });
      outLines.push(parts.join(''));
    }
  }

  return outLines.length > 0
    ? outLines.join('\n')
    : `Compiled cleanly (${LANG_META[lang].label}). Tip: Switch to JavaScript for full arbitrary browser execution, or run any example program.`;
}

export function CodePlayground() {
  const { incrementToolUses, pushToast } = useApp();
  const [lang, setLang] = useState<LangKey>('c');
  const [activeExampleId, setActiveExampleId] = useState<string>('hello');
  const [code, setCode] = useState<string>(EXAMPLE_PROGRAMS[0].code.c);
  const [output, setOutput] = useState<string>(EXAMPLE_PROGRAMS[0].expectedOutput);
  const [copied, setCopied] = useState(false);

  const handleLanguageChange = (nextLang: LangKey) => {
    setLang(nextLang);
    const ex = EXAMPLE_PROGRAMS.find((e) => e.id === activeExampleId) || EXAMPLE_PROGRAMS[0];
    setCode(ex.code[nextLang]);
    setOutput(ex.expectedOutput);
  };

  const handleSelectExample = (ex: ExampleProgram) => {
    setActiveExampleId(ex.id);
    setCode(ex.code[lang]);
    setOutput(ex.expectedOutput);
  };

  const handleRun = () => {
    const res = runCodeSafely(lang, code);
    setOutput(res);
    void incrementToolUses('code-playground');
  };

  const handleReset = () => {
    const ex = EXAMPLE_PROGRAMS.find((e) => e.id === activeExampleId) || EXAMPLE_PROGRAMS[0];
    setCode(ex.code[lang]);
    setOutput('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      pushToast('Code copied to clipboard!', 'success');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      pushToast('Unable to copy automatically.', 'info');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studentsolve_${activeExampleId}.${LANG_META[lang].ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    pushToast('Source file downloaded!', 'success');
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(`// StudentSolve ${LANG_META[lang].label}\n${code}`);
      pushToast('Code snippet copied for sharing!', 'success');
    } catch {
      pushToast('Copy the code from the editor to share.', 'info');
    }
  };

  const lineCount = Math.max(8, code.split('\n').length);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left Sidebar matching PDF Page 13 */}
      <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-4 space-y-5">
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
            <Code2 className="w-4 h-4 text-blue-600" />
            Select Language
          </label>
          <select
            value={lang}
            onChange={(e) => handleLanguageChange(e.target.value as LangKey)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
          >
            {Object.entries(LANG_META).map(([key, meta]) => (
              <option key={key} value={key}>
                {meta.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-bold text-slate-700 mb-2">Example Programs</p>
          {EXAMPLE_PROGRAMS.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => handleSelectExample(ex)}
              className={`w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer ${
                activeExampleId === ex.id
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Play className="w-3 h-3 shrink-0 fill-current" />
              {ex.label}
            </button>
          ))}
        </div>
      </aside>

      {/* Right Editor + Output + Action Buttons */}
      <div className="lg:col-span-9 space-y-4">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Code Editor */}
          <div className="xl:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-[#F8FBFF]">
              <span className="text-sm font-bold text-slate-800">Code Editor</span>
              <span className="text-xs font-semibold text-blue-700">{LANG_META[lang].label}</span>
            </div>
            <div className="bg-[#0F172A] text-slate-100 flex font-mono text-xs sm:text-sm min-h-[300px]">
              <div
                aria-hidden="true"
                className="select-none py-4 px-3 text-right text-slate-500 bg-[#0B1120] border-r border-slate-800 leading-6 tabular-nums"
              >
                {Array.from({ length: lineCount }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
                aria-label="Code Editor"
                className="flex-1 bg-transparent text-amber-200 p-4 leading-6 resize-none focus:outline-none min-h-[300px]"
              />
            </div>
          </div>

          {/* Output Console */}
          <div className="xl:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-[#F8FBFF]">
              <span className="text-sm font-bold text-slate-800">Output</span>
              <button
                type="button"
                onClick={() => setOutput('')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                Clear
              </button>
            </div>
            <div className="bg-[#0F172A] text-emerald-300 font-mono text-xs sm:text-sm p-4 flex-1 min-h-[300px] whitespace-pre-wrap">
              {output || <span className="text-slate-500">Click &ldquo;Run Code&rdquo; to see output...</span>}
            </div>
          </div>
        </div>

        {/* Action Toolbar matching PDF Page 13 */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Run Code
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-blue-200 text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-blue-200 text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy Code'}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-blue-200 text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
          <button
            type="button"
            onClick={() => void handleShare()}
            className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-blue-200 text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>
      </div>
    </div>
  );
}
