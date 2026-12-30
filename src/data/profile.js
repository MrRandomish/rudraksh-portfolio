export const LINKS = {
  github: 'https://github.com/MrRandomish',
  email: 'rudrakshpu8@gmail.com',
  buddyosSite: 'https://mrrandomish.github.io/BuddyOS/',
  buddyosRepo: 'https://github.com/MrRandomish/BuddyOS',
  buddyosReleases: 'https://github.com/MrRandomish/BuddyOS/releases/latest',
  rboostSite: 'https://mrrandomish.github.io/',
  rboostUptodown: 'https://rboost-pro.en.uptodown.com/windows',
  rboostRepo: 'https://github.com/MrRandomish/MrRandomish.github.io',
  ipchatWeb: 'https://ipchat.netlify.app',
  ipchatUptodown: 'https://ip-chat.en.uptodown.com/windows',
  ipchatRepo: 'https://github.com/MrRandomish/chatappdownload',
  bribooks: 'https://www.bribooks.com/bookstore/a-ghostly-ghast-by-rudraksh-purohit/',
  youtubeRobotics:
    'https://youtube.com/playlist?list=PL3hkN9Kle2_BYDD1IM5_Z_0zsn-NvhpJu&si=e5YymhTIqzkaCAIs',
  certificate:
    'https://drive.google.com/file/d/1VJohU5D2HJjt7fQQYcbhyvF_FtTNkxbv/view?usp=sharing',
  zehenPr11: 'https://github.com/priyanshusta/ZEHEN/pull/11',
  zehenPr12: 'https://github.com/priyanshusta/ZEHEN/pull/12',
  zehenPr13: 'https://github.com/priyanshusta/ZEHEN/pull/13',
};

export const BUDDYOS_SPECS = [
  ['Desktop Shell', 'Tauri 2 · Rust'],
  ['Sidecar Runtime', 'Node.js 24.22.2'],
  ['Memory Engine', 'SQLite + FTS5'],
  ['Wake & Voice', 'NVIDIA Parakeet TDT 0.6B v3 · ONNX'],
  ['Audio Pipeline', 'Rust · CPAL · Local DSP'],
  ['Desktop Control', 'Windows UI Automation · OCR'],
  ['IPC Transport', 'Windows Named Pipes'],
  ['Local Models', 'Ollama · LM Studio'],
];

export const SOFTWARE_ITEMS = [
  {
    id: 'rboost',
    badge: 'Uptodown · v1.1',
    meta: '104 downloads · Windows',
    title: 'RBoost PRO',
    tagline: 'Zero-bloat PC optimisation for Windows.',
    summary:
      'A lightweight desktop utility built with Python, CustomTkinter, and PowerShell. Includes one-click optimisation, RAM & service tuning, Chrome/Edge cleanup, system restore points, and an App Residue Remover — refactored to remove bloated self-checks and effects for faster execution.',
    highlights: ['No ads or telemetry', 'PowerShell residue remover', 'Dark-mode CustomTkinter GUI'],
    primary: { label: 'Download on Uptodown', href: LINKS.rboostUptodown },
    secondary: [
      { label: 'Official Website', href: LINKS.rboostSite },
      { label: 'Source Code', href: LINKS.rboostRepo },
    ],
  },
  {
    id: 'ipchat',
    badge: 'Uptodown · 2.2 MB',
    meta: 'Windows · Direct IP',
    title: 'IP Chat',
    tagline: 'Direct messaging without accounts or central servers.',
    summary:
      'A co-owned lightweight command-line messaging utility for fast one-to-one communication directly via IP addresses. Packaged as a 2.2 MB Windows installer (ChatAppSetup.exe) and distributed on Uptodown and itch.io under The_Rudraksh.',
    highlights: ['No account registration', '2.2 MB Windows installer', 'Peer-style CLI chat'],
    primary: { label: 'Download on Uptodown', href: LINKS.ipchatUptodown },
    secondary: [
      { label: 'Web Page', href: LINKS.ipchatWeb },
      { label: 'Installer Repo', href: LINKS.ipchatRepo },
    ],
  },
  {
    id: 'jarvis',
    badge: 'WIP · 2025–2026',
    meta: 'Python · Voice AI',
    title: '3D Python JARVIS',
    tagline: 'Autonomous voice assistant with a Siri-style orb UI.',
    summary:
      'An active local Python desktop assistant (agent.py) exploring background voice-mode integration, LiveKit, and Gemini API — designed around an unprompted-autonomy architecture, compact orb interface, and Inno Setup Windows installer.',
    highlights: ['LiveKit + Gemini API', 'Unprompted autonomy blueprint', 'Inno Setup packaging'],
    primary: null,
    secondary: [],
  },
];

