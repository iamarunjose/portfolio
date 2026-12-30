export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  statusBadge: string;
  accentColor: 'yellow' | 'pink' | 'teal' | 'blue';
  summary: string;
  problemContext: string;
  approachHighlights: string[];
  tags: string[];
  note: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  type: string;
  accentColor: 'yellow' | 'pink' | 'teal' | 'blue';
  highlights: string[];
  domains: string[];
}

export interface ResearchTopic {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  accentColor: 'yellow' | 'pink' | 'teal' | 'blue';
  description: string;
  keyConcepts: string[];
}

export interface PhotographyItem {
  id: string;
  frameNumber: string;
  title: string;
  location: string;
  subject: string;
  cameraMeta: string;
  accentColor: 'yellow' | 'pink' | 'teal' | 'blue';
  caption: string;
}

export interface MediaChannel {
  id: 'youtube' | 'podcast' | 'talks';
  code: string;
  label: string;
  title: string;
  handleOrFormat: string;
  cadenceOrBadge: string;
  accentColor: 'yellow' | 'pink' | 'teal' | 'blue';
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface VideoItem {
  id: string;
  tapeCode: string;
  title: string;
  summary: string;
  duration: string;
  publishedLabel: string;
  tags: string[];
  videoUrl: string;
  accentColor: 'yellow' | 'pink' | 'teal' | 'blue';
}

export interface PodcastEpisode {
  id: string;
  episodeCode: string;
  title: string;
  summary: string;
  duration: string;
  guestOrTopic: string;
  listenUrl: string;
  platforms: ('Spotify' | 'Apple Podcasts' | 'YouTube')[];
  accentColor: 'yellow' | 'pink' | 'teal' | 'blue';
}

export interface TalkItem {
  id: string;
  passCode: string;
  title: string;
  event: string;
  location: string;
  date: string;
  type: 'Conference' | 'Guest Lecture' | 'Engineering Tech Talk' | 'Community Meetup';
  summary: string;
  topics: string[];
  slidesUrl: string;
  recordingUrl: string;
  accentColor: 'yellow' | 'pink' | 'teal' | 'blue';
}

export const PROFILE = {
  name: 'Arun Jose',
  monogram: 'AJ',
  role: 'Software Engineer',
  currentOrg: 'Siemens Energy',
  location: 'Denmark',
  education: {
    degree: 'MSc Web Engineering',
    institution: 'Technische Universität Chemnitz',
    location: 'Chemnitz, Germany',
    focus: 'Semantic Web, Distributed Web Systems, Intelligent Information Retrieval & Applied AI'
  },
  heroTagline:
    'Building useful software, exploring intelligent systems, and connecting engineering with research.',
  shortBio:
    'Software Engineer at Siemens Energy in Denmark with an MSc in Web Engineering from TU Chemnitz. Focused on platform engineering, infrastructure observability, DevOps automation, knowledge graphs, and applied AI systems.',
  interests: [
    'Platform Engineering',
    'Infrastructure Monitoring',
    'DevOps and Automation',
    'AI Systems',
    'Knowledge Graphs',
    'Software Intelligence',
    'Applied AI Research'
  ],
  contact: {
    emailPlaceholder: 'arun.jose.placeholder@example.com',
    githubPlaceholder: 'https://github.com/iamarunjose',
    githubHandle: '@iamarunjose',
    linkedinPlaceholder: 'https://www.linkedin.com/in/arunjose-placeholder',
    linkedinHandle: '/in/arunjose-placeholder',
    youtubePlaceholder: 'https://www.youtube.com/@arunjose-placeholder',
    youtubeHandle: '@arunjose',
    podcastPlaceholder: 'https://open.spotify.com/show/arunjose-podcast-placeholder',
    podcastName: 'SYSTEMS & SIGNALS FM // BY ARUN JOSE',
    cvUrl: '/cv',
    location: 'Denmark (CET / CEST)'
  }
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'hybrid-semantic-export-control',
    number: 'PRJ-01',
    title: 'Hybrid Semantic Framework for Export Control Compliance',
    category: "Master's Research",
    statusBadge: 'THESIS RESEARCH // TU CHEMNITZ',
    accentColor: 'yellow',
    summary:
      'An applied AI and semantic reasoning framework combining dense vector retrieval with structured knowledge graphs to assist complex regulatory and export control compliance analysis.',
    problemContext:
      'Regulatory export control classifications require multi-hop reasoning across technical specifications and hierarchical legal taxonomies—where pure lexical search misses semantic equivalence and standard vector RAG struggles with strict structural rules.',
    approachHighlights: [
      'Designed a hybrid retrieval pipeline uniting dense semantic embeddings with symbolic Knowledge Graph traversal.',
      'Modeled regulatory domain concepts, dual-use categories, and technical terminology relationships for explainable multi-step matching.',
      'Evaluated retrieval precision, semantic grounding, and reasoning traceability against domain compliance benchmarks.'
    ],
    tags: [
      'Hybrid RAG',
      'Knowledge Graphs',
      'NLP',
      'Semantic Reasoning',
      'Python',
      'Vector Search'
    ],
    note: 'Academic research artifact (MSc Web Engineering). Public conceptual overview only.',
    ctaLabel: 'Explore Research Details',
    ctaHref: '/research#thesis-framework'
  },
  {
    id: 'infrastructure-monitoring-automation',
    number: 'PRJ-02',
    title: 'Infrastructure Monitoring & Automation',
    category: 'Professional Experience',
    statusBadge: 'ENTERPRISE PLATFORM // SIEMENS',
    accentColor: 'teal',
    summary:
      'Design and engineering of resilient observability pipelines, infrastructure health telemetry, and automated operational workflows supporting critical engineering platforms.',
    problemContext:
      'Modern distributed engineering environments generate high-volume telemetry across heterogeneous infrastructure. Reducing alert fatigue and manual operational toil requires structured signal correlation and deterministic automation.',
    approachHighlights: [
      'Built automated health-check, metric aggregation, and alerting workflows to improve operational visibility and incident response.',
      'Engineered self-service CI/CD and infrastructure automation routines to standardize environment provisioning and reduce manual intervention.',
      'Applied platform engineering principles to make monitoring configurations reproducible, version-controlled, and auditable.'
    ],
    tags: [
      'Platform Engineering',
      'Observability',
      'DevOps Automation',
      'CI/CD',
      'Telemetry',
      'Reliability'
    ],
    note: 'High-level professional summary. Confidential internal architecture and proprietary metrics are omitted.',
    ctaLabel: 'View Experience Context',
    ctaHref: '/experience'
  },
  {
    id: 'code-intelligence-lab',
    number: 'PRJ-03',
    title: 'Code Intelligence Lab',
    category: 'Proposed Open-Source Project',
    statusBadge: 'PROPOSED R&D LAB // CONCEPT',
    accentColor: 'pink',
    summary:
      'An experimental open-source workbench exploring how AST parsing, dependency property graphs, and hybrid retrieval can power verifiable repository-scale software intelligence.',
    problemContext:
      'Large codebases contain implicit architectural contracts across modules, configs, and commit histories that flat text chunking fails to capture for developer assistance tools.',
    approachHighlights: [
      'Constructing structural code graphs from syntax trees, call graphs, and module boundaries alongside semantic doc embeddings.',
      'Investigating impact analysis queries, architectural drift detection, and context-aware developer agents.',
      'Designing deterministic evaluation harnesses for code Q&A and automated refactoring suggestions.'
    ],
    tags: [
      'Software Intelligence',
      'Code Graphs',
      'AST Analysis',
      'Developer Productivity',
      'TypeScript',
      'Applied AI'
    ],
    note: 'Proposed personal open-source project currently in specification and architecture phase (no public repository link yet).',
    ctaLabel: 'Read Technical Blueprint',
    ctaHref: '/writing/knowledge-graphs-for-code-intelligence'
  }
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'siemens-energy-dk',
    company: 'Siemens Energy',
    role: 'Software Engineer',
    location: 'Denmark',
    period: '2026–present',
    type: 'Full-Time Role',
    accentColor: 'yellow',
    highlights: [
      'Engineering reliable platform software, infrastructure automation, and internal developer workflows.',
      'Focusing on system observability, operational resilience, and scalable software architecture across engineering systems.',
      'Bridging modern software engineering practices with intelligent automation to streamline engineering delivery.'
    ],
    domains: ['Platform Engineering', 'Software Architecture', 'Automation', 'Observability']
  },
  {
    id: 'siemens-gamesa-de',
    company: 'Siemens Gamesa',
    role: 'Working Student',
    location: 'Germany',
    period: '2023–2026',
    type: 'Working Student (Alongside MSc)',
    accentColor: 'teal',
    highlights: [
      'Contributed to software tooling, infrastructure monitoring workflows, and engineering automation initiatives.',
      'Collaborated with distributed engineering teams while completing the MSc in Web Engineering at TU Chemnitz.',
      'Developed maintainable scripts, dashboards, and integration pipelines to support continuous operations.'
    ],
    domains: ['Infrastructure Monitoring', 'DevOps Tooling', 'Web Engineering', 'Automation']
  },
  {
    id: 'siemens-ag-de',
    company: 'Siemens AG',
    role: 'Working Student',
    location: 'Germany',
    period: '2022',
    type: 'Working Student',
    accentColor: 'pink',
    highlights: [
      'Supported software development, testing automation, and internal web application enhancements.',
      'Worked within structured industrial software lifecycles emphasizing code quality and reliability.'
    ],
    domains: ['Software Development', 'Web Applications', 'Quality Assurance']
  },
  {
    id: 'siemens-gamesa-in',
    company: 'Siemens Gamesa',
    role: 'Software Engineering',
    location: 'India',
    period: '2018–2021',
    type: 'Full-Time Engineering',
    accentColor: 'blue',
    highlights: [
      'Built and maintained enterprise software components, data processing workflows, and engineering support systems.',
      'Established strong foundations in production software delivery, cross-functional collaboration, and lifecycle maintenance.'
    ],
    domains: ['Software Engineering', 'Enterprise Systems', 'Backend & Web', 'Production Support']
  }
];

