import type { Language } from '../i18n';

// All homepage copy lives here. Edit this file to update the text on the site.

export const PROFILE = {
  name: 'Cường Vũ',
  shortName: 'Cường VM',
  handle: 'cuongvm2307',
  email: 'cuongvm2307@gmail.com',
  github: 'https://github.com/cuongvm2307',
  linkedin: 'https://www.linkedin.com/in/cuong-vu-532621119/',
  facebook: 'https://www.facebook.com/cuongvm2307',
  startYear: 2014
};

export const yearsOfExperience = () => new Date().getFullYear() - PROFILE.startYear;

type Bi = Record<Language, string>;

export interface Pillar {
  tag: string;
  title: Bi;
  body: Bi;
  points: Record<Language, string[]>;
}

export interface Job {
  period: string;
  company: string;
  role: string;
  body: Bi;
  current?: boolean;
}

export interface Project {
  code: string;
  title: string;
  stack: string[];
  body: Bi;
  metric: Bi;
}

export const copy = {
  vi: {
    nav: { ai: 'AI × Unity', stack: 'Kỹ năng', work: 'Kinh nghiệm', projects: 'Dự án', contact: 'Liên hệ', policy: 'Policy' },
    hero: {
      status: 'Đang nhận dự án & cơ hội hợp tác',
      kicker: 'Senior Unity Developer',
      lineA: 'Xây game bằng',
      lineB: 'Unity.',
      lineC: 'Tăng tốc bằng',
      lineD: 'AI.',
      sub: 'Hơn {years} năm làm game mobile & PC tại 5 studio. Tôi viết gameplay, tối ưu hiệu năng, dựng tool — và điều phối AI agent như một thành viên trong team để ship nhanh hơn mà không đánh đổi chất lượng.',
      ctaPrimary: 'Xem cách tôi dùng AI',
      ctaSecondary: 'Liên hệ hợp tác',
      stats: ['Năm kinh nghiệm', 'Studio đã làm', 'Target FPS mobile', 'Quy trình làm việc']
    },
    ai: {
      eyebrow: '01 — AI-augmented engineering',
      title: 'Không chỉ dùng AI. Tôi thiết kế quy trình để AI làm việc đúng.',
      intro: 'AI viết code rất nhanh — nhưng game cần kiến trúc, hiệu năng và cảm giác chơi. Kinh nghiệm Unity cho tôi biết phải giao gì cho AI, kiểm tra gì, và giữ lại phần nào cho con người.',
      loopTitle: 'Vòng lặp làm việc mỗi ngày',
      loop: [
        ['Spec', 'Viết rõ yêu cầu, ràng buộc, quy ước code của dự án'],
        ['Agent', 'AI agent sinh code, test, editor tool theo spec'],
        ['Review', 'Senior review: kiến trúc, GC alloc, edge case'],
        ['Profile', 'Đo bằng Profiler trên thiết bị thật rồi mới merge']
      ]
    },
    stack: {
      eyebrow: '02 — Toolkit',
      title: 'Bộ kỹ năng của một Senior thời AI',
      unity: 'Unity & Game Engineering',
      aiLabel: 'AI & Automation'
    },
    work: {
      eyebrow: '03 — Hành trình',
      title: '{years} năm, 5 studio, một đam mê.',
      edu: 'Đại học Bách khoa Hà Nội — Cử nhân CNTT, xếp loại Giỏi (2010 – 2014)',
      now: 'Hiện tại'
    },
    projects: {
      eyebrow: '04 — Selected work',
      title: 'Hệ thống tôi đã xây',
      intro: 'Những module cốt lõi tôi thiết kế và tái sử dụng qua nhiều dự án.'
    },
    contact: {
      eyebrow: '05 — Let’s build',
      title: 'Có dự án Unity cần ship nhanh và chắc?',
      body: 'Dù bạn cần một Senior Unity Dev, một người dựng pipeline AI cho team, hay đưa LLM vào gameplay — hãy nhắn cho tôi.',
      cta: 'Gửi email cho tôi',
      copy: 'Sao chép email',
      copied: 'Đã sao chép!'
    },
    footer: 'Thiết kế & code cùng AI agent, review bởi con người.'
  },
  en: {
    nav: { ai: 'AI × Unity', stack: 'Skills', work: 'Experience', projects: 'Projects', contact: 'Contact', policy: 'Policy' },
    hero: {
      status: 'Open to projects & collaborations',
      kicker: 'Senior Unity Developer',
      lineA: 'I build games with',
      lineB: 'Unity.',
      lineC: 'I ship them faster with',
      lineD: 'AI.',
      sub: '{years}+ years shipping mobile & PC games across 5 studios. I write gameplay, squeeze performance, build tools — and orchestrate AI agents like teammates to ship faster without trading off quality.',
      ctaPrimary: 'See how I use AI',
      ctaSecondary: 'Work with me',
      stats: ['Years of experience', 'Studios', 'Mobile FPS target', 'Daily workflow']
    },
    ai: {
      eyebrow: '01 — AI-augmented engineering',
      title: 'I don’t just use AI. I engineer the workflow that makes AI reliable.',
      intro: 'AI writes code fast — but games need architecture, performance and game feel. Years of Unity tell me what to delegate to AI, what to verify, and what stays human.',
      loopTitle: 'My daily loop',
      loop: [
        ['Spec', 'Write clear requirements, constraints and project conventions'],
        ['Agent', 'AI agents generate code, tests and editor tools from the spec'],
        ['Review', 'Senior review: architecture, GC allocs, edge cases'],
        ['Profile', 'Measure with the Profiler on real devices before merging']
      ]
    },
    stack: {
      eyebrow: '02 — Toolkit',
      title: 'The skill set of a senior in the AI era',
      unity: 'Unity & Game Engineering',
      aiLabel: 'AI & Automation'
    },
    work: {
      eyebrow: '03 — Journey',
      title: '{years} years, 5 studios, one obsession.',
      edu: 'Hanoi University of Science and Technology — BTech in IT, grade: Very Good (2010 – 2014)',
      now: 'Now'
    },
    projects: {
      eyebrow: '04 — Selected work',
      title: 'Systems I have built',
      intro: 'Core modules I designed and keep reusing across productions.'
    },
    contact: {
      eyebrow: '05 — Let’s build',
      title: 'Got a Unity project that needs to ship fast — and solid?',
      body: 'Whether you need a Senior Unity Dev, someone to set up an AI pipeline for your team, or LLMs inside your gameplay — drop me a line.',
      cta: 'Email me',
      copy: 'Copy email',
      copied: 'Copied!'
    },
    footer: 'Designed & coded with AI agents, reviewed by a human.'
  }
};

