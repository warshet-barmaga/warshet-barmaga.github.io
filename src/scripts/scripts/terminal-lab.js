// Interactive terminal for the lesson labs.
// A small, honest simulator of the warsha-lab tree: same commands the lesson
// teaches, same outputs, no network and no backend.

export const HOME = '/home/warsha';
export const PROJECT = HOME + '/warsha-lab/warsha-deploy';

const DIRS = {
  '/': ['home'],
  '/home': ['warsha'],
  [HOME]: ['warsha-lab'],
  [HOME + '/warsha-lab']: ['warsha-deploy'],
  [PROJECT]: ['app', 'config', 'logs', 'scripts'],
  [PROJECT + '/app']: [],
  [PROJECT + '/config']: [],
  [PROJECT + '/logs']: [],
  [PROJECT + '/scripts']: [],
};

const FILES = new Set([PROJECT + '/.env.example']);

const isDir = (p) => Object.prototype.hasOwnProperty.call(DIRS, p);
const isFile = (p) => FILES.has(p);
const parentOf = (p) => {
  if (p === '/') return '/';
  const cut = p.lastIndexOf('/');
  return cut <= 0 ? '/' : p.slice(0, cut);
};

function normalize(path) {
  const parts = [];
  for (const seg of path.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return '/' + parts.join('/');
}

function resolve(cwd, arg) {
  if (!arg) return cwd;
  if (arg === '~') return HOME;
  if (arg.startsWith('~/')) return normalize(HOME + arg.slice(1));
  if (arg.startsWith('/')) return normalize(arg);
  return normalize(cwd + '/' + arg);
}

export function displayPath(p) {
  if (p === HOME) return '~';
  if (p.startsWith(HOME + '/')) return '~' + p.slice(HOME.length);
  return p;
}

export const TASKS = [
  { id: 'pwd', label: 'اعرف مكانك الحالي', hint: 'pwd' },
  { id: 'ls', label: 'اعرض محتويات المجلد', hint: 'ls' },
  { id: 'lsa', label: 'اعرض الملفات المخفية', hint: 'ls -a' },
  { id: 'app', label: 'ادخل مجلد app', hint: 'cd app' },
  { id: 'up', label: 'ارجع للمجلد الأب', hint: 'cd ..' },
  { id: 'home', label: 'انتقل إلى الـHome', hint: 'cd ~' },
  { id: 'prev', label: 'ارجع للمجلد السابق', hint: 'cd -' },
  { id: 'history', label: 'راجع سجل الأوامر', hint: 'history' },
];

const WELCOME = [
  'warsha lab: a terminal you can break, nothing here touches your machine',
  'you start in ~/warsha-lab/warsha-deploy, the project from the lesson',
  'try: pwd, ls, ls -a, ls -l, cd app, cd .., cd ~, cd -, clear, history',
  'type help for the list',
];

function longEntry(name, path) {
  const stamp = 'Dec  9 12:04';
  if (isDir(path)) return `drwxr-xr-x 2 warsha warsha 4096 ${stamp} ${name}`;
  return `-rw-r--r-- 1 warsha warsha    0 ${stamp} ${name}`;
}

export function createTerminalLab() {
  let cwd = PROJECT;
  let prev = null;
  let hist = [];
  let seen = { pwd: 0, ls: 0, lsa: 0, app: 0, up: 0, home: 0, prev: 0, history: 0 };

  const prompt = () => `warsha:${displayPath(cwd)}$ `;

  function moveTo(next, { countApp = true, countUp = true } = {}) {
    const from = cwd;
    if (countUp && next === parentOf(from) && from !== '/') seen.up += 1;
    prev = from;
    cwd = next;
    if (countApp && next === PROJECT + '/app') seen.app += 1;
    if (next === HOME) seen.home += 1;
  }

  function doCd(args) {
    if (args.length > 1) return ['bash: cd: too many arguments'];
    const arg = args[0];

    if (arg === '-') {
      if (!prev) return ['bash: cd: OLDPWD not set'];
      const target = prev;
      moveTo(target, { countApp: false, countUp: false });
      seen.prev += 1;
      return [target];
    }

    const target = resolve(cwd, arg);
    if (isFile(target)) return [`bash: cd: ${arg || target}: Not a directory`];
    if (!isDir(target)) return [`bash: cd: ${arg || target}: No such file or directory`];
    moveTo(target);
    return [];
  }

  function doLs(args) {
    let showAll = false;
    let long = false;
    const rest = [];
    for (const a of args) {
      if (a.startsWith('-') && a.length > 1) {
        if (a.includes('a')) showAll = true;
        if (a.includes('l')) long = true;
      } else {
        rest.push(a);
      }
    }
    const target = resolve(cwd, rest[0]);
    seen.ls += 1;
    if (showAll) seen.lsa += 1;

    if (isFile(target)) {
      const name = target.slice(target.lastIndexOf('/') + 1);
      return [long ? longEntry(name, target) : name];
    }
    if (!isDir(target)) {
      return [`ls: cannot access '${rest[0] || target}': No such file or directory`];
    }
    let names = DIRS[target].slice().sort();
    if (showAll) {
      names = ['.', '..', ...names, ...hiddenIn(target)].sort((a, b) => {
        const rank = (n) => (n === '.' ? 0 : n === '..' ? 1 : 2);
        return rank(a) - rank(b) || a.localeCompare(b);
      });
    }
    if (!names.length) return [];
    if (long) return names.map((n) => longEntry(n, n === '.' ? target : n === '..' ? parentOf(target) : target + '/' + n));
    return [names.join('  ')];
  }

  function hiddenIn(dir) {
    return [...FILES]
      .filter((f) => parentOf(f) === dir)
      .map((f) => f.slice(f.lastIndexOf('/') + 1))
      .sort();
  }

  function run(line) {
    const raw = line.trim();
    if (!raw) return { lines: [], clear: false };
    hist.push(raw);
    const [cmd, ...args] = raw.split(/\s+/);

    if (cmd === 'clear') return { lines: [], clear: true };
    if (cmd === 'pwd') {
      seen.pwd += 1;
      return { lines: [cwd], clear: false };
    }
    if (cmd === 'cd') return { lines: doCd(args), clear: false };
    if (cmd === 'ls') return { lines: doLs(args), clear: false };
    if (cmd === 'history') {
      seen.history += 1;
      if (!hist.length) return { lines: [], clear: false };
      const width = String(hist.length).length + 3;
      return {
        lines: hist.map((h, i) => String(i + 1).padStart(width) + '  ' + h),
        clear: false,
      };
    }
    if (cmd === 'help') {
      return {
        lines: [
          'commands in this lab:',
          '  pwd        print the current directory',
          '  ls [-a] [-l] [dir]   list contents',
          '  cd [dir]   change directory (~ home, .. parent, - previous)',
          '  clear      clear the screen',
          '  history    list the commands you ran',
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
    tasks: () => TASKS.map((t) => ({ id: t.id, label: t.label, hint: t.hint, done: seen[t.id] > 0 })),
    doneCount: () => TASKS.filter((t) => seen[t.id] > 0).length,
    reset() {
      cwd = PROJECT;
      prev = null;
      hist = [];
      seen = { pwd: 0, ls: 0, lsa: 0, app: 0, up: 0, home: 0, prev: 0, history: 0 };
    },
    get cwd() {
      return cwd;
    },
  };
}