export const RESEARCH_TOPICS: ResearchTopic[] = [
  {
    id: 'masters-thesis',
    code: 'RES-01',
    title: "Master's Thesis: Hybrid Semantic Compliance",
    subtitle: 'MSc Web Engineering — Technische Universität Chemnitz',
    accentColor: 'yellow',
    description:
      'Investigated a Hybrid Semantic Framework for Export Control Compliance—combining structured domain knowledge graphs with dense neural retrieval to resolve high-stakes technical and regulatory ambiguity with traceable evidence.',
    keyConcepts: [
      'Regulatory Ontology Modeling',
      'Multi-Hop Evidence Retrieval',
      'Human-in-the-Loop Verification',
      'Explainable Classification'
    ]
  },
  {
    id: 'hybrid-rag',
    code: 'RES-02',
    title: 'Hybrid Retrieval-Augmented Generation (RAG)',
    subtitle: 'Uniting Vector Similarity & Symbolic Structure',
    accentColor: 'teal',
    description:
      'Exploring retrieval architectures that fuse dense vector embeddings, sparse lexical indexes (BM25), and graph neighborhood traversal so language models remain grounded in explicit structural relationships.',
    keyConcepts: [
      'Reciprocal Rank Fusion',
      'Subgraph Context Assembly',
      'Hallucination Mitigation',
      'Context Window Optimization'
    ]
  },
  {
    id: 'knowledge-graphs',
    code: 'RES-03',
    title: 'Knowledge Graphs & Semantic Engineering',
    subtitle: 'Structured Representations for Complex Domains',
    accentColor: 'pink',
    description:
      'Designing property graphs and semantic schemas that capture entities, dependencies, and provenance across technical documentation, regulatory corpora, and large software repositories.',
    keyConcepts: [
      'Property Graphs & RDF/OWL',
      'Entity Resolution & Linking',
      'Graph-Backed Code Intelligence',
      'Provenance Tracking'
    ]
  },
  {
    id: 'nlp-semantic-reasoning',
    code: 'RES-04',
    title: 'NLP & Semantic Reasoning',
    subtitle: 'Domain-Adapted Language Understanding',
    accentColor: 'blue',
    description:
      'Applying transformer architectures, domain-specific embeddings, and structured constraint decoding to extract reliable machine-actionable insights from dense technical prose.',
    keyConcepts: [
      'Information Extraction',
      'Semantic Similarity Calibration',
      'Structured Output Constraints',
      'Domain Adaptation'
    ]
  },
  {
    id: 'verifiable-ai',
    code: 'RES-05',
    title: 'Future Horizons: Verifiable AI & Knowledge Engineering',
    subtitle: 'Deterministic Guardrails for Intelligent Systems',
    accentColor: 'yellow',
    description:
      'Future research focus on neuro-symbolic verification, citation-grounded generation, and automated consistency checking so AI systems can be trusted in safety- and compliance-critical engineering workflows.',
    keyConcepts: [
      'Neuro-Symbolic Guardrails',
      'Verifiable Citations',
      'Deterministic Policy Checks',
      'Reliable Engineering Agents'
    ]
  }
];

