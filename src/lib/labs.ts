import { getCollection } from 'astro:content';

export type LessonRef = {
  slug: string;
  title: string;
  lesson: number;
  module: number;
};

export type Lab = {
  id: string;
  num: number;
  title: string;
  level: string;
  time: string;
  goal: string;
  commands: string;
  steps: string[];
  expected: string;
  check: string;
  lesson: LessonRef;
};

export type LabGroup = LessonRef & { labs: Lab[] };

const HEADING = /<h3 id="lab-(\d+)">([\s\S]*?)<\/h3>/g;

const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

/** strip a leading "**label:**" from a block and collapse it to one line */
const after = (block: string, label: string) =>
  clean(
    block
      .replace(/^>\s*/gm, '')
      .replace(new RegExp(`^\\*\\*${label}:\\*\\*\\s*`), '')
  );

type Parsed = Pick<Lab, 'level' | 'time' | 'goal' | 'commands' | 'steps' | 'expected' | 'check'>;

/**
 * One lab is a run of markdown blocks between two <h3 id="lab-N"> headings:
 *   **المستوى والوقت:** level · time
 *   **الهدف:** the idea
 *   ```bash commands ```
 *   **الخطوات:** then a numbered list
 *   > **النتيجة المتوقعة:** expected output
 *   **إزاي تتأكد:** how to verify
 * Anything missing is left empty rather than failing the build, so a lab with a
 * different shape still shows up with the parts it does have.
 */
function parseLab(chunk: string): Parsed {
  const out: Parsed = {
    level: '',
    time: '',
    goal: '',
    commands: '',
    steps: [],
    expected: '',
    check: '',
  };

  for (const raw of chunk.split(/\n\s*\n/)) {
    const block = raw.trim();
    if (!block) continue;

    if (block.startsWith('**المستوى والوقت:**')) {
      const [level, time] = after(block, 'المستوى والوقت')
        .split('·')
        .map((s) => s.trim());
      out.level = level ?? '';
      out.time = time ?? '';
    } else if (block.startsWith('**الهدف:**')) {
      out.goal = after(block, 'الهدف');
    } else if (block.startsWith('```')) {
      out.commands = block.replace(/^```[a-z]*\n?/i, '').replace(/```$/, '').trim();
    } else if (block.startsWith('> **النتيجة المتوقعة:**')) {
      out.expected = after(block, 'النتيجة المتوقعة');
    } else if (block.startsWith('**إزاي تتأكد:**')) {
      out.check = after(block, 'إزاي تتأكد');
    } else if (/^\d+\.\s/.test(block)) {
      out.steps = block
        .split('\n')
        .filter((line) => /^\d+\.\s/.test(line.trim()))
        .map((line) => line.trim().replace(/^\d+\.\s+/, ''));
    }
  }

  return out;
}

/** Every lab in every published lesson of one language, grouped by lesson. */
export async function getLabGroups(lang: 'ar' | 'en'): Promise<LabGroup[]> {
  const entries = await getCollection(
    'lessons',
    ({ data }) =>
      data.language === lang && (data.status === 'published' || data.status === 'updated')
  );

  const groups: LabGroup[] = [];

  for (const entry of entries) {
    const body = entry.body ?? '';
    const lesson: LessonRef = {
      slug: entry.data.slug,
      title: entry.data.title,
      lesson: entry.data.lesson,
      module: entry.data.module,
    };

    const marks = [...body.matchAll(HEADING)].map((m) => ({
      num: Number(m[1]),
      title: clean(m[2]).replace(/^لاب\s*\d+\s*[:：]\s*/, ''),
      start: m.index ?? 0,
      end: (m.index ?? 0) + m[0].length,
    }));

    const labs: Lab[] = marks.map((mark, i) => {
      const chunk = body.slice(mark.end, i + 1 < marks.length ? marks[i + 1].start : body.length);
      return {
        id: `${lesson.slug}-lab-${mark.num}`,
        num: mark.num,
        title: mark.title,
        ...parseLab(chunk),
        lesson,
      };
    });

    if (labs.length) groups.push({ ...lesson, labs });
  }

  groups.sort((a, b) => a.module - b.module || a.lesson - b.lesson);
  return groups;
}