export const PILLARS: Pillar[] = [
  {
    tag: 'AGENTIC CODING',
    title: { vi: 'AI agent trong workflow Unity', en: 'AI agents in the Unity workflow' },
    body: {
      vi: 'Dùng Claude Code, Cursor, Copilot như một pair-programmer có kỷ luật: sinh boilerplate, refactor, viết test và editor tool.',
      en: 'Claude Code, Cursor and Copilot as disciplined pair-programmers: boilerplate, refactors, tests and editor tooling.'
    },
    points: {
      vi: ['Rule & context file riêng cho từng dự án', 'Agent viết EditMode/PlayMode test', 'Refactor codebase cũ an toàn hơn'],
      en: ['Per-project rules & context files', 'Agents write EditMode/PlayMode tests', 'Safer refactors of legacy code']
    }
  },
  {
    tag: 'AI IN GAMEPLAY',
    title: { vi: 'LLM & AI bên trong game', en: 'LLMs & AI inside the game' },
    body: {
      vi: 'Đưa model ngôn ngữ vào gameplay: NPC hội thoại, sinh nội dung, gợi ý cân bằng — với kiểm soát chi phí và độ trễ.',
      en: 'Bringing language models into gameplay: conversational NPCs, generated content, balancing hints — with cost and latency under control.'
    },
    points: {
      vi: ['NPC hội thoại qua LLM API', 'Procedural quest / level data', 'Unity ML-Agents & Sentis'],
      en: ['LLM-driven NPC dialogue', 'Procedural quest / level data', 'Unity ML-Agents & Sentis']
    }
  },
  {
    tag: 'AI PIPELINE',
    title: { vi: 'Tự động hoá production', en: 'Automated production' },
    body: {
      vi: 'Dựng pipeline giúp cả team nhanh hơn: build, localization, review code và xử lý asset có AI hỗ trợ.',
      en: 'Pipelines that speed up the whole team: builds, localization, code review and AI-assisted asset processing.'
    },
    points: {
      vi: ['AI dịch & kiểm tra localization', 'AI review pull request', 'Prompt → prototype asset nhanh'],
      en: ['AI translation & localization QA', 'AI pull-request review', 'Prompt → prototype assets fast']
    }
  }
];

export const UNITY_SKILLS: Array<[string, number]> = [
  ['C# / Unity Engine', 96],
  ['Gameplay & Combat Systems', 94],
  ['Mobile Optimization (Android/iOS)', 92],
  ['UI Flow / UGUI / UI Toolkit', 90],
  ['Editor Tools & Pipelines', 88],
  ['Multiplayer (Photon / Mirror / NGO)', 82]
];

export const AI_SKILLS: Array<[string, number]> = [
  ['Agentic coding (Claude Code, Cursor)', 94],
  ['Prompt & context engineering', 92],
  ['LLM API integration', 86],
  ['AI-assisted testing & review', 88],
  ['Workflow automation / CI', 84],
  ['ML-Agents / Sentis', 72]
];

export const TECH_TAGS = [
  'Unity', 'C#', 'Addressables', 'DOTween', 'UniTask', 'Zenject', 'ScriptableObject', 'Shader Graph',
  'URP', 'Photon', 'Firebase', 'Git', 'Claude Code', 'Cursor', 'Copilot', 'LLM APIs', 'MCP', 'Python'
];