export const ENGINEERING_PHILOSOPHY = [
  {
    code: 'PHIL-01',
    title: 'Observability Is a First-Class Feature',
    color: 'yellow',
    body: 'A system is only as reliable as our ability to understand its internal state from external signals. Clean telemetry, structured logs, and actionable metrics belong in the initial design—not bolted on after an outage.'
  },
  {
    code: 'PHIL-02',
    title: 'Automate Repeatable Toil',
    color: 'teal',
    body: 'Whenever an operational or development task is performed more than twice by hand, it should be codified into a deterministic, version-controlled workflow that frees engineers to solve higher-order problems.'
  },
  {
    code: 'PHIL-03',
    title: 'Connect Research Rigor with Production Pragmatism',
    color: 'pink',
    body: 'Applied AI and knowledge graphs deliver real value when paired with disciplined software engineering: explicit schemas, measurable evaluation harnesses, graceful fallbacks, and clear latency budgets.'
  },
  {
    code: 'PHIL-04',
    title: 'Clarity Over Cleverness',
    color: 'blue',
    body: 'Whether designing an infrastructure pipeline, a graph schema, or a user interface, explicit structure and readable abstractions always outlast opaque complexity.'
  }
];

export const PHOTOGRAPHY_FRAMES: PhotographyItem[] = [
  {
    id: 'nordic-harbor-geometry',
    frameNumber: 'EXP // 01A',
    title: 'Nordic Harbor Geometry',
    location: 'Denmark',
    subject: 'Architectural Lines & Maritime Light',
    cameraMeta: '35MM EQUIV // F/5.6 // 1/500S // ISO 200',
    accentColor: 'yellow',
    caption: 'High-contrast coastal steel structures meeting crisp northern skies.'
  },
  {
    id: 'saxony-industrial-brutalism',
    frameNumber: 'EXP // 02A',
    title: 'Concrete & Tramlines at Dusk',
    location: 'Chemnitz, Germany',
    subject: 'Urban Brutalism & Transit Rhythm',
    cameraMeta: '50MM EQUIV // F/2.8 // 1/125S // ISO 400',
    accentColor: 'pink',
    caption: 'Geometric modernist facades and overhead catenary wires captured after rain.'
  },
  {
    id: 'wind-turbines-horizon',
    frameNumber: 'EXP // 03A',
    title: 'Grid & Wind Horizon',
    location: 'North Sea Coast',
    subject: 'Energy Infrastructure & Minimalist Landscape',
    cameraMeta: '85MM EQUIV // F/8.0 // 1/1000S // ISO 100',
    accentColor: 'teal',
    caption: 'Symmetry and scale where renewable engineering meets open horizon.'
  },
  {
    id: 'monsoon-street-neon',
    frameNumber: 'EXP // 04A',
    title: 'Monsoon Reflections & Signage',
    location: 'South India',
    subject: 'Street Photography & Color Contrast',
    cameraMeta: '28MM EQUIV // F/4.0 // 1/60S // ISO 800',
    accentColor: 'blue',
    caption: 'Saturated hand-painted typography reflecting across wet evening pavement.'
  }
];

export const MEDIA_CHANNELS: MediaChannel[] = [
  {
    id: 'youtube',
    code: 'CH-01 // MTV-86 VHS',
    label: 'YouTube Channel',
    title: 'Arun Jose // Engineering & AI Systems',
    handleOrFormat: '@arunjose • Video Deep-Dives & Architecture Walkthroughs',
    cadenceOrBadge: 'ON AIR • VIDEO DECK',
    accentColor: 'pink',
    description:
      'Visual engineering breakdowns covering Knowledge Graphs, Hybrid RAG architectures, Kubernetes & platform observability, and software engineering career insights in Europe.',
    ctaLabel: 'Subscribe on YouTube →',
    ctaHref: 'https://www.youtube.com/@arunjose-placeholder'
  },
  {
    id: 'podcast',
    code: 'CH-02 // FM.86 TAPE',
    label: 'Audio & Video Podcast',
    title: 'Systems & Signals FM',
    handleOrFormat: 'Hosted by Arun Jose • Spotify / Apple / YouTube',
    cadenceOrBadge: 'STEREO 86 • CASSETTE DECK',
    accentColor: 'teal',
    description:
      'Candid conversations and solo transmissions on building resilient platforms, bridging academic AI research with industrial engineering, and life across India, Germany, and Denmark.',
    ctaLabel: 'Listen on Podcast Deck →',
    ctaHref: 'https://open.spotify.com/show/arunjose-podcast-placeholder'
  },
  {
    id: 'talks',
    code: 'CH-03 // STAGE PASS',
    label: 'Tech Talks & Speaking',
    title: 'Conferences, Lectures & Engineering Talks',
    handleOrFormat: 'Keynotes, Workshops, Panels & University Sessions',
    cadenceOrBadge: 'VIP STAGE PASS',
    accentColor: 'yellow',
    description:
      'Speaking on Hybrid Semantic RAG, Knowledge Graphs for compliance & code intelligence, observability-first platform engineering, and developer productivity.',
    ctaLabel: 'Invite Arun to Speak →',
    ctaHref: '/contact'
  }
];

