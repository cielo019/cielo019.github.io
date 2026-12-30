(() => {
  'use strict';

  /* =========================================================
     Easy-to-update external profile & repository URLs
     Paste your exact GitHub and LinkedIn URLs below!
     ========================================================= */
  const PROFILE_LINKS = {
    github: 'https://github.com/cielo019', // e.g. 'https://github.com/your-username'
    linkedin: 'https://www.linkedin.com/in/hirushi-adikari', // e.g. 'https://www.linkedin.com/in/your-handle'
    linkedinCertifications: 'https://www.linkedin.com/in/hirushi-adikari/details/certifications/',
    email: 'hsadikari2021@gmail.com',
  };

  /* =========================================================
     Licenses & Certifications Data (synced from LinkedIn)
     ========================================================= */
  const CERT_CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'security', label: 'Security & Network' },
    { id: 'aiml', label: 'AI / ML & Data' },
    { id: 'programming', label: 'Programming' },
    { id: 'foundations', label: 'Math & Web' },
  ];

  const CERTIFICATIONS_DATA = [
    {
      id: 'google-play-it-safe',
      title: 'Play It Safe: Manage Security Risks',
      issuer: 'Google',
      issuerMark: 'GOOG',
      tone: 'telemetry',
      platform: 'Coursera',
      date: 'Dec 2026',
      sortKey: '2026-12',
      year: 2026,
      categories: ['security'],
      skills: ['Cybersecurity'],
      credentialUrl: 'https://coursera.org/share/44caece43fb8ada263b2530b8ad275ee',
      refId: '',
    },
    {
      id: 'google-foundation-cybersecurity',
      title: 'Foundation of Cybersecurity',
      issuer: 'Google',
      issuerMark: 'GOOG',
      tone: 'telemetry',
      platform: 'Coursera',
      date: 'Oct 2026',
      sortKey: '2026-10',
      year: 2026,
      categories: ['security'],
      skills: ['Cybersecurity', 'Computer Networking', 'Python (Programming Language)', 'SQL', 'Linux'],
      credentialUrl: 'https://coursera.org/share/615c6b84b62f09b5b484db11536faa52',
      refId: '',
    },
    {
      id: 'simplilearn-intro-networking',
      title: 'Introduction to the Computer Networking',
      issuer: 'Simplilearn',
      issuerMark: 'SL',
      tone: 'telemetry',
      platform: 'Simplilearn',
      date: 'Nov 2024',
      sortKey: '2024-11-2',
      year: 2024,
      categories: ['security'],
      skills: ['Computer Networking'],
      credentialUrl: 'https://simpli-web.app.link/e/0kppKj4XxOb',
      refId: '',
    },
    {
      id: 'simplilearn-c-programming',
      title: 'Kick start your programming career with C',
      issuer: 'Simplilearn',
      issuerMark: 'SL',
      tone: 'gold',
      platform: 'Simplilearn',
      date: 'Nov 2024',
      sortKey: '2024-11-1',
      year: 2024,
      categories: ['programming'],
      skills: ['Programming'],
      credentialUrl: 'https://simpli-web.app.link/e/nNtqnuTXuOb',
      refId: '',
    },
    {
      id: 'learnkarts-ethical-hacking',
      title: 'Ethical Hacking Fundamentals',
      issuer: 'LearnKartS',
      issuerMark: 'LK',
      tone: 'telemetry',
      platform: 'Coursera',
      date: 'Sep 2024',
      sortKey: '2024-09',
      year: 2024,
      categories: ['security'],
      skills: ['Ethical Hacking', 'Cybersecurity'],
      credentialUrl: 'https://coursera.org/share/87e94a0fba284f02c05d345211c0272d',
      refId: '',
    },
    {
      id: 'hackerrank-ps-intermediate',
      title: 'Problem Solving (Intermediate)',
      issuer: 'HackerRank',
      issuerMark: 'HR',
      tone: 'gold',
      platform: 'HackerRank',
      date: 'May 2024',
      sortKey: '2024-05',
      year: 2024,
      categories: ['programming'],
      skills: ['Problem Solving', 'Programming'],
      credentialUrl: 'https://www.hackerrank.com/certificates/iframe/62d0b5217bbd',
      refId: '62d0b5217bbd',
    },
    {
      id: 'sololearn-intro-python',
      title: 'Introduction to Python',
      issuer: 'Sololearn',
      issuerMark: 'SOL',
      tone: 'gold',
      platform: 'Sololearn',
      date: 'Mar 2024',
      sortKey: '2024-03',
      year: 2024,
      categories: ['programming'],
      skills: ['Programming'],
      credentialUrl: 'https://www.sololearn.com/certificates/CC-QM7MYRRA',
      refId: 'CC-QM7MYRRA',
    },
    {
      id: 'jhu-linear-algebra',
      title: 'Linear Algebra: Linear Systems and Matrix Equations',
      issuer: 'The Johns Hopkins University',
      issuerMark: 'JHU',
      tone: 'gold',
      platform: 'Coursera',
      date: 'Jan 2024',
      sortKey: '2024-01-2',
      year: 2024,
      categories: ['foundations'],
      skills: ['Mathematics'],
      credentialUrl: 'https://coursera.org/share/99ff3e0d6a1963bd055b30e6da77f5a8',
      refId: '',
    },
    {
      id: 'coursera-wordpress',
      title: 'Create a Website Using WordPress: Free Hosting & Sub-domain',
      issuer: 'Coursera',
      issuerMark: 'CS',
      tone: 'gold',
      platform: 'Coursera',
      date: 'Jan 2024',
      sortKey: '2024-01-1',
      year: 2024,
      categories: ['foundations'],
      skills: ['WordPress', 'Web Development'],
      credentialUrl: 'https://coursera.org/share/ddb6a719f9b14ce4d3df4a36a984f735',
      refId: '',
    },
    {
      id: 'coursera-azure-ml',
      title: 'Machine Learning Pipelines with Azure ML Studio',
      issuer: 'Coursera',
      issuerMark: 'AZ',
      tone: 'telemetry',
      platform: 'Coursera',
      date: 'Dec 2023',
      sortKey: '2023-12-3',
      year: 2023,
      categories: ['aiml'],
      skills: ['Data Analysis', 'Binary Classification', 'Machine Learning', 'Data Science'],
      credentialUrl: 'https://coursera.org/share/b541d0cff3f3f25c772cc8bee347e795',
      refId: '',
    },
    {
      id: 'ibm-python-ds-ai',
      title: 'Python for Data Science, AI & Development',
      issuer: 'IBM',
      issuerMark: 'IBM',
      tone: 'telemetry',
      platform: 'Coursera',
      date: 'Dec 2023',
      sortKey: '2023-12-2',
      year: 2023,
      categories: ['aiml', 'programming'],
      skills: ['Data Analysis', 'Programming', 'Artificial Intelligence (AI)'],
      credentialUrl: 'https://coursera.org/share/240ae62134af26e3061f882514f5efd5',
      refId: '',
    },
    {
      id: 'hackerrank-ps-basic',
      title: 'Problem Solving (Basic)',
      issuer: 'HackerRank',
      issuerMark: 'HR',
      tone: 'gold',
      platform: 'HackerRank',
      date: 'Dec 2023',
      sortKey: '2023-12-1',
      year: 2023,
      categories: ['programming'],
      skills: ['Programming', 'Problem Solving'],
      credentialUrl: 'https://www.hackerrank.com/certificates/1aa2a231fc06',
      refId: '1aa2a231fc06',
    },
    {
      id: 'mathworks-matlab-onramp',
      title: 'MATLAB Onramp',
      issuer: 'MathWorks',
      issuerMark: 'MW',
      tone: 'gold',
      platform: 'MathWorks',
      date: 'Jun 2023',
      sortKey: '2023-06-2',
      year: 2023,
      categories: ['foundations'],
      skills: ['Mathematics'],
      credentialUrl: 'https://matlabacademy.mathworks.com/progress/share/certificate.html?id=bb3d1f70-0a62-4869-b949-6a0ec1806a8b',
      refId: 'bb3d1f70-0a62-4869-b949-6a0ec1806a8b',
    },
    {
      id: 'parsons-artificial-creativity',
      title: 'Artificial Creativity',
      issuer: 'Parsons School of Design - The New School',
      issuerMark: 'PD',
      tone: 'gold',
      platform: 'Coursera',
      date: 'Jun 2023',
      sortKey: '2023-06-1',
      year: 2023,
      categories: ['aiml'],
      skills: ['Machine Learning', 'Computational Creativity', 'Design Thinking', 'Artificial Intelligence (AI)'],
      credentialUrl: 'https://coursera.org/share/a8ec95785fc8d8bc98b4bef382db77db',
      refId: '',
    },
  ];

  /* Wire every LinkedIn & GitHub link across Hero, Contact & Footer */
  function wireProfileLinks() {
    document.querySelectorAll('[data-profile-link]').forEach((el) => {
      const key = el.dataset.profileLink;
      const url = PROFILE_LINKS[key];
      const displayName = key === 'github' ? 'GitHub' : 'LinkedIn';

      if (url) {
        el.href = url;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
        if (el.dataset.label === 'true') {
          el.textContent = url.replace(/^https?:\/\/(www\.)?/, '');
        }
      } else {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          showToast(`Add your ${displayName} URL in script.js (PROFILE_LINKS.${key})`);
        });
      }
    });
  }

  /* =========================================================
     Structured Project Case-Study Data (from CV)
     ========================================================= */
  const PROJECT_DATA = {
    'cyber-defense': {
      badges: ['Ongoing Research', 'Campus Pilot'],
      title: 'Progressive Cyber Defense under Partial Observability and Capability Constraints',
      overview:
        'Investigating how Sri Lankan higher education institutions can systematically strengthen cybersecurity despite incomplete network visibility, limited security expertise, legacy infrastructure, and constrained budgets.',
      sections: [
        {
          heading: 'Research Focus',
          items: [
            'Developing a structured prioritization framework to decide <strong>which assets to discover</strong>, <strong>which vulnerabilities to remediate first</strong>, what to monitor continuously, and which security capabilities to invest in next.',
            'Weights asset criticality, quality and recency of available evidence, and staff time/resource effort for every defensive action.',
          ],
        },
        {
          heading: 'Work Completed to Date',
          items: [
            'Conducted <strong>authorized host discovery and scoped service assessment</strong> for a pilot segment at <strong>Uva Wellassa University</strong>.',
            'Built a structured asset inventory using <strong>ARP, Nmap, and reverse DNS</strong>, documenting observations requiring follow-up verification.',
            'Configured <strong>Greenbone/OpenVAS</strong> for vulnerability assessment and tested <strong>Nagios Core</strong> alerts covering HTTP availability, disk usage, and system load in a lab environment.',
          ],
        },
        {
          heading: 'Expected Outputs & Planned Validation',
          items: [
            'Cybersecurity maturity assessment, visibility & monitoring gap report, and prioritized remediation/monitoring roadmap.',
            'Planned evaluation in cyber-range scenarios and a scoped university pilot exploring how institutional and <strong>federated SOC services</strong> can be supported through research & education networks such as <strong>LEARN</strong>.',
          ],
        },
      ],
      tools: ['ARP', 'Nmap', 'Reverse DNS', 'Greenbone / OpenVAS', 'Nagios Core', 'SOC Governance'],
      repo: '',
    },

    'port-independent-ids': {
      badges: ['Ongoing Research', 'Individual · AI/ML'],
      title: 'Port-Independent Intrusion Detection Through Feature Dependency Analysis',
      overview:
        'Machine learning research examining whether network intrusion detection models rely excessively on source and destination port numbers — and testing whether behavioral flow features preserve strong detection when port features are removed.',
      sections: [
        {
          heading: 'Problem Statement',
          items: [
            'Many IDS benchmarks let models memorize well-known port numbers as shortcuts, hurting robustness against port randomization, tunneling, and unseen services.',
            'Evaluates full vs. <strong>port-independent feature sets</strong> to quantify true feature dependency and generalization.',
          ],
        },
        {
          heading: 'Experimental Contributions',
          items: [
            'Experimented across two industry-standard network traffic datasets: <strong>IoT-23</strong> and <strong>CICIDS2017</strong>.',
            'Compared both <strong>supervised</strong> (XGBoost, LightGBM, Random Forest, KNN, SVM, MLP) and <strong>unsupervised</strong> (Isolation Forest, LOF, One-Class SVM) IDS architectures.',
            'Evaluated detection performance, feature dependency, <strong>robustness, false positive rates, and prediction latency</strong> — demonstrating strong detection solely from flow-based behavioral features.',
          ],
        },
      ],
      tools: [
        'Python',
        'Pandas',
        'Scikit-learn',
        'XGBoost',
        'LightGBM',
        'Random Forest',
        'KNN',
        'SVM',
        'MLP',
        'Isolation Forest',
        'LOF',
        'One-Class SVM',
      ],
      repo: 'https://github.com/cielo019/Anomaly-detection-project',
    },

    'mri-gan': {
      badges: ['Ongoing Research', 'Aug 2025 – Present · Team'],
      title: 'Motion Artifact Reduction in Abdominal MRIs using Generative Adversarial Networks with Multi-Loss Optimization',
      overview:
        'Developed a GAN-based deep learning framework for abdominal MRI motion artifact reduction using TensorFlow/Keras, integrating perceptual, L1, adversarial (GAN), and SSIM losses alongside DICOM image processing and evaluation workflows.',
      sections: [
        {
          heading: 'Research Contributions',
          items: [
            'Collected abdominal MRI datasets from <strong>Zenodo</strong> and generated realistic synthetic motion artifacts in <strong>k-space</strong> using research-based mathematical models.',
            'Trained GAN-based models <strong>from scratch without pretrained weights</strong> comparing two multi-loss configurations: <strong>GAN + L1 + Perceptual</strong> and <strong>GAN + L1 + SSIM</strong>.',
            'Developed end-to-end <strong>DICOM processing, MRI reconstruction, and artifact reduction pipelines</strong>, evaluating model quality on both synthetic and real motion-corrupted MRI scans.',
          ],
        },
      ],
      tools: ['Python', 'TensorFlow', 'Keras', 'GANs', 'OpenCV', 'NumPy', 'DICOM', 'Scikit-learn', 'Matplotlib'],
      repo: 'https://github.com/JASUthpala/Motion-Artifact-Reduction-in-Abdominal-MRIs',
    },

    netpulse: {
      badges: ['Dec 2025 – Jan 2026', 'Individual'],
      title: 'NetPulse — Network Traffic Analysis, Visualization & Real-Time Monitoring',
      overview:
        'A Python-based packet-level traffic analysis and monitoring system uniting offline PCAP forensics, live network observation, structured CSV pipelines, interactive visualization, and rule-based intrusion alerting.',
      sections: [
        {
          heading: 'Pipeline & Engineering Contributions',
          items: [
            'Built an end-to-end <strong>PCAP analysis and real-time capture pipeline</strong> extracting protocols, source/destination IPs, timestamps, and packet sizes.',
            'Normalized and persisted analyzed packet telemetry in structured <strong>CSV datasets</strong> for inspection and downstream analytics.',
            'Visualized protocol distributions and bandwidth utilization inside an <strong>interactive monitoring dashboard</strong>.',
            'Implemented <strong>rule-based suspicious traffic detection</strong> functioning as a lightweight mini IDS.',
          ],
        },
      ],
      tools: [
        'Python',
        'PCAP Analysis',
        'CSV Processing',
        'Protocol Analysis',
        'Bandwidth Visualization',
        'Real-Time Dashboard',
        'Rule-Based IDS',
      ],
      repo: 'https://github.com/cielo019/Network-Traffic-Analysis-and-Visualization',
    },

    roadeye: {
      badges: ['2nd Place · IEEE INSL 2026', 'Nov 2025 – Jul 2026'],
      title: 'RoadEye — Smart Helmet Safety Ecosystem',
      overview:
        'Award-winning 3rd-year motorcycle safety system (2nd Place at IEEE Innovation Nation Sri Lanka 2026) integrating a smart helmet, bike module, and mobile application to strengthen rider awareness through local WiFi discovery, real-time alerts, navigation, and emergency communication.',
      sections: [
        {
          heading: 'Recognition',
          items: [
            'Awarded <strong>2nd Place at IEEE Innovation Nation Sri Lanka 2026</strong> as a 3rd-year engineering project.',
          ],
        },
        {
          heading: 'Engineering Contributions',
          items: [
            'Developed the <strong>complete mobile application frontend and UI</strong> using React Native.',
            'Implemented <strong>helmet-to-app local networking</strong> by detecting helmet WiFi broadcasts, extracting the dynamic helmet IP address, and establishing device-to-app connectivity.',
            'Integrated <strong>real-time navigation, weather alerts, voice commands, map sharing, and Spotify/music player controls</strong>.',
            'Engineered <strong>emergency contact alert logic</strong> and integrated Spring Boot backend APIs for real-time telemetry display.',
          ],
        },
      ],
      tools: [
        'React Native',
        'Spring Boot',
        'WiFi Broadcast Discovery',
        'Real-Time Navigation',
        'Weather API',
        'Voice Commands',
        'Spotify Integration',
      ],
      repo: 'https://github.com/cepdnaclk/e21-3yp-RoadEye',
      links: [
        {
          label: 'RoadEye Smart Helmet',
          url: 'https://n-s-wickramanayaka.github.io/RoadEye-Website/',
        },
      ],
    },

    'eco-guard': {
      badges: ['Top 8 Finalist', 'SLT Technovation 2025'],
      title: 'Tower Project — Human-Elephant Conflict Mitigation',
      overview:
        'An innovative off-grid wildlife protection system developed by Team EurekaWave (Kanchana Bandara, Eashan Sithum, Sandali Uthpala, Shanan Adams & Hirushi Adikari) for the University of Peradeniya, selected as a Top 8 Finalist out of 70+ teams at the SLT Technovation Challenge 2025.',
      sections: [
        {
          heading: 'Multi-Layer Detection & Deterrence Architecture',
          items: [
            '<strong>Acoustic Detection:</strong> High-sensitivity directional microphones capture low-frequency elephant rumbles and trumpeting with real-time sound processing as an early warning layer.',
            '<strong>Visual AI Detection:</strong> Infrared night-vision CCTV with motion detection analyzed by a custom-trained <strong>YOLO AI model</strong> optimized for offline edge computing in jungle environments.',
            '<strong>Non-Harmful Deterrence:</strong> Triggers proven bee-sound emitters and floodlights upon detection to safely redirect elephants without harm.',
            '<strong>Sustainable Connectivity:</strong> Fully <strong>solar-powered</strong> for off-grid deployment with WiFi-enabled real-time alerts to villagers and wildlife authorities, built with eco-friendly materials.',
          ],
        },
      ],
      tools: ['YOLO (Edge AI)', 'IR Night Vision', 'Acoustic Detection', 'Edge Computing', 'Solar Power', 'WiFi Alerts'],
      repo: 'https://github.com/cielo019/EurekaWave',
    },

    solarsense: {
      badges: ['AI / ML & IoT', 'Clean Energy'],
      title: 'SolarSense — AI-Powered Solar Assessment System',
      overview:
        'A low-cost, portable, AI-powered solar assessment system designed to support smarter solar investments by enabling investors, installers, and communities to make accurate, data-driven renewable energy decisions.',
      sections: [
        {
          heading: 'Core Capabilities',
          items: [
            'Integrates real-time environmental sensors — <strong>irradiance, temperature, humidity, and GPS</strong> — into a compact portable assessment unit.',
            'Combines live field telemetry with <strong>AI/ML models</strong> to predict expected <strong>energy output, return on investment (ROI), and site feasibility</strong>.',
          ],
        },
      ],
      tools: ['AI / ML Forecasting', 'Irradiance Sensors', 'Temperature & Humidity', 'GPS Telemetry', 'ROI Analytics'],
      repo: '',
    },

    'engx-event': {
      badges: ['Full-Stack', 'Serverless Cloud'],
      title: 'EngX Exhibition — Dynamic Schedule Board (Single Event Display)',
      overview:
        'A user-friendly dynamic schedule module built for the EngX Exhibition to present live event details, photos, shareable links, and interactive real-time "Interested" counts with zero login friction.',
      sections: [
        {
          heading: 'Key Features',
          items: [
            'Displays event details such as time, description, and photos dynamically with shareable direct links.',
            'Real-time <strong>“Interested” toggle</strong> updating counts instantaneously across a smooth, responsive UI.',
          ],
        },
        {
          heading: 'My Contributions',
          items: [
            'Implemented the complete <strong>API layer</strong> connecting the React + Vite frontend with the Supabase PostgreSQL database.',
            'Created all serverless Express API endpoints for event details, status, and interest management.',
            'Built the login-free <strong>cookie ID toggle logic</strong>: checks the database for the generated user cookie ID, inserting & incrementing if new, or removing & decrementing if already interested.',
          ],
        },
      ],
      tools: ['React + Vite', 'Node.js', 'Express API', 'Vercel Serverless', 'Supabase PostgreSQL', 'Cookie State'],
      repo: 'https://github.com/its-thakshila/Task03_SingleEventDetails',
    },

    'line-follower': {
      badges: ['1st Place Winner', '50+ Teams'],
      title: 'DEEEP Speed Line Following Robot',
      overview:
        'Champion Arduino-based speed line following robot engineered by Team Botmasters, securing 1st place out of 50+ competing teams at the DEEEP Speed Line Following Robot Competition.',
      sections: [
        {
          heading: 'Engineering & Competition Highlights',
          items: [
            'Utilized <strong>Arduino</strong> with calibrated <strong>IR sensor arrays</strong> for accurate real-time track detection and high-speed cornering reliability.',
            'Iterated continuously through hardware design, sensor tuning, and live track testing to achieve the fastest, most consistent run among 50+ teams.',
          ],
        },
      ],
      tools: ['Arduino', 'IR Sensors', 'Speed Control', 'Hardware Calibration', 'Robotics'],
      repo: 'https://github.com/cielo019/Line-Following-Robot',
    },

    'rpsls-arduino': {
      badges: ['Year 1 · Sem 2', 'Group A4'],
      title: 'Rock Paper Scissors Lizard Spock — Arduino & Kivy',
      overview:
        'First-year second-semester computing group project (Group A4: Shanan Adams, Priyantha Sandaruwan, Thimal Adeesha, Hasmy Marsook & Hirushi Adikari) combining Arduino hardware, Python (PyFirmata), and a Kivy UI for the expanded 5-gesture game.',
      sections: [
        {
          heading: 'Hardware & Binary Encoding Setup',
          items: [
            '<strong>Inputs & Outputs:</strong> 6 pushbuttons (5 gestures + on/off) on analog pins, 10 LEDs on digital pins (3 user score, 3 computer score, 3 computer choice, 1 round indicator), plus a buzzer with custom melodies.',
            '<strong>Binary Gesture Display:</strong> 3 LEDs encode the computer choice — Rock (<code>001</code>), Paper (<code>010</code>), Scissors (<code>100</code>), Lizard (<code>011</code>), Spock (<code>101</code>).',
            '<strong>Binary Score Display:</strong> Both user and computer scores are shown in binary using 3 LEDs (4, 2, 1) across up to <strong>7 rounds</strong>.',
          ],
        },
        {
          heading: 'Rules, Timing & Software Stack',
          items: [
            '<strong>First Input Only &amp; 3-Second Window:</strong> Accepts only the first button press while the indicator LED is lit within a 3-second window.',
            'Programmed Arduino directly in Python using <strong>PyFirmata</strong>, simulated with <strong>Tinkercad</strong>, verified on real breadboard hardware, and built a companion desktop UI with <strong>Kivy</strong>.',
          ],
        },
      ],
      tools: ['Arduino', 'Python', 'PyFirmata', 'Kivy UI', 'Tinkercad', 'Binary LED Encoding', 'Buzzer Melodies'],
      repo: 'https://github.com/cielo019/Paper-Scissor-Rock-Game',
    },
  };

  /* =========================================================
     Helpers
     ========================================================= */
  const clamp = (value, min, max) => (value < min ? min : value > max ? max : value);
  const lerpRange = (value, start, end) => clamp((value - start) / (end - start), 0, 1);

  /* =========================================================
     ACT I — Smooth Scroll-Driven 96-Frame Canvas Hero
     ========================================================= */
  const FRAME_COUNT = 96;
  const FRAME_DIR = './No_need_to_talk_sit_3a144dbc-jpg-frames';
  const SMOOTHING_SPEED = 10;
  const CONCURRENCY = 6;
  const BG_COLOR = '#14100b';

  const heroStage = document.getElementById('hero-stage');
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });

  const phaseIntro = document.getElementById('hero-phase-intro');
  const phaseMid = document.getElementById('hero-phase-mid');
  const phaseEnd = document.getElementById('hero-phase-end');
  const scrollCue = document.getElementById('hero-scroll-cue');
  const progressBar = document.getElementById('hero-progress-bar');

  const frames = new Array(FRAME_COUNT).fill(null);
  let currentFrame = 0;
  let targetFrame = 0;
  let currentProgress = 0;
  let lastDrawnIndex = -1;
  let lastTimestamp = 0;
  let rafId = 0;
  let viewWidth = 0;
  let viewHeight = 0;

  function frameUrl(index) {
    const number = String(index + 1).padStart(3, '0');
    return `${FRAME_DIR}/ezgif-frame-${number}.jpg`;
  }

  function getHeroProgress() {
    if (!heroStage) return 0;
    const rect = heroStage.getBoundingClientRect();
    const scrollable = Math.max(1, heroStage.offsetHeight - window.innerHeight);
    return clamp(-rect.top / scrollable, 0, 1);
  }

  function findNearestLoaded(index) {
    if (frames[index]) return index;
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      const prev = index - offset;
      if (prev >= 0 && frames[prev]) return prev;
      const next = index + offset;
      if (next < FRAME_COUNT && frames[next]) return next;
    }
    return -1;
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const parent = canvas.parentElement;
    const cssW = parent ? parent.clientWidth : window.innerWidth;
    const cssH = parent ? parent.clientHeight : window.innerHeight;
    const w = Math.max(1, Math.round(cssW * dpr));
    const h = Math.max(1, Math.round(cssH * dpr));

    if (w !== canvas.width || h !== canvas.height) {
      canvas.width = w;
      canvas.height = h;
      viewWidth = w;
      viewHeight = h;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.fillStyle = BG_COLOR;
      ctx.fillRect(0, 0, viewWidth, viewHeight);
      lastDrawnIndex = -1;
      drawFrame(Math.round(currentFrame), true);
    }
  }

  function drawFrame(index, force = false) {
    const actualIndex = findNearestLoaded(index);
    if (actualIndex === -1) return;
    if (!force && actualIndex === lastDrawnIndex) return;

    const img = frames[actualIndex];
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;

    const scale = Math.max(viewWidth / iw, viewHeight / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (viewWidth - dw) * 0.5;
    const dy = (viewHeight - dh) * 0.5;

    ctx.drawImage(img, dx, dy, dw, dh);
    lastDrawnIndex = actualIndex;
  }

  function updateHeroOverlays(progress) {
    if (progressBar) {
      progressBar.style.width = `${(progress * 100).toFixed(2)}%`;
    }

    if (scrollCue) {
      scrollCue.style.opacity = String(1 - lerpRange(progress, 0.01, 0.12));
    }

    /* Phase 1: Opening left-aligned title fades smoothly out before she reaches center */
    if (phaseIntro) {
      const fadeOut = lerpRange(progress, 0.07, 0.27);
      const opacity = 1 - fadeOut;
      phaseIntro.style.opacity = opacity.toFixed(3);
      phaseIntro.style.transform = `translate3d(0, ${(-fadeOut * 28).toFixed(1)}px, 0)`;
      phaseIntro.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';
    }

    /* Phase 2: Floating telemetry edge chips frame her movement */
    if (phaseMid) {
      const enter = lerpRange(progress, 0.26, 0.4);
      const exit = lerpRange(progress, 0.62, 0.74);
      const opacity = enter * (1 - exit);
      phaseMid.style.opacity = opacity.toFixed(3);
      phaseMid.style.transform = `translate3d(0, ${((1 - enter) * 18 - exit * 18).toFixed(1)}px, 0)`;
    }

    /* Phase 3: Settled portrait HUD cards appear cleanly at left/right edges */
    if (phaseEnd) {
      const enter = lerpRange(progress, 0.72, 0.88);
      phaseEnd.style.opacity = enter.toFixed(3);
      phaseEnd.style.transform = `translate3d(0, ${((1 - enter) * 20).toFixed(1)}px, 0)`;
      phaseEnd.style.pointerEvents = enter > 0.4 ? 'auto' : 'none';
    }
  }

  function tick(now) {
    if (!lastTimestamp) lastTimestamp = now;
    const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
    lastTimestamp = now;

    const diff = targetFrame - currentFrame;
    if (Math.abs(diff) < 0.002) {
      currentFrame = targetFrame;
      currentProgress = targetFrame / (FRAME_COUNT - 1);
      drawFrame(Math.round(currentFrame));
      updateHeroOverlays(currentProgress);
      rafId = 0;
      lastTimestamp = 0;
      return;
    }

    const factor = 1 - Math.exp(-SMOOTHING_SPEED * dt);
    currentFrame += diff * factor;
    currentProgress = currentFrame / (FRAME_COUNT - 1);
    drawFrame(Math.round(currentFrame));
    updateHeroOverlays(currentProgress);
    rafId = requestAnimationFrame(tick);
  }

  function scheduleTick() {
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  /* Header state + reading progress rail + hero scroll update */
  const header = document.getElementById('site-header');
  const pageProgressFill = document.getElementById('page-progress-fill');
  function onScroll() {
    const sy = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', sy > 40);
    }
    if (pageProgressFill) {
      const maxDoc = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = clamp(sy / maxDoc, 0, 1) * 100;
      pageProgressFill.style.width = `${pct.toFixed(2)}%`;
    }
    const progress = getHeroProgress();
    targetFrame = progress * (FRAME_COUNT - 1);
    scheduleTick();
  }

  async function loadFrame(index) {
    const url = frameUrl(index);
    try {
      if (typeof createImageBitmap === 'function') {
        const response = await fetch(url);
        if (!response.ok) return;
        const blob = await response.blob();
        frames[index] = await createImageBitmap(blob);
      } else {
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
        await img.decode();
        frames[index] = img;
      }
    } catch {
      try {
        const img = new Image();
        img.src = url;
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });
        frames[index] = img;
      } catch {
        return;
      }
    }

    const desired = Math.round(currentFrame);
    if (
      index === desired ||
      lastDrawnIndex === -1 ||
      Math.abs(index - desired) < Math.abs(lastDrawnIndex - desired)
    ) {
      drawFrame(desired, true);
    }
  }

  function buildLoadOrder() {
    const order = [];
    const added = new Uint8Array(FRAME_COUNT);
    const add = (i) => {
      if (i >= 0 && i < FRAME_COUNT && !added[i]) {
        added[i] = 1;
        order.push(i);
      }
    };

    add(0);
    add(FRAME_COUNT - 1);
    for (const step of [16, 8, 4, 2, 1]) {
      for (let i = 0; i < FRAME_COUNT; i += step) {
        add(i);
      }
    }
    return order;
  }

  async function preloadFrames() {
    const initialProgress = getHeroProgress();
    const initialFrame = Math.round(initialProgress * (FRAME_COUNT - 1));
    currentFrame = initialFrame;
    targetFrame = initialFrame;
    currentProgress = initialProgress;
    updateHeroOverlays(initialProgress);

    await loadFrame(initialFrame);

    const queue = buildLoadOrder().filter((i) => i !== initialFrame);
    let cursor = 0;

    async function worker() {
      while (cursor < queue.length) {
        const index = queue[cursor++];
        await loadFrame(index);
      }
    }

    const workers = [];
    for (let i = 0; i < CONCURRENCY; i++) {
      workers.push(worker());
    }
    await Promise.all(workers);
  }

  resizeCanvas();
  onScroll();
  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  preloadFrames();

  /* =========================================================
     Mobile Navigation Drawer
     ========================================================= */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('modal-open', open);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* =========================================================
     Active Nav Link Highlighting & Staggered Reveal Animations
     ========================================================= */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.reveal');

  /* Assign smooth cascading delays to sibling cards inside grids */
  document
    .querySelectorAll('.kpi-grid, .roles-grid, .projects-grid, .capabilities-grid, .experience-grid, .refs-grid')
    .forEach((group) => {
      group.querySelectorAll(':scope > .reveal').forEach((child, idx) => {
        child.style.setProperty('--reveal-delay', `${Math.min(idx * 90, 450)}ms`);
      });
    });

  function animateCounter(el) {
    if (prefersReducedMotion || el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = parseFloat(el.dataset.countTo);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const unitSpan = el.querySelector('span');
    const unitHtml = unitSpan ? unitSpan.outerHTML : suffix ? `<span>${suffix}</span>` : '';
    const duration = 1250;
    const start = performance.now();

    function step(now) {
      const t = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      el.innerHTML = `${prefix}${current.toFixed(decimals)}${unitHtml}`;
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        el.innerHTML = `${prefix}${target.toFixed(decimals)}${unitHtml}`;
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            const counter = entry.target.querySelector('[data-count-to]');
            if (counter) animateCounter(counter);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { threshold: 0.3, rootMargin: '-20% 0px -55% 0px' }
    );
    sections.forEach((sec) => {
      if (sec.id !== 'hero-stage') navObserver.observe(sec);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* =========================================================
     Cursor-Tracking Spotlight Glow on Interactive Cards
     ========================================================= */
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document
      .querySelectorAll('.role-card, .project-card, .capability-item, .exp-card, .award-card')
      .forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty('--mx', `${x.toFixed(1)}px`);
          card.style.setProperty('--my', `${y.toFixed(1)}px`);
        });
      });
  }

  /* =========================================================
     Sequential Highlight on 5-Stage Engineering Process Bar
     ========================================================= */
  const processSteps = Array.from(document.querySelectorAll('.process-step'));
  if (processSteps.length && !prefersReducedMotion) {
    let activeStepIdx = 0;
    processSteps[0].classList.add('step-active');
    setInterval(() => {
      if (document.hidden) return;
      processSteps[activeStepIdx].classList.remove('step-active');
      activeStepIdx = (activeStepIdx + 1) % processSteps.length;
      processSteps[activeStepIdx].classList.add('step-active');
    }, 2100);
  }

  /* =========================================================
     Ambient Floating Network Constellation Background Canvas
     ========================================================= */
  const constellationCanvas = document.getElementById('constellation-canvas');
  if (constellationCanvas && !prefersReducedMotion) {
    const cCtx = constellationCanvas.getContext('2d');
    const NODE_COUNT = window.innerWidth < 768 ? 22 : 42;
    const LINK_DIST = window.innerWidth < 768 ? 115 : 155;
    let cw = 0;
    let ch = 0;
    let nodes = [];

    function initConstellation() {
      cw = window.innerWidth;
      ch = window.innerHeight;
      constellationCanvas.width = cw;
      constellationCanvas.height = ch;
      nodes = Array.from({ length: NODE_COUNT }, (_, idx) => ({
        x: Math.random() * cw,
        y: Math.random() * ch,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.8,
        cool: idx % 4 === 0,
      }));
    }

    function drawConstellation() {
      const pastHero = !heroStage || heroStage.getBoundingClientRect().bottom <= window.innerHeight * 0.35;
      if (!document.hidden && pastHero) {
        constellationCanvas.style.opacity = '0.55';
        cCtx.clearRect(0, 0, cw, ch);

        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -10) a.x = cw + 10;
          if (a.x > cw + 10) a.x = -10;
          if (a.y < -10) a.y = ch + 10;
          if (a.y > ch + 10) a.y = -10;

          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy);
            if (dist < LINK_DIST) {
              const alpha = (1 - dist / LINK_DIST) * 0.14;
              cCtx.strokeStyle =
                a.cool || b.cool
                  ? `rgba(122, 184, 201, ${alpha.toFixed(3)})`
                  : `rgba(212, 173, 123, ${alpha.toFixed(3)})`;
              cCtx.lineWidth = 0.7;
              cCtx.beginPath();
              cCtx.moveTo(a.x, a.y);
              cCtx.lineTo(b.x, b.y);
              cCtx.stroke();
            }
          }

          cCtx.fillStyle = a.cool ? 'rgba(122, 184, 201, 0.42)' : 'rgba(232, 205, 166, 0.36)';
          cCtx.beginPath();
          cCtx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          cCtx.fill();
        }
      } else if (!pastHero) {
        constellationCanvas.style.opacity = '0';
        cCtx.clearRect(0, 0, cw, ch);
      }
      requestAnimationFrame(drawConstellation);
    }

    initConstellation();
    window.addEventListener('resize', initConstellation, { passive: true });
    requestAnimationFrame(drawConstellation);
  }

  /* =========================================================
     Project Filtering
     ========================================================= */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));

      projectCards.forEach((card) => {
        const tags = (card.dataset.tags || '').split(' ');
        const match = filter === 'all' || tags.includes(filter);
        card.classList.toggle('hidden', !match);
        if (match) {
          card.classList.add('visible');
        }
      });
    });
  });

  /* =========================================================
     Project Case-Study Modal
     ========================================================= */
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalMeta = document.getElementById('modal-meta');
  const modalTitle = document.getElementById('modal-title');
  const modalOverview = document.getElementById('modal-overview');
  const modalSections = document.getElementById('modal-sections');
  const modalActions = document.getElementById('modal-actions');

  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const data = PROJECT_DATA[projectId];
    if (!data || !modal) return;

    lastFocusedEl = document.activeElement;

    modalMeta.innerHTML = data.badges
      .map(
        (badge, i) =>
          `<span class="status-badge${i === 0 ? ' telemetry' : ''}">${badge}</span>`
      )
      .join('');

    modalTitle.textContent = data.title;
    modalOverview.textContent = data.overview;

    const sectionsHtml = data.sections
      .map(
        (sec) => `
          <div class="modal-section">
            <h4>${sec.heading}</h4>
            <ul class="modal-list">
              ${sec.items.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        `
      )
      .join('');

    const toolsHtml = `
      <div class="modal-section">
        <h4>Technologies &amp; Methods</h4>
        <div class="tech-chips" style="margin-bottom: 0;">
          ${data.tools.map((t) => `<span class="tech-chip">${t}</span>`).join('')}
        </div>
      </div>
    `;

    modalSections.innerHTML = sectionsHtml + toolsHtml;

    const subject = encodeURIComponent(`Project Inquiry: ${data.title}`);
    const projectLinkButtons = [
      data.repo
        ? `<a class="btn btn-primary" href="${data.repo}" target="_blank" rel="noopener noreferrer">View Repository</a>`
        : '',
      ...(data.links || []).map(
        (link) =>
          `<a class="btn btn-primary" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a>`
      ),
    ].join('');
    const discussBtn = `<a class="btn btn-ghost" href="mailto:${PROFILE_LINKS.email}?subject=${subject}">Discuss This Project</a>`;

    modalActions.innerHTML = `
      ${projectLinkButtons}
      ${discussBtn}
      <button class="btn btn-ghost" type="button" id="modal-close-secondary">Close</button>
    `;

    const secondaryClose = document.getElementById('modal-close-secondary');
    if (secondaryClose) {
      secondaryClose.addEventListener('click', closeProjectModal);
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.project-external-link').forEach((link) => {
    link.addEventListener('click', (event) => event.stopPropagation());
  });

  projectCards.forEach((card) => {
    const id = card.dataset.project;
    card.addEventListener('click', () => openProjectModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(id);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      setDrawerOpen(false);
    }
  });

  /* =========================================================
     One-Click Email Copy + Toast Notification
     ========================================================= */
  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || PROFILE_LINKS.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied: ${email}`);
      } catch {
        const temp = document.createElement('input');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        showToast(`Copied: ${email}`);
      }
    });
  }

  /* Initialize profile links after toast helper is ready */
  wireProfileLinks();

  /* =========================================================
     Interactive Licenses & Certifications Controller
     ========================================================= */
  (function initCertifications() {
    const container = document.getElementById('cert-container');
    const categoryBar = document.getElementById('cert-category-filters');
    const skillBar = document.getElementById('cert-skill-filters');
    const searchInput = document.getElementById('cert-search');
    const searchClear = document.getElementById('cert-search-clear');
    const sortToggle = document.getElementById('cert-sort-toggle');
    const sortLabel = document.getElementById('cert-sort-label');
    const viewButtons = document.querySelectorAll('.cert-view-btn');
    const resultsCount = document.getElementById('cert-results-count');
    const resetBtn = document.getElementById('cert-reset-filters');

    const statTotal = document.getElementById('cert-stat-total');
    const statSkills = document.getElementById('cert-stat-skills');
    const statIssuers = document.getElementById('cert-stat-issuers');
    const statSpan = document.getElementById('cert-stat-span');

    const certModal = document.getElementById('cert-modal');
    const certModalClose = document.getElementById('cert-modal-close');
    const certModalMark = document.getElementById('cert-modal-mark');
    const certModalMeta = document.getElementById('cert-modal-meta');
    const certModalTitle = document.getElementById('cert-modal-title');
    const certModalIssuer = document.getElementById('cert-modal-issuer');
    const certModalFacts = document.getElementById('cert-modal-facts');
    const certModalBody = document.getElementById('cert-modal-body');
    const certModalActions = document.getElementById('cert-modal-actions');

    if (!container) return;

    const escapeHtml = (value) =>
      String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const categoryLabelMap = Object.fromEntries(CERT_CATEGORIES.map((c) => [c.id, c.label]));
    const state = {
      category: 'all',
      skill: null,
      query: '',
      sort: 'newest',
      view: 'grid',
    };

    let certLastFocus = null;

    /* Compute summary metrics dynamically */
    const skillCounts = new Map();
    const issuerSet = new Set();
    let minYear = Infinity;
    let maxYear = -Infinity;

    CERTIFICATIONS_DATA.forEach((cert) => {
      issuerSet.add(cert.issuer);
      if (cert.year < minYear) minYear = cert.year;
      if (cert.year > maxYear) maxYear = cert.year;
      cert.skills.forEach((s) => {
        skillCounts.set(s, (skillCounts.get(s) || 0) + 1);
      });
    });

    if (statTotal) statTotal.textContent = String(CERTIFICATIONS_DATA.length);
    if (statSkills) statSkills.textContent = String(skillCounts.size);
    if (statIssuers) statIssuers.textContent = String(issuerSet.size);
    if (statSpan) statSpan.textContent = minYear === maxYear ? String(minYear) : `${minYear}–${maxYear}`;

    /* Render category filter pills with exact live counts */
    if (categoryBar) {
      categoryBar.innerHTML = CERT_CATEGORIES.map((cat) => {
        const count =
          cat.id === 'all'
            ? CERTIFICATIONS_DATA.length
            : CERTIFICATIONS_DATA.filter((c) => c.categories.includes(cat.id)).length;
        return `<button class="filter-btn${cat.id === state.category ? ' active' : ''}" type="button" data-cert-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}<span class="cert-filter-count">${count}</span></button>`;
      }).join('');

      categoryBar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cert-cat]');
        if (!btn) return;
        state.category = btn.dataset.certCat;
        categoryBar.querySelectorAll('[data-cert-cat]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        render();
      });
    }

    /* Render sorted skill filter pills */
    const sortedSkills = Array.from(skillCounts.entries()).sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
    );

    function syncSkillPillState() {
      if (!skillBar) return;
      skillBar.querySelectorAll('[data-cert-skill]').forEach((btn) => {
        const isActive = state.skill === btn.dataset.certSkill;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    }

    if (skillBar) {
      skillBar.innerHTML = sortedSkills
        .map(
          ([skill, count]) =>
            `<button type="button" class="cert-skill-pill" data-cert-skill="${escapeHtml(skill)}" aria-pressed="false">${escapeHtml(skill)}<span class="n">${count}</span></button>`
        )
        .join('');

      skillBar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cert-skill]');
        if (!btn) return;
        const skill = btn.dataset.certSkill;
        state.skill = state.skill === skill ? null : skill;
        syncSkillPillState();
        render();
      });
    }

    function getFilteredCerts() {
      const q = state.query.trim().toLowerCase();
      return CERTIFICATIONS_DATA.filter((cert) => {
        if (state.category !== 'all' && !cert.categories.includes(state.category)) {
          return false;
        }
        if (state.skill && !cert.skills.includes(state.skill)) {
          return false;
        }
        if (q) {
          const hay = [
            cert.title,
            cert.issuer,
            cert.platform,
            cert.date,
            cert.refId,
            ...cert.skills,
            ...cert.categories.map((id) => categoryLabelMap[id] || id),
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(q);
        }
        return true;
      }).sort((a, b) =>
        state.sort === 'newest'
          ? b.sortKey.localeCompare(a.sortKey)
          : a.sortKey.localeCompare(b.sortKey)
      );
    }

    function buildSkillChips(skills) {
      return skills
        .map((skill) => {
          const matched = state.skill === skill ? ' is-matched' : '';
          return `<button type="button" class="cert-skill-tag${matched}" data-card-skill="${escapeHtml(skill)}" title="Filter by ${escapeHtml(skill)}">${escapeHtml(skill)}</button>`;
        })
        .join('');
    }

    function buildVerifyIcon() {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10"/></svg>`;
    }

    function buildGridCard(cert, index) {
      const primaryCat = cert.categories[0];
      const badgeClass = cert.tone === 'telemetry' ? 'status-badge telemetry' : 'status-badge';
      const viaHtml =
        cert.platform && cert.platform.toLowerCase() !== cert.issuer.toLowerCase()
          ? ` <span class="cert-issuer-via">· via ${escapeHtml(cert.platform)}</span>`
          : '';
      const delay = Math.min(index * 45, 360);

      return `
        <article class="cert-card" data-cert-id="${escapeHtml(cert.id)}" tabindex="0" role="button" aria-label="Inspect certification: ${escapeHtml(cert.title)}" style="--cert-delay: ${delay}ms;">
          <div class="cert-card-top">
            <div class="cert-issuer-mark" data-tone="${escapeHtml(cert.tone)}" aria-hidden="true">${escapeHtml(cert.issuerMark)}</div>
            <div class="cert-top-meta">
              <span class="${badgeClass}">${escapeHtml(categoryLabelMap[primaryCat] || primaryCat)}</span>
              <span class="cert-date-pill">${escapeHtml(cert.date)}</span>
            </div>
          </div>
          <div>
            <h3 class="cert-card-title">${escapeHtml(cert.title)}</h3>
            <div class="cert-issuer-line"><strong>${escapeHtml(cert.issuer)}</strong>${viaHtml}</div>
          </div>
          <div class="cert-skill-tags">${buildSkillChips(cert.skills)}</div>
          <div class="cert-card-footer">
            <span class="cert-detail-hint">Details →</span>
            <a href="${escapeHtml(cert.credentialUrl)}" target="_blank" rel="noopener noreferrer" class="cert-verify-link" data-cert-external="true">
              Verify ${buildVerifyIcon()}
            </a>
          </div>
        </article>
      `;
    }

    function buildTimelineCard(cert, index) {
      const primaryCat = cert.categories[0];
      const badgeClass = cert.tone === 'telemetry' ? 'status-badge telemetry' : 'status-badge';
      const viaHtml =
        cert.platform && cert.platform.toLowerCase() !== cert.issuer.toLowerCase()
          ? ` <span class="cert-issuer-via">· via ${escapeHtml(cert.platform)}</span>`
          : '';
      const delay = Math.min(index * 40, 320);

      return `
        <div class="cert-timeline-item">
          <article class="cert-card cert-timeline-card" data-cert-id="${escapeHtml(cert.id)}" tabindex="0" role="button" aria-label="Inspect certification: ${escapeHtml(cert.title)}" style="--cert-delay: ${delay}ms;">
            <div class="cert-issuer-mark" data-tone="${escapeHtml(cert.tone)}" aria-hidden="true">${escapeHtml(cert.issuerMark)}</div>
            <div class="cert-card-main">
              <div class="cert-card-head-inline">
                <span class="cert-date-pill">${escapeHtml(cert.date)}</span>
                <span class="${badgeClass}">${escapeHtml(categoryLabelMap[primaryCat] || primaryCat)}</span>
              </div>
              <h3 class="cert-card-title">${escapeHtml(cert.title)}</h3>
              <div class="cert-issuer-line"><strong>${escapeHtml(cert.issuer)}</strong>${viaHtml}</div>
              <div class="cert-skill-tags" style="margin-top: 10px;">${buildSkillChips(cert.skills)}</div>
            </div>
            <div class="cert-card-actions">
              <a href="${escapeHtml(cert.credentialUrl)}" target="_blank" rel="noopener noreferrer" class="cert-verify-link" data-cert-external="true">
                Verify ${buildVerifyIcon()}
              </a>
              <span class="cert-detail-hint">Details →</span>
            </div>
          </article>
        </div>
      `;
    }

    function bindSpotlight(scope) {
      if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
      scope.querySelectorAll('.cert-card').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
        });
      });
    }

    function render() {
      const list = getFilteredCerts();
      const hasActiveFilter = state.category !== 'all' || Boolean(state.skill) || Boolean(state.query.trim());

      container.dataset.view = state.view;

      if (resultsCount) {
        const parts = [`Showing <strong>${list.length}</strong> of <strong>${CERTIFICATIONS_DATA.length}</strong> certifications`];
        if (state.skill) parts.push(`· Skill: <strong>${escapeHtml(state.skill)}</strong>`);
        resultsCount.innerHTML = parts.join(' ');
      }
      if (resetBtn) resetBtn.hidden = !hasActiveFilter;
      if (searchClear) searchClear.hidden = !state.query.length;

      if (!list.length) {
        container.innerHTML = `
          <div class="cert-empty-state">
            <h3>No matching certifications</h3>
            <p>Try clearing the search query or selecting a different skill or domain.</p>
            <button type="button" class="btn btn-ghost" id="cert-empty-reset">Reset all filters</button>
          </div>
        `;
        const emptyReset = document.getElementById('cert-empty-reset');
        if (emptyReset) emptyReset.addEventListener('click', resetFilters);
        return;
      }

      if (state.view === 'grid') {
        container.innerHTML = list.map((cert, i) => buildGridCard(cert, i)).join('');
      } else {
        const groups = new Map();
        list.forEach((cert) => {
          if (!groups.has(cert.year)) groups.set(cert.year, []);
          groups.get(cert.year).push(cert);
        });
        let runningIdx = 0;
        container.innerHTML = Array.from(groups.entries())
          .map(
            ([year, items]) => `
              <div class="cert-year-group">
                <div class="cert-year-marker">
                  <span class="cert-year-number">${year}</span>
                  <span class="cert-year-count">${items.length} credential${items.length === 1 ? '' : 's'}</span>
                </div>
                <div class="cert-timeline-rail">
                  ${items.map((cert) => buildTimelineCard(cert, runningIdx++)).join('')}
                </div>
              </div>
            `
          )
          .join('');
      }

      bindSpotlight(container);
    }

    function resetFilters() {
      state.category = 'all';
      state.skill = null;
      state.query = '';
      if (searchInput) searchInput.value = '';
      if (categoryBar) {
        categoryBar.querySelectorAll('[data-cert-cat]').forEach((b) => {
          b.classList.toggle('active', b.dataset.certCat === 'all');
        });
      }
      syncSkillPillState();
      render();
    }

    function openCertModal(certId) {
      const cert = CERTIFICATIONS_DATA.find((c) => c.id === certId);
      if (!cert || !certModal) return;

      certLastFocus = document.activeElement;

      if (certModalMark) {
        certModalMark.textContent = cert.issuerMark;
        certModalMark.dataset.tone = cert.tone;
      }

      if (certModalMeta) {
        certModalMeta.innerHTML = [
          ...cert.categories.map(
            (id, idx) =>
              `<span class="status-badge${idx === 0 && cert.tone === 'telemetry' ? ' telemetry' : ''}">${escapeHtml(categoryLabelMap[id] || id)}</span>`
          ),
          `<span class="status-badge">${escapeHtml(cert.date)}</span>`,
        ].join('');
      }

      if (certModalTitle) certModalTitle.textContent = cert.title;

      if (certModalIssuer) {
        const via =
          cert.platform && cert.platform.toLowerCase() !== cert.issuer.toLowerCase()
            ? ` · Issued via ${escapeHtml(cert.platform)}`
            : '';
        certModalIssuer.innerHTML = `Issued by <strong>${escapeHtml(cert.issuer)}</strong>${via}`;
      }

      if (certModalFacts) {
        const facts = [
          { label: 'Issued Date', value: escapeHtml(cert.date) },
          { label: 'Credential Platform', value: escapeHtml(cert.platform) },
          { label: 'Source', value: 'LinkedIn Certifications' },
        ];
        if (cert.refId) {
          facts.push({
            label: 'Certificate Reference',
            value: `<span class="cert-fact-value"><code style="font-family: var(--font-mono); font-size: 11.5px; color: var(--gold-bright);">${escapeHtml(cert.refId)}</code><button type="button" class="cert-copy-ref" id="cert-copy-ref-btn" data-ref="${escapeHtml(cert.refId)}">Copy</button></span>`,
            raw: true,
          });
        } else {
          facts.push({ label: 'Verification', value: 'Direct share URL available' });
        }

        certModalFacts.innerHTML = facts
          .map(
            (f) => `
              <div class="cert-fact">
                <small>${escapeHtml(f.label)}</small>
                ${f.raw ? f.value : `<span>${f.value}</span>`}
              </div>
            `
          )
          .join('');

        const refBtn = document.getElementById('cert-copy-ref-btn');
        if (refBtn) {
          refBtn.addEventListener('click', async () => {
            const ref = refBtn.dataset.ref;
            try {
              await navigator.clipboard.writeText(ref);
            } catch {
              const temp = document.createElement('input');
              temp.value = ref;
              document.body.appendChild(temp);
              temp.select();
              document.execCommand('copy');
              temp.remove();
            }
            showToast(`Copied reference: ${ref}`);
          });
        }
      }

      if (certModalBody) {
        certModalBody.innerHTML = `
          <div class="modal-section">
            <h4>Associated Skills</h4>
            <div class="cert-skill-tags" style="gap: 8px;">
              ${cert.skills
                .map(
                  (skill) =>
                    `<button type="button" class="cert-skill-tag${state.skill === skill ? ' is-matched' : ''}" data-modal-skill="${escapeHtml(skill)}">${escapeHtml(skill)}</button>`
                )
                .join('')}
            </div>
          </div>
          <div class="modal-section">
            <h4>Credential Details</h4>
            <p class="cert-modal-note">
              This credential was verified and imported directly from Hirushi Adikari's LinkedIn Licenses &amp; Certifications profile. Use the button below to view the official issuer record.
            </p>
          </div>
        `;

        certModalBody.querySelectorAll('[data-modal-skill]').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.skill = btn.dataset.modalSkill;
            syncSkillPillState();
            closeCertModal();
            render();
            const sec = document.getElementById('certifications');
            if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        });
      }

      if (certModalActions) {
        certModalActions.innerHTML = `
          <a class="btn btn-primary" href="${escapeHtml(cert.credentialUrl)}" target="_blank" rel="noopener noreferrer">
            Open Official Credential
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10"/></svg>
          </a>
          <a class="btn btn-ghost" href="${escapeHtml(PROFILE_LINKS.linkedinCertifications)}" target="_blank" rel="noopener noreferrer">View on LinkedIn</a>
          <button class="btn btn-ghost" type="button" id="cert-modal-close-secondary">Close</button>
        `;
        const secondary = document.getElementById('cert-modal-close-secondary');
        if (secondary) secondary.addEventListener('click', closeCertModal);
      }

      certModal.classList.add('open');
      certModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      if (certModalClose) certModalClose.focus();
    }

    function closeCertModal() {
      if (!certModal || !certModal.classList.contains('open')) return;
      certModal.classList.remove('open');
      certModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (certLastFocus && typeof certLastFocus.focus === 'function') {
        certLastFocus.focus();
      }
    }

    /* Delegated events on certification cards */
    container.addEventListener('click', (e) => {
      if (e.target.closest('[data-cert-external]')) return;

      const skillBtn = e.target.closest('[data-card-skill]');
      if (skillBtn) {
        e.stopPropagation();
        const skill = skillBtn.dataset.cardSkill;
        state.skill = state.skill === skill ? null : skill;
        syncSkillPillState();
        render();
        return;
      }

      const card = e.target.closest('[data-cert-id]');
      if (card) openCertModal(card.dataset.certId);
    });

    container.addEventListener('keydown', (e) => {
      if (e.target.closest('[data-cert-external]') || e.target.closest('[data-card-skill]')) return;
      const card = e.target.closest('[data-cert-id]');
      if (card && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        openCertModal(card.dataset.certId);
      }
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.query = searchInput.value;
        render();
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', () => {
        state.query = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        render();
      });
    }

    if (sortToggle) {
      sortToggle.addEventListener('click', () => {
        state.sort = state.sort === 'newest' ? 'oldest' : 'newest';
        if (sortLabel) sortLabel.textContent = state.sort === 'newest' ? 'Newest' : 'Oldest';
        render();
      });
    }

    viewButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextView = btn.dataset.view;
        if (nextView === state.view) return;
        state.view = nextView;
        viewButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        render();
      });
    });

    if (resetBtn) resetBtn.addEventListener('click', resetFilters);
    if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
    if (certModal) {
      certModal.addEventListener('click', (e) => {
        if (e.target === certModal) closeCertModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeCertModal();
    });

    render();
  })();
})();
