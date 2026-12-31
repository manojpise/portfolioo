/* Verified Public Portfolio Dataset — Single Source of Truth
 * Personal projects strictly limited to original public repositories on github.com/manojpise.
 * Company/internal projects are excluded from the Work folder and summarized only as NDA-safe role history.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Manoj Pise',
    handle: 'mpise',
    email: 'er.manojpise@gmail.com',
    location: 'Pune, India',
    cityShort: 'Pune, India',
    timezone: 'Asia/Kolkata',
    role: 'Software Development Engineer',
    availability: 'Bitmapper',
    dockStatus: 'Bitmapper · Pune',
    replyNote: 'Send email',
    avatar: 'assets/images/manoj-profile-real.jpg',
    wallpaper: 'assets/images/summit.webp',
    tagline: 'Software Development Engineer in Pune building desktop, video, and web applications.',
    bioParagraphs: [
      'I build practical desktop, embedded-UI, and web applications across C++17, Qt/QML, Python, Django, FastAPI, and React.',
      'Currently working as a Software Development Engineer at Bitmapper Integration Technology (Phoenix Group), Pune — following prior full-time and internship roles at Griffyn Robotech focused on real-time video UIs, communication protocols, and packaging.',
      'This folder showcases only my public personal repositories on GitHub. Proprietary company systems are intentionally excluded.'
    ],
    education: {
      degree: 'B.E. in Computer Engineering',
      school: 'KJ College of Engineering and Management Research, Savitribai Phule Pune University',
      period: '2021 – 2025',
      score: '7.8 / 10 CGPA'
    },
    publication: {
      badge: 'FIRST AUTHOR',
      venue: 'IJDSAI · Vol 02, Issue 06 · Nov 2024',
      title: 'Blockchain-Based Disk Rental System using IPFS',
      summary: 'Designed a peer-to-peer storage architecture combining blockchain consensus with IPFS content addressing to avoid single points of failure for unused disk rental.',
      url: 'https://github.com/manojpise',
      image: 'assets/images/blockchain-preview.svg'
    },
    links: {
      github: 'https://github.com/manojpise',
      linkedin: 'https://linkedin.com/in/manojpise',
      medium: 'https://medium.com/@manojpise',
      leetcode: 'https://leetcode.com/manojpise',
      hackerrank: 'https://hackerrank.com/manojpise',
      portfolio: 'https://manojpise.netlify.app'
    },
    services: [
      'Desktop & Real-Time Video Apps (C++17, Qt/QML, PySide6, GStreamer)',
      'Web Backends & Automation (Python, Django, FastAPI, React)',
      'Cross-Platform Packaging & Tooling (Docker, AppImage, Git, Linux)'
    ],
    stats: [
      { value: '9', label: 'Public GitHub projects' },
      { value: '22', label: 'Public GitHub repos' },
      { value: '224', label: 'Contributions (last year)' },
      { value: '1', label: 'IJDSAI paper' }
    ]
  },

  githubProfile: {
    login: 'manojpise',
    url: 'https://github.com/manojpise',
    contributionsLastYear: 224,
    publicRepos: 22,
    followers: 17,
    following: 21,
    company: 'Bit Mapper Integrations Pune',
    location: 'Pune, Maharashtra',
    since: 'Jul 2022',
    minorRepos: [
      { name: 'Ascii-Pixel-boomerang', lang: 'Python', color: '#3572A5', stars: 0, pushed: '2026-12-29', url: 'https://github.com/manojpise/Ascii-Pixel-boomerang', desc: 'Turn any video into a colorful or monochrome ASCII art boomerang animation using Python, OpenCV, and Pygame.' },
      { name: 'DripForm', lang: 'Django / HTML', color: '#2ea043', stars: 0, pushed: '2026-12-20', url: 'https://github.com/manojpise/DripForm', demo: 'https://dripform.vercel.app', desc: 'Email drip campaign & internship onboarding web app built with Django and deployed on Vercel.' },
      { name: 'Data-Structures-Algorithms', lang: 'Java / C++', color: '#e3963e', stars: 3, pushed: '2025-05-08', url: 'https://github.com/manojpise/Data-Structures-Algorithms', desc: 'Core DSA implementations, pattern exercises, and CSES problem-set solutions.' },
      { name: 'Yosemite-Park-Guide-Landing-Page', lang: 'HTML / CSS', color: '#e34c26', stars: 3, pushed: '2024-09-18', url: 'https://github.com/manojpise/Yosemite-Park-Guide-Landing-Page', demo: 'https://manojpisepatil.github.io/Yosemite-Park-Guide-Landing-Page/', desc: 'Responsive landing page built with HTML5 and CSS3, live on GitHub Pages.' }
    ]
  },

  folders: [
    { id: 'home', label: 'Home', sidebarLabel: 'Home', icon: 'home', date: '2026', dateSort: 20261231, category: 'Folder' },
    { id: 'about', label: 'About me', sidebarLabel: 'About', icon: 'user', date: '2026', dateSort: 20261228, category: 'Folder' },
    { id: 'work', label: 'Work', sidebarLabel: 'My Projects', icon: 'briefcase', date: '2026', dateSort: 20261230, category: 'Folder' },
    { id: 'contact', label: 'Contact me', sidebarLabel: 'Contact', icon: 'mail', date: '2026', dateSort: 20261225, category: 'Folder' }
  ],

  /* Strictly original public GitHub repositories (excludes forks, profile README, README-only, and company projects) */
  projects: [
    {
      id: 'ascii-pixel-boomerang',
      code: '01',
      title: 'Ascii-Pixel-boomerang',
      shortTitle: 'Ascii Pixel',
      category: 'python',
      categoryLabel: 'Python & Core',
      status: 'GITHUB · PYTHON',
      attribution: 'Personal Repo · github.com/manojpise',
      period: 'Updated Dec 29, 2026',
      dateSort: 20261229,
      year: 2026,
      platform: 'Python · OpenCV · Pygame',
      summary: 'Turns any video into a colorful or monochrome ASCII art boomerang animation using Python, OpenCV, and Pygame.',
      usePhotoCover: false,
      iconStyle: { bg: 'linear-gradient(145deg, #0b1630 0%, #1d4ed8 58%, #070b14 100%)', fg: '#dbeafe', glyph: 'video' },
      tags: ['Python', 'OpenCV', 'Pygame', 'ASCII Art', 'Video Processing'],
      metrics: [
        { label: 'Language', value: 'Python' },
        { label: 'Last Push', value: 'Dec 29, 2026' },
        { label: 'Scripts', value: 'rotate.py, rotated_color.py' },
        { label: 'Visibility', value: 'Public GitHub' }
      ],
      repoUrl: 'https://github.com/manojpise/Ascii-Pixel-boomerang',
      contributions: [
        'Converts source video frames into looping ASCII boomerang animations.',
        'Supports both monochrome (rotate.py) and color (rotated_color.py) rendering modes.',
        'Includes sample input/output demo videos directly in the repository.'
      ]
    },
    {
      id: 'dripform',
      code: '02',
      title: 'DripForm',
      shortTitle: 'DripForm',
      category: 'web',
      categoryLabel: 'Web & Frontend',
      status: 'LIVE ON VERCEL',
      attribution: 'Personal Repo · github.com/manojpise',
      period: 'Updated Dec 20, 2026',
      dateSort: 20261220,
      year: 2026,
      platform: 'Django · Python · HTML · Vercel',
      summary: 'Email drip campaigns and internship onboarding web application built with Django and deployed live on Vercel.',
      usePhotoCover: false,
      iconStyle: { bg: 'linear-gradient(145deg, #1d4ed8 0%, #3b82f6 55%, #0f172a 100%)', fg: '#eff6ff', glyph: 'mail-send' },
      tags: ['Django', 'Python', 'HTML', 'Vercel', 'Email Automation'],
      metrics: [
        { label: 'Live Demo', value: 'dripform.vercel.app' },
        { label: 'Last Push', value: 'Dec 20, 2026' },
        { label: 'Apps', value: 'dripform, internship' },
        { label: 'Hosting', value: 'Vercel Python' }
      ],
      repoUrl: 'https://github.com/manojpise/DripForm',
      demoUrl: 'https://dripform.vercel.app',
      contributions: [
        'Built Django project structure with dripform and internship modules plus Vercel api/ entrypoint.',
        'Configured serverless deployment via vercel.json and requirements.txt.',
        'Live at dripform.vercel.app for email drip campaign workflows.'
      ]
    },
    {
      id: 'internn',
      code: '03',
      title: 'internn',
      shortTitle: 'internn',
      category: 'web',
      categoryLabel: 'Web & Frontend',
      status: 'GITHUB · DJANGO',
      attribution: 'Personal Repo · github.com/manojpise',
      period: 'Updated Nov 29, 2025',
      dateSort: 20251129,
      year: 2025,
      platform: 'Python · Django · Vercel',
      summary: 'Django internship application platform with fusiontech and internship modules, build scripts, and Vercel configuration.',
      usePhotoCover: false,
      iconStyle: { bg: 'linear-gradient(145deg, #064e3b 0%, #10b981 58%, #022c22 100%)', fg: '#ecfdf5', glyph: 'mail' },
      tags: ['Python', 'Django', 'SQLite', 'Vercel'],
      metrics: [
        { label: 'Language', value: 'Python' },
        { label: 'Last Push', value: 'Nov 29, 2025' },
        { label: 'Modules', value: 'fusiontech, internship' },
        { label: 'Config', value: 'vercel.json' }
      ],
      repoUrl: 'https://github.com/manojpise/internn',
      contributions: [
        'Organized internship form and backend logic inside Django fusiontech and internship apps.',
        'Added build_files.sh and vercel.json for reproducible deployment.',
        'Maintained database schema and dependency manifest on GitHub.'
      ]
    },
    {
      id: 'about-os',
      code: '04',
      title: 'aboutOS',
      shortTitle: 'aboutOS',
      category: 'python',
      categoryLabel: 'Python & Core',
      status: 'GITHUB · DOCS & TOOLS',
      attribution: 'Personal Repo · github.com/manojpise',
      period: 'Updated Nov 23, 2025',
      dateSort: 20251123,
      year: 2025,
      platform: 'Android Engineering · Tools',
      summary: 'Documentation and helper tools covering bootloader unlocking, custom recovery flashing, rooting, and Magisk modules for Redmi Note 8 and Mi A2.',
      usePhotoCover: false,
      iconStyle: { bg: 'linear-gradient(145deg, #27272a 0%, #52525b 54%, #18181b 100%)', fg: '#f4f4f5', glyph: 'file' },
      tags: ['Bootloader Unlocking', 'Recovery Flashing', 'Magisk', 'Device Root', 'OS Changing'],
      metrics: [
        { label: 'Devices', value: 'Redmi Note 8, Mi A2' },
        { label: 'Last Push', value: 'Nov 23, 2025' },
        { label: 'Contents', value: 'TOOLS/, aboutOS/, mi A2/' },
        { label: 'Visibility', value: 'Public GitHub' }
      ],
      repoUrl: 'https://github.com/manojpise/aboutOS',
      contributions: [
        'Compiled structured device engineering notes covering bootloader unlocking and custom recovery.',
        'Included Magisk module and rooting references for Redmi Note 8 and Mi A2.',
        'Published supporting TOOLS/ directory and requirements on GitHub.'
      ]
    },
    {
      id: 'dsa',
      code: '05',
      title: 'Data-Structures-Algorithms',
      shortTitle: 'DSA & CSES',
      category: 'python',
      categoryLabel: 'Python & Core',
      status: '★ 3 · JAVA & C++',
      attribution: 'Personal Repo · github.com/manojpise',
      period: 'Updated May 8, 2025',
      dateSort: 20250508,
      year: 2025,
      platform: 'Java · C++ · Algorithms',
      summary: 'Collection of Data Structures & Algorithms practice code, pattern problems, and CSES Problem Set solutions.',
      usePhotoCover: false,
      iconStyle: { bg: 'linear-gradient(145deg, #431407 0%, #c2410c 58%, #1c1917 100%)', fg: '#fed7aa', glyph: 'code' },
      tags: ['Java', 'C++', 'DSA', 'Algorithms', 'CSES'],
      metrics: [
        { label: 'Stars', value: '3 stars' },
        { label: 'Language', value: 'Java / C++' },
        { label: 'Last Push', value: 'May 8, 2025' },
        { label: 'Folders', value: "DSA/, Pattern's/" }
      ],
      repoUrl: 'https://github.com/manojpise/Data-Structures-Algorithms',
      contributions: [
        'Organized core algorithm and data-structure implementations inside DSA/.',
        'Documented logic-building pattern exercises in Pattern\'s/.',
        'Practiced competitive programming problems from the CSES problem set.'
      ]
    },
    {
      id: 'student-fees',
      code: '06',
      title: 'Student-Fees-Details-Application',
      shortTitle: 'Student Fees',
      category: 'python',
      categoryLabel: 'Python & Core',
      status: 'GITHUB · PYTHON',
      attribution: 'Personal Repo · github.com/manojpise',
      period: 'Updated May 8, 2025',
      dateSort: 20250508,
      year: 2025,
      platform: 'Python Application',
      summary: 'Python application repository for organizing and tracking student fee details.',
      usePhotoCover: false,
      iconStyle: { bg: 'linear-gradient(145deg, #0f172a 0%, #0e7490 56%, #042f2e 100%)', fg: '#a5f3fc', glyph: 'file' },
      tags: ['Python', 'Student Records', 'GitHub'],
      metrics: [
        { label: 'Language', value: 'Python' },
        { label: 'Last Push', value: 'May 8, 2025' },
        { label: 'Folder', value: 'student_fees/' },
        { label: 'Visibility', value: 'Public GitHub' }
      ],
      repoUrl: 'https://github.com/manojpise/Student-Fees-Details-Application',
      contributions: [
        'Structured the student_fees/ application package inside a public GitHub repository.',
        'Focused on simple student fee detail management in Python.'
      ]
    },
    {
      id: 'portfolioo',
      code: '07',
      title: 'portfolioo',
      shortTitle: 'Portfolio V1',
      category: 'web',
      categoryLabel: 'Web & Frontend',
      status: '★ 2 · LIVE DEMO',
      attribution: 'Personal Repo · github.com/manojpise',
      period: 'Updated Feb 7, 2025',
      dateSort: 20250207,
      year: 2025,
      platform: 'HTML5 · CSS3 · Netlify',
      summary: 'Earlier personal portfolio website built with semantic HTML5 and CSS3, deployed live on Netlify.',
      usePhotoCover: false,
      iconStyle: { bg: 'linear-gradient(145deg, #3b0764 0%, #7c3aed 58%, #1e1b4b 100%)', fg: '#ede9fe', glyph: 'user' },
      tags: ['HTML5', 'CSS3', 'Portfolio', 'Netlify'],
      metrics: [
        { label: 'Stars', value: '2 stars' },
        { label: 'Live Demo', value: 'manojpise.netlify.app' },
        { label: 'Last Push', value: 'Feb 7, 2025' },
        { label: 'Language', value: 'CSS / HTML' }
      ],
      repoUrl: 'https://github.com/manojpise/portfolioo',
      demoUrl: 'https://manojpise.netlify.app/',
      contributions: [
        'Designed and shipped an earlier personal portfolio using HTML5 and CSS3.',
        'Deployed continuously at manojpise.netlify.app.'
      ]
    },
    {
      id: 'chrome-extension',
      code: '08',
      title: 'Chrome_Extension',
      shortTitle: 'Chrome Ext',
      category: 'web',
      categoryLabel: 'Web & Frontend',
      status: 'GITHUB · EXTENSION',
      attribution: 'Personal Repo · github.com/manojpise',
      period: 'Updated Dec 7, 2024',
      dateSort: 20241207,
      year: 2024,
      platform: 'HTML · JavaScript · Chrome',
      summary: 'Custom Chrome extension repository featuring a browser Countdown Timer extension.',
      usePhotoCover: false,
      iconStyle: { bg: 'linear-gradient(145deg, #1e1b4b 0%, #4338ca 56%, #090d16 100%)', fg: '#c7d2fe', glyph: 'grid' },
      tags: ['Chrome Extension', 'HTML', 'JavaScript'],
      metrics: [
        { label: 'Language', value: 'HTML / JS' },
        { label: 'Last Push', value: 'Dec 7, 2024' },
        { label: 'Included', value: 'countdown/' },
        { label: 'Visibility', value: 'Public GitHub' }
      ],
      repoUrl: 'https://github.com/manojpise/Chrome_Extension',
      contributions: [
        'Built a lightweight Countdown Timer browser extension under countdown/.',
        'Documented the repository to hold custom browser productivity extensions.'
      ]
    },
    {
      id: 'yosemite-landing',
      code: '09',
      title: 'Yosemite-Park-Guide-Landing-Page',
      shortTitle: 'Yosemite Page',
      category: 'web',
      categoryLabel: 'Web & Frontend',
      status: '★ 3 · LIVE DEMO',
      attribution: 'Personal Repo · github.com/manojpise',
      period: 'Updated Sep 18, 2024',
      dateSort: 20240918,
      year: 2024,
      platform: 'HTML5 · CSS3 · GitHub Pages',
      summary: 'Front-end Yosemite Park Guide landing page crafted with HTML5 and CSS3, deployed live on GitHub Pages.',
      usePhotoCover: true,
      image: 'assets/images/forest.webp',
      iconStyle: { bg: 'linear-gradient(145deg, #1b3a24 0%, #2d5a34 50%, #0f1f14 100%)', fg: '#d9f99d', glyph: 'camera' },
      tags: ['HTML5', 'CSS3', 'Landing Page', 'GitHub Pages'],
      metrics: [
        { label: 'Stars', value: '3 stars' },
        { label: 'Live Demo', value: 'GitHub Pages' },
        { label: 'Last Push', value: 'Sep 18, 2024' },
        { label: 'Language', value: 'HTML / CSS' }
      ],
      repoUrl: 'https://github.com/manojpise/Yosemite-Park-Guide-Landing-Page',
      demoUrl: 'https://manojpisepatil.github.io/Yosemite-Park-Guide-Landing-Page/',
      contributions: [
        'Built a front-end landing page with internal CSS3 styling and semantic HTML5.',
        'Published live via GitHub Pages.'
      ]
    }
  ],

  /* Work history summarized without exposing proprietary company project names */
  experience: [
    {
      period: 'May 2026 – Present',
      company: 'Bitmapper Integration Technology',
      group: 'Phoenix Group',
      location: 'Pune, India',
      role: 'Software Development Engineer',
      badge: 'CURRENT',
      points: [
        'Developing embedded-display camera UIs, Python integration services, and cross-platform diagnostic/web tools.',
        'Working closely with embedded, camera, and QA teams on GStreamer pipelines, REST/WebSocket communication, and reproducible packaging.'
      ]
    },
    {
      period: 'Aug 2025 – Apr 2026',
      company: 'Griffyn Robotech Pvt. Ltd.',
      group: 'Phoenix Group',
      location: 'Pune, India',
      role: 'Junior Software Developer',
      badge: 'FULL-TIME',
      points: [
        'Built desktop operator interfaces in C++17 and Qt 5/QML integrating live video feeds, TCP/WebSocket telemetry, and USB controller input.',
        'Packaged Linux operator applications as standalone AppImages and built browser-based camera control & testing tools.'
      ]
    },
    {
      period: 'Apr 2025 – Jul 2025',
      company: 'Griffyn Robotech Pvt. Ltd.',
      group: 'Phoenix Group',
      location: 'Pune, India',
      role: 'Software Engineering Intern',
      badge: 'INTERNSHIP',
      points: [
        'Improved real-time video UI responsiveness, resolved recording state-sync issues, and documented Linux build steps before transitioning to a full-time role.'
      ]
    },
    {
      period: 'Dec 2023 – Jan 2024',
      company: 'Edunet Foundation',
      group: 'Foundation',
      location: 'Remote / Pune',
      role: 'Full Stack Python Intern',
      badge: 'INTERNSHIP',
      points: [
        'Strengthened Python web development, database handling, and REST API foundations.'
      ]
    }
  ],

  skills: [
    { group: 'Languages', items: ['Python', 'C++17', 'JavaScript', 'TypeScript', 'Java', 'QML', 'SQL', 'HTML5 / CSS3', 'Bash'] },
    { group: 'Web & Backend', items: ['Django', 'FastAPI', 'Flask', 'React', 'Node / Express', 'REST APIs', 'WebSockets'] },
    { group: 'Desktop & Video', items: ['Qt 5 / 6 & QML', 'PySide6', 'Pygame', 'GStreamer', 'OpenCV', 'RTSP / WebRTC'] },
    { group: 'Data & Tooling', items: ['PostgreSQL', 'SQLite', 'Docker', 'Git / GitHub', 'Linux', 'AppImage', 'Vercel', 'Netlify'] }
  ],

  timeline: [
    { period: '2023 – Early 2025', title: 'Foundations, Research & Public Projects', items: 'Edunet Python internship · First-author IJDSAI paper (Nov 2024) · Published Yosemite landing page, Chrome Countdown extension, and portfolioo on GitHub' },
    { period: 'Mid 2025', title: 'Desktop & Embedded-UI Internship', items: 'Interned at Griffyn Robotech (Phoenix Group), working on real-time video UI stability and Linux build workflows · Pushed DSA & Student Fees repos' },
    { period: 'Late 2025 – Apr 2026', title: 'Junior Software Developer & Django Apps', items: 'Built C++17 / Qt operator consoles and browser control tools at Griffyn Robotech · Published internn & aboutOS on GitHub' },
    { period: 'May 2026 – Present', title: 'Software Development Engineer', items: 'SDE at Bitmapper Integration Technology (Phoenix Group) · Published DripForm (live on Vercel) & Ascii-Pixel-boomerang on GitHub' }
  ]
};
