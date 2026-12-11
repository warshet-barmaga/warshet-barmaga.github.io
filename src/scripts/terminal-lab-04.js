// Interactive terminal for lesson 04 (mkdir, touch, cp, mv, rm, rmdir).
// Same idea as the lesson 03 lab: a small honest simulator, client-side only,
// starting from the warsha-deploy tree the video builds.

export const HOME = '/home/warsha';
export const LAB = HOME + '/warsha-lab';
export const PROJECT = LAB + '/warsha-deploy';

const baseTree = () => ({
  '/': { type: 'dir' },
  '/home': { type: 'dir' },
  [HOME]: { type: 'dir' },
  [LAB]: { type: 'dir' },
  [PROJECT]: { type: 'dir' },
  [PROJECT + '/app']: { type: 'dir' },
  [PROJECT + '/app/main.py']: { type: 'file' },
  [PROJECT + '/backups']: { type: 'dir' },
  [PROJECT + '/backups/app.example.env.backup']: { type: 'file' },
  [PROJECT + '/backups/app-backup']: { type: 'dir' },
  [PROJECT + '/backups/app-backup/main.py']: { type: 'file' },
  [PROJECT + '/config']: { type: 'dir' },
  [PROJECT + '/config/app.example.env']: { type: 'file' },
  [PROJECT + '/logs']: { type: 'dir' },
  [PROJECT + '/scripts']: { type: 'dir' },
  [PROJECT + '/scripts/deploy.sh']: { type: 'file' },
  [PROJECT + '/PROJECT-README.md']: { type: 'file' },
  [PROJECT + '/requirements.txt']: { type: 'file' },
});

const parentOf = (p) => {
  if (p === '/') return '/';
  const cut = p.lastIndexOf('/');
  return cut <= 0 ? '/' : p.slice(0, cut);
};
const nameOf = (p) => p.slice(p.lastIndexOf('/') + 1);