export const BOOKS = [
  {
    id: 'kali',
    style: 'kali',
    spine: 'THE LEGEND OF KALI — PART I',
    kicker: 'SCI-FI MYTHOLOGY',
    titleLines: ['The Legend', 'of Kali'],
    part: 'PART I',
    status: 'Completed Manuscript',
    metric: '62,844 words',
    date: 'May – Jul 2026',
    summary:
      'A full-length sci-fi mythology novel fusing ancient Indian mythic scale with futuristic technology. Completed at 62,844 words and submitted for publishing and literary representation to Siyahi, The Book Bakers, and BukAnt.',
    facts: [
      ['Genre', 'Sci-Fi Mythology'],
      ['Length', '62,844 words'],
      ['Submitted to', 'Siyahi · The Book Bakers · BukAnt'],
    ],
    cta: null,
  },
  {
    id: 'ghast',
    style: 'ghast',
    spine: 'A GHOSTLY GHAST',
    kicker: 'BRIBOOKS · 33 PAGES',
    titleLines: ['A Ghostly', 'Ghast'],
    part: 'SCI-FI & THE FUTURE',
    status: 'Self-Published',
    metric: '33 pages',
    date: 'May 2026',
    summary:
      'Published independently on BriBooks under Sci-Fi & The Future. Opens on the 2nd of April with a forest picnic alongside best friend Aarav — my first published book, live on the BriBooks bookstore.',
    facts: [
      ['Platform', 'BriBooks'],
      ['Length', '33 pages'],
      ['Released', 'May 2026'],
    ],
    cta: { label: 'Read on BriBooks', href: LINKS.bribooks },
  },
];

export const HARDWARE = [
  {
    date: 'Dec 2025',
    status: 'Prototype',
    title: 'IoT Smart Pill Dispenser',
    desc: 'ESP32 firmware synced via free NTP time servers and Arduino IoT Cloud to trigger two servos, sound an alert buzzer, and verify pill retrieval with an IR sensor.',
    tech: 'ESP32 · Arduino C/C++ · NTP · Arduino IoT Cloud',
  },
  {
    date: 'Aug 2026',
    status: 'Prototype',
    title: 'CropCraft Digital Banker',
    desc: 'Arduino electronic ATM and balance tracker using pushbuttons and an LCD display for the Kaushal Vikas agricultural board game.',
    tech: 'Arduino · Pushbuttons · LCD Module',
  },
  {
    date: 'Completed',
    status: 'Microdegree',
    title: 'Chaukidaar Patrol Bot & ArcherBot',
    desc: 'Autonomous patrol and mechanism-based robotics builds assembled and programmed for the Avishkaar Robotics Advanced Milestone Microdegree.',
    tech: 'Avishkaar Kit · Sensors & Actuators',
    links: [
      { label: 'YouTube Demos', href: LINKS.youtubeRobotics },
      { label: 'Certificate', href: LINKS.certificate },
    ],
  },
  {
    date: 'Ongoing',
    status: 'Research',
    title: 'Ultrasonic Scanning & Optical Study',
    desc: 'Exploring a low-cost servo-mounted ultrasonic scanner inspired by bat echolocation (Arduino/ESP32), plus printed micro-irregularities and viewer-light invariance.',
    tech: 'Exploratory Research',
  },
];

export const PRS = [
  {
    id: '#11',
    repo: 'priyanshusta/ZEHEN',
    title: 'Fix selftest() offline fallback when local model is absent',
    detail: 'Stubs _llama_ready and LOCAL_FILE alongside local_llm so python zehen.py --test passes without the 1.1 GB download.',
    href: LINKS.zehenPr11,
  },
  {
    id: '#12',
    repo: 'priyanshusta/ZEHEN',
    title: 'Stub LOCAL_FILE in test_ai_answers.py',
    detail: 'Ensures _do_myself() delegates to the mocked _agent when no API key or local model exists.',
    href: LINKS.zehenPr12,
  },
  {
    id: '#13',
    repo: 'priyanshusta/ZEHEN',
    title: 'Handle missing uiautomation import gracefully in ui_tabs()',
    detail: 'Moves the optional import inside try: so ui_tabs() returns [] instead of crashing go_url().',
    href: LINKS.zehenPr13,
  },
];

export const STACK = [
  {
    group: 'Actively shipped',
    items: ['Python', 'JavaScript', 'Node.js', 'Rust', 'Tauri 2', 'CustomTkinter', 'HTML', 'CSS', 'PowerShell'],
  },
  {
    group: 'Data, voice & desktop AI',
    items: ['SQLite', 'FTS5', 'ONNX Runtime', 'Parakeet TDT', 'CPAL', 'UI Automation', 'OCR', 'Ollama', 'LM Studio'],
  },
  {
    group: 'Hardware & distribution',
    items: ['Arduino Uno', 'ESP32', 'Arduino IoT Cloud', 'NTP', 'Git / GitHub', 'GitHub Actions', 'NSIS', 'Inno Setup', 'Netlify', 'Uptodown'],
  },
  {
    group: 'Exploring',
    items: ['Arduino C/C++', 'Assembly', 'LiveKit', 'Gemini API', 'MCP', 'Open WebUI'],
  },
];