export const YOUTUBE_VIDEOS: VideoItem[] = [
  {
    id: 'yt-hybrid-rag-kg',
    tapeCode: 'VHS-01 // CH-A',
    title: 'Why Vector Search Alone Fails: Building Hybrid RAG with Knowledge Graphs',
    summary:
      'A step-by-step architecture walkthrough showing how combining dense vector embeddings with explicit graph traversal eliminates hallucinations in high-stakes compliance and engineering domains.',
    duration: '18:42',
    publishedLabel: 'FEATURED EPISODE',
    tags: ['Hybrid RAG', 'Knowledge Graphs', 'Applied AI'],
    videoUrl: 'https://www.youtube.com/@arunjose-placeholder',
    accentColor: 'pink'
  },
  {
    id: 'yt-observability-platform',
    tapeCode: 'VHS-02 // CH-A',
    title: 'Observability-First Platform Engineering: From Raw Logs to Actionable Signals',
    summary:
      'How we design resilient monitoring pipelines, health checks, and automated runbooks so distributed industrial systems stay observable under load.',
    duration: '14:15',
    publishedLabel: 'SYSTEMS DEEP-DIVE',
    tags: ['Observability', 'Platform Engineering', 'DevOps'],
    videoUrl: 'https://www.youtube.com/@arunjose-placeholder',
    accentColor: 'yellow'
  },
  {
    id: 'yt-codebase-graphs',
    tapeCode: 'VHS-03 // CH-B',
    title: 'Turning Repositories into Knowledge Graphs with AST Parsing',
    summary:
      'Live coding session: parsing TypeScript and Python ASTs into a queryable dependency graph to give AI coding agents deterministic architectural context.',
    duration: '22:10',
    publishedLabel: 'CODE LAB',
    tags: ['AST', 'Software Intelligence', 'Developer Tools'],
    videoUrl: 'https://www.youtube.com/@arunjose-placeholder',
    accentColor: 'teal'
  },
  {
    id: 'yt-eu-eng-journey',
    tapeCode: 'VHS-04 // CH-B',
    title: 'From India to Germany & Denmark: MSc Web Engineering to Siemens Energy',
    summary:
      'Practical lessons on studying MSc Web Engineering at TU Chemnitz, working student roles in Germany, and transitioning into full-time software engineering in Denmark.',
    duration: '16:08',
    publishedLabel: 'CAREER LOG',
    tags: ['Career in Europe', 'TU Chemnitz', 'Software Engineering'],
    videoUrl: 'https://www.youtube.com/@arunjose-placeholder',
    accentColor: 'blue'
  }
];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'pod-ep-01',
    episodeCode: 'EP.01 // SIDE A',
    title: 'Bridging Academic AI Research & Industrial Software Reliability',
    summary:
      'Why production engineering needs deterministic guardrails around LLMs—and how semantic schemas keep AI systems auditable in the real world.',
    duration: '34 MIN',
    guestOrTopic: 'TOPIC: VERIFIABLE AI & ENGINEERING',
    listenUrl: 'https://open.spotify.com/show/arunjose-podcast-placeholder',
    platforms: ['Spotify', 'Apple Podcasts', 'YouTube'],
    accentColor: 'teal'
  },
  {
    id: 'pod-ep-02',
    episodeCode: 'EP.02 // SIDE A',
    title: 'The Art of Eliminating Engineering Toil Through Automation',
    summary:
      'Stories from platform and infrastructure operations: spotting hidden manual bottlenecks, designing self-healing scripts, and building tools engineers actually love.',
    duration: '29 MIN',
    guestOrTopic: 'TOPIC: PLATFORM & DEVOPS AUTOMATION',
    listenUrl: 'https://open.spotify.com/show/arunjose-podcast-placeholder',
    platforms: ['Spotify', 'Apple Podcasts', 'YouTube'],
    accentColor: 'yellow'
  },
  {
    id: 'pod-ep-03',
    episodeCode: 'EP.03 // SIDE B',
    title: 'Knowledge Graphs Explained over Coffee: Entities, Edges & Reasoning',
    summary:
      'An approachable audio guide to property graphs, ontologies, and why connecting data points beats isolated tables when domains get complex.',
    duration: '31 MIN',
    guestOrTopic: 'TOPIC: SEMANTIC WEB & GRAPHS',
    listenUrl: 'https://open.spotify.com/show/arunjose-podcast-placeholder',
    platforms: ['Spotify', 'Apple Podcasts', 'YouTube'],
    accentColor: 'pink'
  },
  {
    id: 'pod-ep-04',
    episodeCode: 'EP.04 // SIDE B',
    title: 'Engineering Culture Across Borders: India, Germany & Nordic Work-Life',
    summary:
      'Reflections on adapting to new engineering cultures, communication styles, and building a fulfilling international career in tech.',
    duration: '38 MIN',
    guestOrTopic: 'TOPIC: GLOBAL TECH & CULTURE',
    listenUrl: 'https://open.spotify.com/show/arunjose-podcast-placeholder',
    platforms: ['Spotify', 'Apple Podcasts', 'YouTube'],
    accentColor: 'blue'
  }
];