function normalize(path) {
  const parts = [];
  for (const seg of path.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return '/' + parts.join('/');
}

export const displayPath = (p) => {
  if (p === HOME) return '~';
  if (p.startsWith(HOME + '/')) return '~' + p.slice(HOME.length);
  return p;
};

export const TASKS = [
  { id: 'mkdir', label: 'أنشئ مجلد tests', hint: 'mkdir tests' },
  { id: 'touch', label: 'أنشئ test_main.py جوه tests', hint: 'touch tests/test_main.py' },
  { id: 'cp', label: 'انسخ الملف إلى backups', hint: 'cp tests/test_main.py backups/' },
  { id: 'rename', label: 'غيّر اسم النسخة لـ test_main.backup.py', hint: 'mv backups/test_main.py backups/test_main.backup.py' },
  { id: 'archive', label: 'أنشئ archive جوه backups', hint: 'mkdir backups/archive' },
  { id: 'move', label: 'انقل النسخة الاحتياطية لـ archive', hint: 'mv backups/test_main.backup.py backups/archive/' },
  { id: 'lsr', label: 'اعرض الهيكل بـ ls -R', hint: 'ls -R' },
  { id: 'rm', label: 'احذف ملف جوه مجلد التدريب', hint: 'rm file.txt' },
];

const WELCOME = [
  'warsha lab: a terminal you can break, nothing here touches your machine',
  'you start in ~/warsha-lab/warsha-deploy, the tree from the lesson',
  'try: mkdir tests, touch tests/test_main.py, cp, mv, rm, rmdir, ls -R',
  'type help for the list',
];

export function createTerminalLab04() {
  let fs = baseTree();
  let cwd = PROJECT;
  let hist = [];
  let ctx = { rm: 0, rmdir: 0, mkdirp: 0, lsr: 0, cp: 0, mv: 0, touch: 0 };

  const isDir = (p) => fs[p] && fs[p].type === 'dir';
  const isFile = (p) => fs[p] && fs[p].type === 'file';
  const exists = (p) => !!fs[p];

  const prompt = () => `warsha:${displayPath(cwd)}$ `;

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
      .map(nameOf)
      .sort();

  const childrenPaths = (dir) =>
    Object.keys(fs)
      .filter((p) => p !== dir && parentOf(p) === dir)
      .sort();

  const longEntry = (p) => {
    const name = nameOf(p);
    if (isDir(p)) return `drwxr-xr-x 2 warsha warsha 4096 Dec 10 16:40 ${name}`;
    return `-rw-r--r-- 1 warsha warsha    0 Dec 10 16:40 ${name}`;
  };

  const cloneTree = (from, to) => {
    fs[to] = { ...fs[from] };
    if (isDir(from)) {
      for (const p of childrenPaths(from)) cloneTree(p, to + '/' + nameOf(p));
    }
  };

  const removeTree = (p) => {
    if (isDir(p)) for (const c of childrenPaths(p)) removeTree(c);
    delete fs[p];
  };

  const ensureParents = (p) => {
    const par = parentOf(p);
    if (par === '/' || isDir(par)) return isDir(par);
    if (!exists(par)) {
      fs[par] = { type: 'dir' };
      return ensureParents(par);
    }
    return false;
  };

  function doMkdir(args) {
    let parents = false;
    const rest = [];
    for (const a of args) {
      if (a.startsWith('-') && a.length > 1) {
        if (a.includes('p')) parents = true;
      } else rest.push(a);
    }
    if (!rest.length) return ['mkdir: missing operand'];
    const out = [];
    for (const name of rest) {
      const target = resolve(name);
      if (exists(target)) {
        if (!parents) out.push(`mkdir: cannot create directory '${name}': File exists`);
        continue;
      }
      const par = parentOf(target);
      if (!isDir(par)) {
        if (!parents) {
          out.push(`mkdir: cannot create directory '${name}': No such file or directory`);
          continue;
        }
        ensureParents(target);
        ctx.mkdirp += 1;
      }
      fs[target] = { type: 'dir' };
    }
    return out;
  }

  function doTouch(args) {
    if (!args.length) return ['touch: missing file operand'];
    const out = [];
    for (const name of args) {
      const target = resolve(name);
      if (isDir(target)) {
        out.push(`touch: cannot touch '${name}': Is a directory`);
        continue;
      }
      const par = parentOf(target);
      if (!isDir(par)) {
        out.push(`touch: cannot touch '${name}': No such file or directory`);
        continue;
      }
      if (!exists(target)) {
        fs[target] = { type: 'file' };
        ctx.touch += 1;
      }
    }
    return out;
  }

  function doCp(args) {
    let recursive = false;
    let interactive = false;
    const rest = [];
    for (const a of args) {
      if (a.startsWith('-') && a.length > 1) {
        if (a.includes('r') || a.includes('R')) recursive = true;
        if (a.includes('i')) interactive = true;
      } else rest.push(a);
    }
    if (rest.length < 2) return ['cp: missing destination file operand'];
    const src = resolve(rest[0]);
    let dst = resolve(rest[1]);
    if (!exists(src)) return [`cp: cannot stat '${rest[0]}': No such file or directory`];
    if (isDir(src) && !recursive) return [`cp: -r not specified; omitting directory '${rest[0]}'`];
    if (isDir(dst)) dst = dst + '/' + nameOf(src);
    if (!isDir(parentOf(dst))) return [`cp: cannot create '${rest[1]}': No such file or directory`];
    if (exists(dst) && interactive) return [`cp: overwrite '${rest[1]}'? (n skipped in this lab)`];
    if (isDir(src)) removeTree(dst);
    cloneTree(src, dst);
    ctx.cp += 1;
    return [];
  }

  function doMv(args) {
    let interactive = false;
    const rest = [];
    for (const a of args) {
      if (a.startsWith('-') && a.length > 1) {
        if (a.includes('i')) interactive = true;
      } else rest.push(a);
    }
    if (rest.length < 2) return ['mv: missing destination file operand'];
    const src = resolve(rest[0]);
    let dst = resolve(rest[1]);
    if (!exists(src)) return [`mv: cannot stat '${rest[0]}': No such file or directory`];
    if (isDir(dst)) dst = dst + '/' + nameOf(src);
    if (dst === src) return [`mv: '${rest[0]}' and '${rest[1]}' are the same file`];
    if (dst.startsWith(src + '/')) return ['mv: cannot move a directory into itself'];
    if (!isDir(parentOf(dst))) return [`mv: cannot move '${rest[0]}': No such file or directory`];
    if (exists(dst) && interactive) return [`mv: overwrite '${rest[1]}'? (n skipped in this lab)`];
    if (exists(dst)) removeTree(dst);
    cloneTree(src, dst);
    removeTree(src);
    ctx.mv += 1;
    return [];
  }

  function doRm(args) {
    let recursive = false;
    let dirAllowed = false;
    let interactive = false;
    const rest = [];
    for (const a of args) {
      if (a.startsWith('-') && a.length > 1) {
        if (a.includes('r') || a.includes('R')) recursive = true;
        if (a.includes('d')) dirAllowed = true;
        if (a.includes('i')) interactive = true;
      } else rest.push(a);
    }
    if (!rest.length) return ['rm: missing operand'];
    const out = [];
    for (const name of rest) {
      const target = resolve(name);
      if (!exists(target)) {
        out.push(`rm: cannot remove '${name}': No such file or directory`);
        continue;
      }
      if (isDir(target) && !recursive && !dirAllowed) {
        out.push(`rm: cannot remove '${name}': Is a directory`);
        continue;
      }
      if (interactive) {
        out.push(`rm: remove '${name}'? (y assumed in this lab)`);
      }
      removeTree(target);
      ctx.rm += 1;
    }
    return out;
  }

  function doRmdir(args) {
    if (!args.length) return ['rmdir: missing operand'];
    const out = [];
    for (const name of args) {
      const target = resolve(name);
      if (!exists(target)) {
        out.push(`rmdir: failed to remove '${name}': No such file or directory`);
        continue;
      }
      if (!isDir(target)) {
        out.push(`rmdir: failed to remove '${name}': Not a directory`);
        continue;
      }
      if (children(target).length) {
        out.push(`rmdir: failed to remove '${name}': Directory not empty`);
        continue;
      }
      delete fs[target];
      ctx.rmdir += 1;
    }
    return out;
  }

  function doLs(args) {
    let showAll = false;
    let long = false;
    let recursive = false;
    const rest = [];
    for (const a of args) {
      if (a.startsWith('-') && a.length > 1) {
        if (a.includes('a')) showAll = true;
        if (a.includes('l')) long = true;
        if (a.includes('R')) recursive = true;
      } else rest.push(a);
    }
    const target = resolve(rest[0]);
    if (!exists(target)) return [`ls: cannot access '${rest[0]}': No such file or directory`];
    if (isFile(target)) return [long ? longEntry(target) : nameOf(target)];

    if (recursive) {
      ctx.lsr += 1;
      const lines = [];
      const walk = (dir, label) => {
        lines.push(label + ':');
        const names = children(dir);
        for (const n of names) lines.push(n);
        lines.push('');
        for (const n of names) {
          const p = dir + '/' + n;
          if (isDir(p)) walk(p, './' + (label === '.' ? '' : label.replace(/^\.\//, '') + '/') + n);
        }
      };
      walk(target, '.');
      while (lines.length && lines[lines.length - 1] === '') lines.pop();
      return lines;
    }

    let names = children(target);
    if (showAll) names = ['.', '..', ...names];
    if (!names.length) return [];
    if (long) return names.map((n) => longEntry(n === '.' ? target : n === '..' ? parentOf(target) : target + '/' + n));
    return [names.join('  ')];
  }

  function doCd(args) {
    if (args.length > 1) return ['bash: cd: too many arguments'];
    const target = resolve(args[0]);
    if (isFile(target)) return [`bash: cd: ${args[0]}: Not a directory`];
    if (!isDir(target)) return [`bash: cd: ${args[0]}: No such file or directory`];
    cwd = target;
    return [];
  }

  const has = (p) => exists(p);
  const P = PROJECT;

  const checks = {
    mkdir: () => isDir(P + '/tests'),
    touch: () => isFile(P + '/tests/test_main.py'),
    cp: () => has(P + '/backups/test_main.py') || has(P + '/backups/archive/test_main.backup.py'),
    rename: () => has(P + '/backups/test_main.backup.py') || has(P + '/backups/archive/test_main.backup.py'),
    archive: () => isDir(P + '/backups/archive'),
    move: () => has(P + '/backups/archive/test_main.backup.py'),
    lsr: () => ctx.lsr > 0,
    rm: () => ctx.rm > 0,
  };

  function run(line) {
    const raw = line.trim();
    if (!raw) return { lines: [], clear: false };
    hist.push(raw);
    const [cmd, ...args] = raw.split(/\s+/);
    if (cmd === 'clear') return { lines: [], clear: true };
    if (cmd === 'pwd') return { lines: [cwd], clear: false };
    if (cmd === 'cd') return { lines: doCd(args), clear: false };
    if (cmd === 'ls') return { lines: doLs(args), clear: false };
    if (cmd === 'mkdir') return { lines: doMkdir(args), clear: false };
    if (cmd === 'touch') return { lines: doTouch(args), clear: false };
    if (cmd === 'cp') return { lines: doCp(args), clear: false };
    if (cmd === 'mv') return { lines: doMv(args), clear: false };
    if (cmd === 'rm') return { lines: doRm(args), clear: false };
    if (cmd === 'rmdir') return { lines: doRmdir(args), clear: false };
    if (cmd === 'history') {
      if (!hist.length) return { lines: [], clear: false };
      const width = String(hist.length).length + 3;
      return { lines: hist.map((h, i) => String(i + 1).padStart(width) + '  ' + h), clear: false };
    }
    if (cmd === 'help') {
      return {
        lines: [
          'commands in this lab:',
          '  mkdir [-p] dir        create a directory',
          '  touch file            create an empty file',
          '  cp [-r] src dst       copy a file, or a directory with -r',
          '  mv src dst            move or rename',
          '  rm [-r] [-i] target   remove a file (or a directory with -r)',
          '  rmdir dir             remove an empty directory',
          '  ls [-a] [-l] [-R]     list contents',
          '  cd, pwd, clear, history',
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
      ctx = { rm: 0, rmdir: 0, mkdirp: 0, lsr: 0, cp: 0, mv: 0, touch: 0 };
    },
    get cwd() {
      return cwd;
    },
  };
}
