// Interactive terminal for lesson 05 (cat, less, head, tail, tail -f).
// A small honest simulator, client-side only, starting from the warsha-deploy
// tree the video builds. `less` opens a pager mode: Space/b, /pattern, n, g, G, q.
// `tail -f` opens a follow mode: append with printf/echo >> file, leave with q.

export const HOME = '/home/warsha';
export const LAB = HOME + '/warsha-lab';
export const PROJECT = LAB + '/warsha-deploy';

const LOG_LINES = [
  '[INFO] Application starting',
  '[INFO] Loading configuration',
  '[INFO] Database connection established',
  '[WARNING] Cache is not configured',
  '[INFO] Application ready',
  '[ERROR] Example database timeout',
  '[INFO] Retrying database connection',
  '[INFO] Database connection restored',
  '[INFO] Health check passed',
  '[INFO] Request completed',
  '[WARNING] Slow response detected',
  '[INFO] Application running',
];

const ENV_LINES = [
  'APP_NAME=warsha-deploy',
  'APP_ENV=development',
  'APP_PORT=8000',
];

const baseTree = () => ({
  '/': { type: 'dir' },
  '/home': { type: 'dir' },
  [HOME]: { type: 'dir' },
  [LAB]: { type: 'dir' },
  [PROJECT]: { type: 'dir' },
  [PROJECT + '/app']: { type: 'dir' },
  [PROJECT + '/backups']: { type: 'dir' },
  [PROJECT + '/config']: { type: 'dir' },
  [PROJECT + '/config/app.example.env']: { type: 'file', lines: ENV_LINES.slice() },
  [PROJECT + '/logs']: { type: 'dir' },
  [PROJECT + '/logs/app.log']: { type: 'file', lines: LOG_LINES.slice() },
  [PROJECT + '/scripts']: { type: 'dir' },
  [PROJECT + '/scripts/deploy.sh']: { type: 'file', lines: ['#!/bin/bash', 'echo deploy'] },
});

const parentOf = (p) => {
  const i = p.lastIndexOf('/');
  return i <= 0 ? '/' : p.slice(0, i);
};
const nameOf = (p) => p.slice(p.lastIndexOf('/') + 1);
const normalize = (p) => {
  const out = [];
  for (const part of p.split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') out.pop();
    else out.push(part);
  }
  return '/' + out.join('/');
};
const displayPath = (p) => (p === HOME ? '~' : p.startsWith(HOME + '/') ? '~' + p.slice(HOME.length) : p);

export const TASKS = [
  { id: 'cat-env', label: 'اعرض ملف الـConfiguration بـ cat', hint: 'cat config/app.example.env' },
  { id: 'cat-n', label: 'اعرض الـLog مع أرقام السطور', hint: 'cat -n logs/app.log' },
  { id: 'less-search', label: 'افتح الـLog بـ less وابحث عن ERROR', hint: 'less logs/app.log ثم /ERROR' },
  { id: 'head-4', label: 'اعرض أول 4 سطور بـ head', hint: 'head -n 4 logs/app.log' },
  { id: 'tail-4', label: 'اعرض آخر 4 سطور بـ tail', hint: 'tail -n 4 logs/app.log' },
  { id: 'tail-f', label: 'تابع الـLog بـ tail -f وشوف سطر جديد', hint: 'tail -f logs/app.log ثم printf ... >> logs/app.log' },
];

const WELCOME = [
  'warsha lab: a terminal you can break, nothing here touches your machine',
  'you start in ~/warsha-lab/warsha-deploy, the tree from the lesson',
  'try: cat config/app.example.env, cat -n logs/app.log, less logs/app.log',
  '     head -n 4 logs/app.log, tail -n 4 logs/app.log, tail -f logs/app.log',
  'type help for the list',
];