export const TECH_TALKS: TalkItem[] = [
  {
    id: 'talk-hybrid-semantic-compliance',
    passCode: 'STAGE-PASS // 01',
    title: 'Hybrid Semantic Frameworks: Uniting Knowledge Graphs & Dense Retrieval for Compliance',
    event: 'Research Colloquium & Applied AI Session',
    location: 'Chemnitz, Germany / Hybrid',
    date: '2024',
    type: 'Guest Lecture',
    summary:
      'Presented the architecture and evaluation findings from my Master’s thesis on resolving regulatory ambiguity in export control compliance using graph-grounded RAG.',
    topics: ['Hybrid RAG', 'Knowledge Graphs', 'Explainable AI'],
    slidesUrl: '/research',
    recordingUrl: '/media#youtube-deck',
    accentColor: 'yellow'
  },
  {
    id: 'talk-observability-resilience',
    passCode: 'STAGE-PASS // 02',
    title: 'Designing Telemetry & Automated Diagnostics for Distributed Infrastructure',
    event: 'Platform & Infrastructure Engineering Lightning Talk',
    location: 'Denmark',
    date: '2025',
    type: 'Engineering Tech Talk',
    summary:
      'Shared practical patterns for turning noisy infrastructure alerts into high-signal telemetry dashboards and deterministic automated remediation workflows.',
    topics: ['Observability', 'Infrastructure Monitoring', 'Automation'],
    slidesUrl: '/projects',
    recordingUrl: '/media#podcast-deck',
    accentColor: 'teal'
  },
  {
    id: 'talk-codebase-knowledge-graphs',
    passCode: 'STAGE-PASS // 03',
    title: 'Graph-Backed Code Intelligence: Giving AI Agents Structural Memory',
    event: 'Developer Tooling & AI Engineering Meetup',
    location: 'Nordics / Online',
    date: '2025',
    type: 'Community Meetup',
    summary:
      'Demonstrated how AST-derived dependency graphs allow developer tools and AI assistants to reason over cross-module impact without blowing up token budgets.',
    topics: ['AST Parsing', 'Code Intelligence', 'Agentic Workflows'],
    slidesUrl: '/writing',
    recordingUrl: '/media#youtube-deck',
    accentColor: 'pink'
  }
];

export const SPEAKER_KIT = {
  headline: 'INVITE ARUN TO SPEAK, GUEST ON YOUR PODCAST, OR COLLABORATE',
  formats: [
    'Conference Keynotes & Track Talks (25–45 min)',
    'Podcast Guest Appearances & Live Engineering Panels',
    'University Guest Lectures & Applied AI Workshops',
    'Internal Engineering Tech Talks (Platform, Observability & Knowledge Graphs)'
  ],
  signatureTopics: [
    'Hybrid RAG & Knowledge Graphs in High-Stakes Domains',
    'Observability-First Platform Engineering & Automation',
    'Graph-Backed Code Intelligence & AST Tooling',
    'International Software Engineering Career (India → Germany → Denmark)'
  ],
  shortSpeakerBio:
    'Arun Jose is a Software Engineer at Siemens Energy in Denmark and holds an MSc in Web Engineering from TU Chemnitz, Germany. His work bridges resilient platform engineering, infrastructure observability, and applied AI research in Knowledge Graphs and Hybrid Retrieval-Augmented Generation. Beyond engineering, he shares systems insights through his YouTube channel, podcast, and technical talks.'
};

export interface PodcastAudioTrack {
  id: string;
  code: string;
  title: string;
  category: 'intro-outro' | 'transitions' | 'beds' | 'situations';
  categoryLabel: string;
  situation: string;
  bpm: number;
  musicalKey: string;
  durationLabel: string;
  loopable: boolean;
  accentColor: 'yellow' | 'pink' | 'teal' | 'blue';
  fileUrl: string;
  description: string;
}