export const JOBS: Job[] = [
  {
    period: '2022 — Now',
    company: 'Inwave Studio',
    role: 'Senior Unity Developer',
    current: true,
    body: {
      vi: 'Phát triển gameplay & hệ thống cốt lõi, định hướng kỹ thuật, và đưa AI agent vào quy trình phát triển hằng ngày.',
      en: 'Core gameplay & systems, technical direction, and bringing AI agents into the daily development workflow.'
    }
  },
  {
    period: '2021 — 2022',
    company: 'Wild Thunder Studio',
    role: 'Senior Unity Developer',
    body: {
      vi: 'Senior Unity Developer full-time tại Hà Nội, phụ trách các module gameplay và chất lượng code.',
      en: 'Full-time Senior Unity Developer in Hanoi, owning gameplay modules and code quality.'
    }
  },
  {
    period: '2021',
    company: 'DZS Technology',
    role: 'Game Developer',
    body: {
      vi: 'Phát triển gameplay, module Unity và quy trình vận hành game.',
      en: 'Gameplay development, Unity modules and live game operations.'
    }
  },
  {
    period: '2015 — 2021',
    company: 'Viguys Entertainment',
    role: 'Game Developer',
    body: {
      vi: '6 năm, nhiều dự án game mobile: gameplay, UI flow, build pipeline và phối hợp với team production.',
      en: '6 years across many mobile titles: gameplay, UI flow, build pipelines and close work with production.'
    }
  },
  {
    period: '2014 — 2015',
    company: 'Sunnet',
    role: 'Game Developer',
    body: {
      vi: 'Khởi đầu sự nghiệp với Unity/C# và quy trình sản xuất game.',
      en: 'Where it started: Unity/C# and the game production process.'
    }
  }
];

export const PROJECTS: Project[] = [
  {
    code: 'SYS-01',
    title: 'Mobile RPG Combat Framework',
    stack: ['Unity', 'C#', 'State Machine', 'Object Pool'],
    body: {
      vi: 'Combo chain, hit pause, knockback, enemy AI và pooling cho projectile/VFX. Config bằng ScriptableObject để designer tự chỉnh.',
      en: 'Combo chains, hit pause, knockback, enemy AI and pooling for projectiles/VFX. ScriptableObject config so designers can tune it themselves.'
    },
    metric: { vi: '60 FPS ổn định trên máy tầm trung', en: 'Stable 60 FPS on mid-range devices' }
  },
  {
    code: 'SYS-02',
    title: 'Realtime Multiplayer Core',
    stack: ['Photon', 'Mirror', 'RPC', 'Interpolation'],
    body: {
      vi: 'Lobby/room lifecycle, interpolation cho remote player, RPC cho skill & hit confirm, service layer để đổi backend dễ dàng.',
      en: 'Lobby/room lifecycle, remote interpolation, RPCs for skills & hit confirms, and a service layer that makes backends swappable.'
    },
    metric: { vi: 'Đổi backend mạng không sửa gameplay', en: 'Swap network backends without touching gameplay' }
  },
  {
    code: 'SYS-03',
    title: 'Casual LiveOps Toolkit',
    stack: ['Remote Config', 'Firebase', 'Analytics', 'UI Stack'],
    body: {
      vi: 'Daily reward, shop, ví tiền tệ, popup flow và analytics wrapper — tái sử dụng qua nhiều game casual.',
      en: 'Daily rewards, shop, currency wallet, popup flow and analytics wrapper — reused across many casual titles.'
    },
    metric: { vi: 'Dựng meta-game mới trong vài ngày', en: 'New meta-game set up in days' }
  },
  {
    code: 'SYS-04',
    title: 'AI-Assisted Dev Pipeline',
    stack: ['Claude Code', 'MCP', 'Unity Editor', 'CI'],
    body: {
      vi: 'Bộ rule, context và editor tool giúp AI agent hiểu dự án Unity: sinh script theo convention, viết test, tự kiểm tra trước khi review.',
      en: 'Rules, context and editor tools that help AI agents understand a Unity project: convention-aware scripts, tests, self-checks before review.'
    },
    metric: { vi: 'Ít boilerplate, nhiều thời gian cho gameplay', en: 'Less boilerplate, more time for gameplay' }
  }
];

export const TERMINAL_SCRIPT: Array<{ kind: 'cmd' | 'out' | 'ok' | 'ai'; text: string }> = [
  { kind: 'cmd', text: 'claude "add a pooled projectile system, follow /Docs/conventions.md"' },
  { kind: 'ai', text: 'Reading Assets/Scripts/Combat … 42 files indexed' },
  { kind: 'ai', text: 'Plan: ProjectilePool.cs · ProjectileConfig (SO) · 6 tests' },
  { kind: 'out', text: '+ Assets/Scripts/Combat/ProjectilePool.cs' },
  { kind: 'out', text: '+ Assets/Tests/EditMode/ProjectilePoolTests.cs' },
  { kind: 'ok', text: '✓ 6/6 tests passed · 0 B GC alloc per shot' },
  { kind: 'cmd', text: 'unity -batchmode -buildTarget Android' },
  { kind: 'ok', text: '✓ Build OK · 60 FPS on mid-range Android · ready for review' }
];