export function createTerminalLab05() {
  let fs = baseTree();
  let cwd = PROJECT;
  let hist = [];
  let pager = null; // { path, offset, search, matches }
  let follow = null; // { path }
  let ctx = { cat: 0, catn: 0, less: 0, search: 0, next: 0, head: 0, tail: 0, follow: 0, append: 0 };

  const isDir = (p) => fs[p] && fs[p].type === 'dir';
  const isFile = (p) => fs[p] && fs[p].type === 'file';
  const exists = (p) => !!fs[p];
  const prompt = () =>
    pager ? ':' : follow ? '(following) ' : `warsha:${displayPath(cwd)}$ `;
  const resolve = (arg) => {
    if (!arg) return cwd;
    if (arg === '~') return HOME;
    if (arg.startsWith('~/')) return normalize(HOME + arg.slice(1));
    if (arg.startsWith('/')) return normalize(arg);
    return normalize(cwd + '/' + arg);
  };
  const children = (dir) =>
    Object.keys(fs)
      .filter((p) => p !== dir && parentOf(p) === dir)
      .sort();

  const PAGE = 10;

  function pageLines(path, offset) {
    const lines = fs[path].lines;
    return lines.slice(offset, offset + PAGE);
  }

  function pagerScreen() {
    const total = fs[pager.path].lines.length;
    const shown = pageLines(pager.path, pager.offset);
    const status =
      pager.offset + shown.length >= total
        ? `(END) ${displayPath(pager.path)}  ${pager.offset + 1}-${pager.offset + shown.length}/${total}  press q`
        : `: ${displayPath(pager.path)}  ${pager.offset + 1}-${pager.offset + shown.length}/${total}  Space=next  /pattern  q=quit`;
    return [...shown, status];
  }

  function openPager(arg) {
    const target = resolve(arg);
    if (!exists(target)) return [`less: ${arg}: No such file or directory`];
    if (isDir(target)) return [`less: ${arg}: Is a directory`];
    pager = { path: target, offset: 0, search: '', matches: [] };
    ctx.less += 1;
    return pagerScreen();
  }

  function pagerKey(raw) {
    const key = raw.trim();
    if (key === '' || key === 'space' || key === 's') {
      const total = fs[pager.path].lines.length;
      pager.offset = Math.min(pager.offset + PAGE, Math.max(0, total - PAGE));
      return pagerScreen();
    }
    if (key === 'b') {
      pager.offset = Math.max(0, pager.offset - PAGE);
      return pagerScreen();
    }
    if (key === 'g') {
      pager.offset = 0;
      return pagerScreen();
    }
    if (key === 'G') {
      const total = fs[pager.path].lines.length;
      pager.offset = Math.max(0, total - PAGE);
      return pagerScreen();
    }
    if (key === 'q' || key === 'ctrl+c') {
      pager = null;
      return [];
    }
    if (key.startsWith('/')) {
      const needle = key.slice(1);
      if (!needle) return pagerScreen();
      pager.search = needle;
      ctx.search += 1;
      return jumpToMatch(0);
    }
    if (key === 'n') {
      if (!pager.search) return ['no previous search: type /word first'];
      ctx.next += 1;
      const cur = pager.matches.findIndex((m) => m === pager.offset);
      return jumpToMatch(cur < 0 ? 0 : cur + 1);
    }
    return ['keys: Space (next page), b (back), /word (search), n (next match), g, G, q (quit)'];
  }

  function jumpToMatch(i) {
    const lines = fs[pager.path].lines;
    const matches = [];
    lines.forEach((l, idx) => {
      if (l.toLowerCase().includes(pager.search.toLowerCase())) matches.push(idx);
    });
    pager.matches = matches;
    if (!matches.length) return [`Pattern not found: ${pager.search}`];
    const pick = matches[Math.min(i, matches.length - 1)];
    pager.offset = Math.max(0, Math.min(pick - 1, lines.length - PAGE));
    return pagerScreen();
  }

  function readArgs(args) {
    let numbered = false;
    const files = [];
    for (const a of args) {
      if (a === '-n') numbered = true;
      else if (a.startsWith('-') && a.length > 1) {
        // other flags ignored in this lab
      } else files.push(a);
    }
    return { numbered, files };
  }

  function doCat(args) {
    const { numbered, files } = readArgs(args);
    if (!files.length) return ['cat: missing file operand'];
    const out = [];
    for (const f of files) {
      const target = resolve(f);
      if (!exists(target)) return [`cat: ${f}: No such file or directory`];
      if (isDir(target)) return [`cat: ${f}: Is a directory`];
      const lines = fs[target].lines;
      lines.forEach((l, i) => out.push(numbered ? String(i + 1).padStart(6) + '\t' + l : l));
    }
    if (numbered) ctx.catn += 1;
    else ctx.cat += 1;
    if (out.length > 24) {
      return [...out.slice(out.length - 24), '(the screen scrolled: that is why less exists)'];
    }
    return out;
  }

  function countArg(args, dflt) {
    for (let i = 0; i < args.length; i += 1) {
      if (args[i] === '-n' && args[i + 1]) return { n: parseInt(args[i + 1], 10) || dflt, files: args.slice(i + 2) };
      if (args[i].startsWith('-n') && args[i].length > 2) {
        return { n: parseInt(args[i].slice(2), 10) || dflt, files: args.slice(i + 1) };
      }
    }
    return { n: dflt, files: args.filter((a) => !a.startsWith('-')) };
  }

  function doHead(args) {
    const { n, files } = countArg(args, 10);
    if (!files.length) return ['head: missing file operand'];
    const target = resolve(files[0]);
    if (!exists(target)) return [`head: cannot open '${files[0]}' for reading: No such file or directory`];
    if (isDir(target)) return [`head: error reading '${files[0]}': Is a directory`];
    ctx.head += 1;
    return fs[target].lines.slice(0, n);
  }

  function doTail(args) {
    const { n, files } = countArg(args, 10);
    if (!files.length) return ['tail: missing file operand'];
    const target = resolve(files[0]);
    if (!exists(target)) return [`tail: cannot open '${files[0]}' for reading: No such file or directory`];
    if (isDir(target)) return [`tail: error reading '${files[0]}': Is a directory`];
    ctx.tail += 1;
    return fs[target].lines.slice(-n);
  }

  function openFollow(arg) {
    const target = resolve(arg);
    if (!exists(target)) return [`tail: cannot open '${arg}' for reading: No such file or directory`];
    follow = { path: target };
    ctx.follow += 1;
    return [
      ...fs[target].lines.slice(-10),
      '(following: append with  printf "[INFO] new request\\n" >> logs/app.log  then watch it appear, q to stop)',
    ];
  }

  function appendTo(path, text) {
    if (!isFile(path)) return false;
    fs[path].lines.push(text);
    ctx.append += 1;
    return true;
  }

  function followKey(raw) {
    const line = raw.trim();
    if (line === 'q' || line === 'ctrl+c') {
      follow = null;
      return [];
    }
    const m = line.match(/^(?:printf|echo)\s+(.*?)\s*>>\s*(\S+)$/);
    if (m) {
      const target = resolve(m[2]);
      let text = m[1].replace(/^['"]|['"]$/g, '').replace(/\\n$/, '');
      if (line.startsWith('echo')) text = m[1].replace(/^['"]|['"]$/g, '');
      if (!appendTo(target, text)) return [`bash: ${m[2]}: No such file or directory`];
      return [text, '(the line appeared on its own: that is tail -f)'];
    }
    return ['while following:  printf "text\\n" >> file   to append,  q to stop'];
  }

  function doCd(args) {
    const target = resolve(args[0] || '~');
    if (!exists(target)) return [`bash: cd: ${args[0]}: No such file or directory`];
    if (isFile(target)) return [`bash: cd: ${args[0]}: Not a directory`];
    cwd = target;
    return [];
  }

  function doLs(args) {
    const long = args.includes('-l');
    const target = resolve(args.filter((a) => !a.startsWith('-'))[0] || '.');
    if (!exists(target)) return [`ls: cannot access '${target}': No such file or directory`];
    if (isFile(target)) return [nameOf(target)];
    return children(target).map((p) =>
      long
        ? isDir(p)
          ? `drwxr-xr-x 2 warsha warsha 4096 Dec 11 17:20 ${nameOf(p)}`
          : `-rw-r--r-- 1 warsha warsha ${String((fs[p].lines || []).join('\n').length).padStart(4)} Dec 11 17:20 ${nameOf(p)}`
        : nameOf(p)
    );
  }

  const has = (p) => exists(p);
  const P = PROJECT;
  const checks = {
    'cat-env': () => ctx.cat > 0,
    'cat-n': () => ctx.catn > 0,
    'less-search': () => ctx.less > 0 && ctx.search > 0,
    'head-4': () => ctx.head > 0,
    'tail-4': () => ctx.tail > 0,
    'tail-f': () => ctx.follow > 0 && ctx.append > 0,
  };

  function run(line) {
    const raw = (line || '').replace(/\s+$/, '');
    if (pager) return { lines: pagerKey(raw), clear: false };
    if (follow) return { lines: followKey(raw), clear: false };
    const trimmed = raw.trim();
    if (!trimmed) return { lines: [], clear: false };
    hist.push(trimmed);
    const [cmd, ...args] = trimmed.split(/\s+/);
    if (cmd === 'clear') return { lines: [], clear: true };
    if (cmd === 'pwd') return { lines: [cwd], clear: false };
    if (cmd === 'cd') return { lines: doCd(args), clear: false };
    if (cmd === 'ls') return { lines: doLs(args), clear: false };
    if (cmd === 'cat') return { lines: doCat(args), clear: false };
    if (cmd === 'less') {
      if (!args.length) return { lines: ['less: missing file operand'], clear: false };
      return { lines: openPager(args[0]), clear: false };
    }
    if (cmd === 'head') return { lines: doHead(args), clear: false };
    if (cmd === 'tail') {
      if (args.includes('-f')) {
        const f = args.filter((a) => !a.startsWith('-'))[0];
        if (!f) return { lines: ['tail: missing file operand'], clear: false };
        return { lines: openFollow(f), clear: false };
      }
      return { lines: doTail(args), clear: false };
    }
    if (cmd === 'history') {
      const width = String(hist.length).length + 3;
      return { lines: hist.map((h, i) => String(i + 1).padStart(width) + '  ' + h), clear: false };
    }
    if (cmd === 'help') {
      return {
        lines: [
          'commands in this lab:',
          '  cat [-n] file         print a file (with line numbers with -n)',
          '  less file             open the pager: Space, b, /word, n, g, G, q',
          '  head [-n N] file      first N lines (10 by default)',
          '  tail [-n N] file      last N lines (10 by default)',
          '  tail -f file          follow the file, append with printf/echo >>, q to stop',
          '  ls [-l], cd, pwd, clear, history',
        ],
        clear: false,
      };
    }
    return { lines: [`bash: ${cmd}: command not found`], clear: false };
  }

  return {
    run,
    prompt,
    welcome: WELCOME,
    tasks: () => TASKS.map((t) => ({ id: t.id, label: t.label, hint: t.hint, done: !!checks[t.id]() })),
    doneCount: () => TASKS.filter((t) => checks[t.id]()).length,
    reset() {
      fs = baseTree();
      cwd = PROJECT;
      hist = [];
      pager = null;
      follow = null;
      ctx = { cat: 0, catn: 0, less: 0, search: 0, next: 0, head: 0, tail: 0, follow: 0, append: 0 };
    },
    get cwd() {
      return cwd;
    },
  };
      }