export const PODCAST_AUDIO_PACK: PodcastAudioTrack[] = [
  {
    id: 'main-intro-theme',
    code: 'SFX-01',
    title: 'Main Show Intro Theme (1986 Synth Brass)',
    category: 'intro-outro',
    categoryLabel: 'Intro & Outro',
    situation: 'Episode Opening & Cold Open',
    bpm: 118,
    musicalKey: 'C Minor',
    durationLabel: '0:20',
    loopable: false,
    accentColor: 'pink',
    fileUrl: '/podcast-audio/01-main-intro-theme.wav',
    description:
      'Simmons hex tom roll, signature 1986 Juno brass stabs, driving SH-101 synth bass, gated snare groove, and a warm final sustain bar ready for voice drop-in.'
  },
  {
    id: 'outro-credits-groove',
    code: 'SFX-02',
    title: 'Outro & Subscribe Credits Groove',
    category: 'intro-outro',
    categoryLabel: 'Intro & Outro',
    situation: 'Closing CTA & Links',
    bpm: 118,
    musicalKey: 'C Minor',
    durationLabel: '0:22',
    loopable: false,
    accentColor: 'teal',
    fileUrl: '/podcast-audio/02-outro-credits-groove.wav',
    description:
      'Warm reprise of the main intro progression featuring glassy DX7 electric piano arpeggios, mellow Juno pad chords, and a smooth studio fade-out.'
  },
  {
    id: 'segment-transition-bumper',
    code: 'SFX-03',
    title: 'Segment Transition Bumper',
    category: 'transitions',
    categoryLabel: 'Transitions',
    situation: 'In-Between Chapters',
    bpm: 122,
    musicalKey: 'F Major',
    durationLabel: '0:06',
    loopable: false,
    accentColor: 'blue',
    fileUrl: '/podcast-audio/03-segment-transition-bumper.wav',
    description:
      'Neon broadcast whoosh into a Simmons tom cascade and bright DX7 brass chord turnaround to cleanly separate podcast chapters.'
  },
  {
    id: 'quick-stinger-pop',
    code: 'SFX-04',
    title: 'Quick Topic Stinger Pop',
    category: 'transitions',
    categoryLabel: 'Transitions',
    situation: 'Rapid Cuts & Visual Pop-Ups',
    bpm: 126,
    musicalKey: 'C Major',
    durationLabel: '0:03',
    loopable: false,
    accentColor: 'yellow',
    fileUrl: '/podcast-audio/04-quick-stinger-pop.wav',
    description:
      'Punchy 8-bit triad flourish paired with a retro cowbell rimshot pop for fast scene switches, screen graphics, and short-form video reels.'
  },
  {
    id: 'storytelling-bed-loop',
    code: 'SFX-05',
    title: 'Storytelling & Career Narrative Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'Storytelling / Career Log',
    bpm: 96,
    musicalKey: 'Ab Major',
    durationLabel: '0:20 LOOP',
    loopable: true,
    accentColor: 'teal',
    fileUrl: '/podcast-audio/05-storytelling-bed-loop.wav',
    description:
      'Low-passed warm 1986 Juno pads, mellow DX7 keys, and soft muted bass engineered with an open midrange so spoken narration sits clearly on top.'
  },
  {
    id: 'deep-tech-focus-bed',
    code: 'SFX-06',
    title: 'Deep-Tech & Architecture Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'AI / Systems Deep-Dive',
    bpm: 108,
    musicalKey: 'D Minor',
    durationLabel: '0:18 LOOP',
    loopable: true,
    accentColor: 'pink',
    fileUrl: '/podcast-audio/06-deep-tech-focus-bed.wav',
    description:
      'Modular Neo-Brutalist 8th-note arpeggio, steady minimal sub-pulse, and subtle telemetry sonar blips tailored for Knowledge Graph and SRE segments.'
  },
  {
    id: 'eureka-aha-moment',
    code: 'SFX-07',
    title: 'Eureka! Key Insight & Pro-Tip Cue',
    category: 'situations',
    categoryLabel: 'Situations',
    situation: 'Aha! Lesson Highlight',
    bpm: 120,
    musicalKey: 'G Major',
    durationLabel: '0:03.5',
    loopable: false,
    accentColor: 'yellow',
    fileUrl: '/podcast-audio/07-eureka-aha-moment.wav',
    description:
      'Sparkling ascending DX7 FM bell cascade blooming into a warm Gmaj9 Juno synth swell to spotlight pivotal takeaways and advice.'
  },
  {
    id: 'plot-twist-mistake-cue',
    code: 'SFX-08',
    title: 'Plot Twist & Production Incident Cue',
    category: 'situations',
    categoryLabel: 'Situations',
    situation: 'Mistake / Dramatic Twist',
    bpm: 114,
    musicalKey: 'C Minor',
    durationLabel: '0:04',
    loopable: false,
    accentColor: 'pink',
    fileUrl: '/podcast-audio/08-plot-twist-mistake-cue.wav',
    description:
      'Dramatic gated snare impact, diminished synth brass stab, and descending analog bass slide for outage stories or job-search mistakes.'
  },
  {
    id: 'funny-awkward-memphis',
    code: 'SFX-09',
    title: 'Culture Shock Sitcom Bounce',
    category: 'situations',
    categoryLabel: 'Situations',
    situation: 'Funny / Culture Shock Moment',
    bpm: 124,
    musicalKey: 'Bb Major',
    durationLabel: '0:04.5',
    loopable: false,
    accentColor: 'teal',
    fileUrl: '/podcast-audio/09-funny-awkward-memphis.wav',
    description:
      'Playful 1980s slap-synth bassline, cheeky square-wave whistle melody, and double-cowbell bounce for lighthearted culture-shock anecdotes.'
  },
  {
    id: 'coffee-chat-interview-bed',
    code: 'SFX-10',
    title: 'Coffee Chat & Guest Interview Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'Guest Intros / Casual Q&A',
    bpm: 102,
    musicalKey: 'Eb Major',
    durationLabel: '0:19 LOOP',
    loopable: true,
    accentColor: 'blue',
    fileUrl: '/podcast-audio/10-coffee-chat-interview-bed.wav',
    description:
      'Breezy 1986 City-Pop DX7 electric piano chords, warm melodic bass, and light brushed hi-hat shuffle for guest introductions and relaxed chats.'
  },
  {
    id: 'cold-open-hook-teaser',
    code: 'SFX-11',
    title: 'Cold Open Hook & Reel Teaser (Synth Brass)',
    category: 'intro-outro',
    categoryLabel: 'Intro & Outro',
    situation: 'Reels / Tight Episode Hooks',
    bpm: 118,
    musicalKey: 'C Minor',
    durationLabel: '0:12',
    loopable: false,
    accentColor: 'yellow',
    fileUrl: '/podcast-audio/11-cold-open-hook-teaser.wav',
    description:
      'Punchy 12-second distillation of Track 01: Simmons tom roll, signature Cm–Ab–Fm–G Juno brass stabs, SH-101 octave bass, and host voiceover drop-in sustain.'
  },
  {
    id: 'episode-hype-outro-anthem',
    code: 'SFX-12',
    title: 'High-Energy Outro Anthem (Synth Brass)',
    category: 'intro-outro',
    categoryLabel: 'Intro & Outro',
    situation: 'Upbeat Closing CTA & End Screen',
    bpm: 118,
    musicalKey: 'C Minor / Eb Maj',
    durationLabel: '0:20',
    loopable: false,
    accentColor: 'pink',
    fileUrl: '/podcast-audio/12-episode-hype-outro-anthem.wav',
    description:
      'Full-drive closing twin of the main intro theme with soaring arcade harmony melody, SH-101 octave groove, and a final Ebmaj9 bell sustain.'
  },
  {
    id: 'synth-brass-chapter-slam',
    code: 'SFX-13',
    title: 'Synth Brass Chapter Slam Bumper',
    category: 'transitions',
    categoryLabel: 'Transitions',
    situation: 'Major Chapter & Act Switches',
    bpm: 118,
    musicalKey: 'C Minor',
    durationLabel: '0:06',
    loopable: false,
    accentColor: 'teal',
    fileUrl: '/podcast-audio/13-synth-brass-chapter-slam.wav',
    description:
      'Signature Track 01 turnaround: neon whoosh into 5-hit L→R Simmons toms, Cm7–G7 Juno brass bounce, and resonant Cm9 bell finish.'
  },
  {
    id: 'fast-rewind-whoosh-cut',
    code: 'SFX-14',
    title: 'Fast Rewind & Flashback Stinger',
    category: 'transitions',
    categoryLabel: 'Transitions',
    situation: 'Flashbacks & Fast Scene Cuts',
    bpm: 118,
    musicalKey: 'C Minor',
    durationLabel: '0:03',
    loopable: false,
    accentColor: 'blue',
    fileUrl: '/podcast-audio/14-fast-rewind-whoosh-cut.wav',
    description:
      'Tight 3-second reverse-then-forward synth sweep, triple Simmons tom roll, sharp Cm7 brass punch, and DX7 shimmer for instant scene resets.'
  },
  {
    id: 'driving-tech-narrative-bed',
    code: 'SFX-15',
    title: 'Driving 1986 Tech Narrative Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'Upbeat Engineering Storytelling',
    bpm: 118,
    musicalKey: 'C Minor',
    durationLabel: '0:16 LOOP',
    loopable: true,
    accentColor: 'pink',
    fileUrl: '/podcast-audio/15-driving-tech-narrative-bed.wav',
    description:
      'Seamless loop of Track 01’s exact Cm–Ab–Fm–G groove and SH-101 octave bassline low-passed cleanly so energetic voice narration stays crystal clear.'
  },
  {
    id: 'brixo-robotics-lab-bed',
    code: 'SFX-16',
    title: 'BRIXO Robotics & Hardware Lab Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'BRIXO Build Logs & Hardware Demos',
    bpm: 116,
    musicalKey: 'F Minor',
    durationLabel: '0:17 LOOP',
    loopable: true,
    accentColor: 'yellow',
    fileUrl: '/podcast-audio/16-brixo-robotics-lab-bed.wav',
    description:
      'Seamless synthwave pocket for BRIXO robotics episodes pairing an F Minor SH-101 octave bass groove, cowbell pulse, and mechanical DX7 arpeggios.'
  },
  {
    id: 'ai-agent-mission-bed',
    code: 'SFX-17',
    title: 'AI Agent & Code Graph Mission Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'Agentic AI & Architecture Demos',
    bpm: 120,
    musicalKey: 'C Minor',
    durationLabel: '0:16 LOOP',
    loopable: true,
    accentColor: 'teal',
    fileUrl: '/podcast-audio/17-ai-agent-mission-bed.wav',
    description:
      'Seamless cyber-mission synthwave loop built for multi-agent workflows, AST code graphs, and Hybrid RAG walkthroughs.'
  },
  {
    id: 'career-win-level-up-fanfare',
    code: 'SFX-18',
    title: 'Career Win & Level-Up Fanfare',
    category: 'situations',
    categoryLabel: 'Situations',
    situation: 'Job Offer / Shipped Milestone Win',
    bpm: 120,
    musicalKey: 'Eb Major',
    durationLabel: '0:05',
    loopable: false,
    accentColor: 'blue',
    fileUrl: '/podcast-audio/18-career-win-level-up-fanfare.wav',
    description:
      'Triumphant Simmons tom pickup into Ab–Bb–Eb Juno synth brass, soaring arcade fanfare lead, and ascending DX7 chimes.'
  },
  {
    id: 'breaking-news-alert-sting',
    code: 'SFX-19',
    title: 'Breaking AI News & Hot-Take Sting',
    category: 'situations',
    categoryLabel: 'Situations',
    situation: 'Industry News / Bold Opinion Cue',
    bpm: 122,
    musicalKey: 'C Minor',
    durationLabel: '0:04.5',
    loopable: false,
    accentColor: 'pink',
    fileUrl: '/podcast-audio/19-breaking-news-alert-sting.wav',
    description:
      'Urgent 1986 broadcast headline cue with double gated-snare impact, staccato Juno brass cadence, and crisp DX7 newsroom bells.'
  },
  {
    id: 'cliffhanger-suspense-riser',
    code: 'SFX-20',
    title: 'Cliffhanger & Next-Episode Suspense Riser',
    category: 'situations',
    categoryLabel: 'Situations',
    situation: 'Cliffhanger / Next Episode Tease',
    bpm: 118,
    musicalKey: 'C Minor',
    durationLabel: '0:06',
    loopable: false,
    accentColor: 'yellow',
    fileUrl: '/podcast-audio/20-cliffhanger-suspense-riser.wav',
    description:
      'Rising filter whoosh, relentless pulsing SH-101 octave tension, brooding G7sus4 Juno brass build, and dramatic gated-snare stop.'
  },
  {
    id: 'inspiration-sunrise-anthem-bed',
    code: 'SFX-21',
    title: 'Inspiration & Sunrise Anthem Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'Inspiration / Vision & Dreaming Big',
    bpm: 114,
    musicalKey: 'Eb Major',
    durationLabel: '0:17 LOOP',
    loopable: true,
    accentColor: 'yellow',
    fileUrl: '/podcast-audio/21-inspiration-sunrise-anthem-bed.wav',
    description:
      'Uplifting EbMaj7 Juno-106 swells, Track-01 SH-101 octave bass, ascending DX7 shimmer bells, and a warm inspiring arcade melody lift.'
  },
  {
    id: 'motivation-unstoppable-drive-bed',
    code: 'SFX-22',
    title: 'Motivation & Unstoppable Drive Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'Motivation / Discipline & Momentum',
    bpm: 122,
    musicalKey: 'C Minor / Eb Maj',
    durationLabel: '0:16 LOOP',
    loopable: true,
    accentColor: 'pink',
    fileUrl: '/podcast-audio/22-motivation-unstoppable-drive-bed.wav',
    description:
      'Relentless 8th-note SH-101 octave drive, punchy Juno brass stabs, LinnDrum montage pocket, and a Simmons tom turnaround for grit stories.'
  },
  {
    id: 'curiosity-mystery-discovery-bed',
    code: 'SFX-23',
    title: 'Curiosity & Discovery Mystery Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'Curiosity / "How Does That Work?"',
    bpm: 112,
    musicalKey: 'C Dorian',
    durationLabel: '0:17 LOOP',
    loopable: true,
    accentColor: 'teal',
    fileUrl: '/podcast-audio/23-curiosity-mystery-discovery-bed.wav',
    description:
      'Airy C-Dorian Juno pads paired with inquisitive syncopated DX7 FM plucks and a bouncy SH-101 pocket built for rabbit-hole deep dives.'
  },
  {
    id: 'wonder-curiosity-spark-cue',
    code: 'SFX-24',
    title: 'Wonder & Curiosity Spark Cue',
    category: 'situations',
    categoryLabel: 'Situations',
    situation: 'Curiosity Spark / Mind-Blown Reveal',
    bpm: 118,
    musicalKey: 'C Minor / Eb Maj',
    durationLabel: '0:05',
    loopable: false,
    accentColor: 'blue',
    fileUrl: '/podcast-audio/24-wonder-curiosity-spark-cue.wav',
    description:
      'Rising filter whoosh and Simmons tom pickup blooming from Cm9 into EbMaj9 with a sparkling upward DX7 bell cascade for surprising insights.'
  },
  {
    id: 'honest-reflection-heart-bed',
    code: 'SFX-25',
    title: 'Honest Reflection & Real Talk Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'Deep Reflection / Honest Real Talk',
    bpm: 104,
    musicalKey: 'C Minor',
    durationLabel: '0:18 LOOP',
    loopable: true,
    accentColor: 'blue',
    fileUrl: '/podcast-audio/25-honest-reflection-heart-bed.wav',
    description:
      'Slow cinematic Juno-106 pads, deep sustained SH-101 sub-bass, gentle DX7 electric piano chimes, and a soft half-time pulse for candid talks.'
  },
  {
    id: 'motivation-bold-challenge-cue',
    code: 'SFX-26',
    title: 'Bold Challenge & Pep-Talk CTA Cue',
    category: 'situations',
    categoryLabel: 'Situations',
    situation: 'Bold Challenge / Listener Pep-Talk',
    bpm: 122,
    musicalKey: 'C Minor / Eb Maj',
    durationLabel: '0:04.5',
    loopable: false,
    accentColor: 'yellow',
    fileUrl: '/podcast-audio/26-motivation-bold-challenge-cue.wav',
    description:
      'Snappy Simmons tom cascade launching into a climbing Cm7–Ab–Bb–EbMaj9 Juno brass progression and summit chimes for inspiring listener challenges.'
  },
  {
    id: 'modern80s-inspiration-anthem',
    code: 'SFX-27',
    title: 'Modern 80s Inspiration Synthwave Anthem',
    category: 'intro-outro',
    categoryLabel: 'Intro & Outro',
    situation: 'Modern 80s Inspiration / Vision Reel',
    bpm: 120,
    musicalKey: 'Eb Major',
    durationLabel: '0:20',
    loopable: false,
    accentColor: 'yellow',
    fileUrl: '/podcast-audio/27-modern80s-inspiration-anthem.wav',
    description:
      'Nu-Synthwave 1980s Memphis anthem featuring a rising stereo supersaw swell, sidechain-pumping EbMaj7 drop, wide 80s clap/snare, and soaring lead melody.'
  },
  {
    id: 'modern80s-inspiration-bed-loop',
    code: 'SFX-28',
    title: 'Modern 80s Inspiration Voiceover Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'Modern 80s Inspiration Voiceover',
    bpm: 116,
    musicalKey: 'Eb Major',
    durationLabel: '0:17 LOOP',
    loopable: true,
    accentColor: 'teal',
    fileUrl: '/podcast-audio/28-modern80s-inspiration-bed-loop.wav',
    description:
      'Seamless breathing Synthwave bed with warm low-passed supersaw pads, silky sidechained sub-bass, and sparkling L/R plucks mixed cleanly under narration.'
  },
  {
    id: 'modern80s-motivation-anthem',
    code: 'SFX-29',
    title: 'Modern 80s Motivation & Drive Anthem',
    category: 'intro-outro',
    categoryLabel: 'Intro & Outro',
    situation: 'Modern 80s Motivation / High-Drive Intro',
    bpm: 124,
    musicalKey: 'C Minor / Eb Maj',
    durationLabel: '0:19',
    loopable: false,
    accentColor: 'pink',
    fileUrl: '/podcast-audio/29-modern80s-motivation-anthem.wav',
    description:
      'High-octane modern 1980s Synthwave theme pairing a filtered sub-bass buildup with sidechain-pumping supersaw brass, 4-on-the-floor punch, and heroic hook.'
  },
  {
    id: 'modern80s-motivation-bed-loop',
    code: 'SFX-30',
    title: 'Modern 80s Motivation & Momentum Bed',
    category: 'beds',
    categoryLabel: 'Voiceover Beds',
    situation: 'Modern 80s Motivation & Momentum Talk',
    bpm: 124,
    musicalKey: 'C Minor / Eb Maj',
    durationLabel: '0:15 LOOP',
    loopable: true,
    accentColor: 'blue',
    fileUrl: '/podcast-audio/30-modern80s-motivation-bed-loop.wav',
    description:
      'Seamless Nu-Synthwave momentum pocket with tight 8th-note sub-bass, low-passed pumping supersaw chords, and a Simmons tom loop turnaround.'
  }
];



