/* ==========================================================================
   Supratik Bhowal — site script
   --------------------------------------------------------------------------
   EDIT HERE: everything you'll want to update lives in the DATA section
   (links, publications, experience, projects, stack, landscape).
   The rest of the file renders it. No build step, no framework.
   ========================================================================== */

/* =========================== DATA ======================================= */

const SITE = {
  name: "Supratik Bhowal",
  version: "ver. w26",          // bump when you ship a big change
  showWriting: false,            // set true once your first post is live
  links: {
    // Leave a value as "" to hide it everywhere (nav, hero, footer).
    email:      "supratikbhowal23@gmail.com",
    cv:         "assets/Supratik_Bhowal_CV.pdf",
    scholar:    "https://scholar.google.com/citations?user=iEx-s8YAAAAJ&hl=en",
    github:     "https://github.com/SupratikB23",
    linkedin:   "https://www.linkedin.com/in/supratik-bhowal-b58906319/",
    orcid:      "",   // e.g. "https://orcid.org/0000-0000-0000-0000"
    kaggle:     "https://www.kaggle.com/supratikbhowal",
    leetcode:   "https://leetcode.com/u/Supratik23/",
    letterboxd: "https://boxd.it/c3Err",
    x:          "",   // e.g. "https://x.com/yourname"
  },
};

/* Order + labels for the "Elsewhere" list in the footer */
const ELSEWHERE = [
  ["scholar", "Google Scholar", "Citations & papers"],
  ["github", "GitHub", "Code, mostly Python"],
  ["linkedin", "LinkedIn", "The formal version"],
  ["orcid", "ORCID", "Persistent researcher ID"],
  ["kaggle", "Kaggle", "Notebooks & competitions"],
  ["leetcode", "LeetCode", "Keeping DSA sharp"],
  ["letterboxd", "Letterboxd", "What I watch when not training models"],
  ["x", "X / Twitter", "Occasional thoughts"],
];

/* Landscape clusters (colours come from CSS variables) */
const CLUSTERS = {
  interp:  { name: "Interpretability",          color: "--c-interp" },
  safety:  { name: "Safety & Alignment",         color: "--c-safety" },
  vision:  { name: "Vision & Language",          color: "--c-vision" },
  sciml:   { name: "Scientific ML",              color: "--c-sciml" },
  explore: { name: "Exploring",                  color: "--c-explore" },
  dl:      { name: "Deep Learning",              color: "--muted" },
};

/* Publications. status: "accepted" | "preprint" | "review" | "prep" | "sprint" */
const PUBS = [
  {
    id: "P1", status: "preprint", topic: "interp", year: 2026,
    title: "Position, Not Provenance: Separating Reasoning Mediation from Sycophancy in Medical Vision-Language Models",
    authors: "Bhowal, S., Basu, S., Mahanta, A. G., Chowdhury, A. P.",
    venue: "arXiv:2607.27304",
    tldr: "Does chain-of-thought in medical VLMs (LLaVA-Med, MedGemma) actually drive the answer, or is it decorative? A perturbation-based causal-mediation pipeline on VQA-RAD.",
    links: [["arXiv", "https://arxiv.org/abs/2607.27304"]],
  },
  {
    id: "P2", status: "accepted", topic: "vision", year: 2026,
    title: "A Formally Verified Autonomous Driving System for Indian Right-Hand Driving in CARLA",
    authors: "Gope, S., Bhowal, S., Gangopadhyay, A., Roy, A., Bakshi, A., Chandra, S.",
    venue: "IEEE IPTA 2026",
    tldr: "A full driving stack for Indian traffic: eight-state FSM planner, LiDAR–Radar fusion, A* routing with B-spline lane changes. 77.8% route completion, 4.4× CARLA's BehaviourAgent over 30 routes in 3 towns.",
    links: [],
  },
  {
    id: "P3", status: "preprint", topic: "safety", year: 2026,
    title: "How Elicitation Shapes Model Preferences: A Study of Small Language Models",
    authors: "Basu, S., Guha Majumdar, S., Gir Mahanta, A., Bhowal, S.",
    venue: "SSRN preprint, Sep 2026",
    tldr: "When we ask a model what it prefers, are we measuring a preference or the way we asked? Qwen2.5-3B, Gemma-2-2B and Llama-3.2-3B were tested on 190 value-laden outcome pairs with three pairwise protocols and a rating scale. The protocols disagree sharply (cross-method kappa as low as 0.02), so an elicited preference should be read as conditional on how it was asked.",
    links: [["SSRN", "https://dx.doi.org/10.2139/ssrn.7522419"]],
  },
  {
    id: "P4", status: "preprint", topic: "safety", year: 2026,
    title: "Compute-for-Evaluation: A Budget-Neutral Path to an Operational AI Safety Institute in India",
    authors: "Bhowal, S.",
    venue: "SSRN preprint, Nov 2026",
    tldr: "India subsidises 38,000 to 45,000 GPUs under the IndiaAI Mission but does not yet test the models they train. Three mechanisms using assets India already controls (a 0.5% GPU-hour reserve for evaluation, evaluation as a condition of grants, and a staffing set-aside) fund a 45-person AI Safety Institute without new money or a new law.",
    links: [["SSRN", "https://dx.doi.org/10.2139/ssrn.7697620"]],
  },
  {
    id: "S1", status: "sprint", topic: "safety", year: 2026,
    title: "Pessimistic, Not Sycophantic: Auditing Open-Weight Models' Forecasts of Real Personal Outcomes",
    authors: "Bhowal, S. · Team Singularity",
    venue: "Apart Research · AI x Epistemics Sprint, Nov 2026",
    tldr: "LLM advice about your life rests on an implicit forecast. Checked against what actually happened in Reddit follow-ups, Gemma 4, Qwen3.6 and gpt-oss-120b all forecast worse than a base rate (Brier 0.39–0.42 vs 0.23). The error is general pessimism, not flattery of the narrator.",
    links: [
      ["Project page", "https://apartresearch.com/sprints/projects/pessimistic-not-sycophantic-auditing-openweight-models-forecasts-of-real-personal-outcomes-x68zpga618"],
      ["Report", "https://pys8vc40ox3z7qxp.public.blob.vercel-storage.com/submissions/ai-x-epistemics-research-sprint-2026-11-13-to-2026-11-15/AI_x_Epistemics___Research_Sprint-il5NSWsYWnDpMw778QwJ80Re8WjCeK.pdf"],
      ["Code", "https://github.com/SupratikB23/hindsight-sycophancy"],
    ],
  },
  {
    id: "S2", status: "sprint", topic: "safety", year: 2026,
    title: "Who Carries the Cartel? LLM Price Collusion Survives Agent Replacement Through Inherited Price History",
    authors: "Bhowal, S. · Team Singularity",
    venue: "Apart Research · AI Collusion Sprint, Oct 2026",
    tldr: "Does tacit collusion between LLM pricing agents survive swapping one agent out? In a pre-registered market experiment, a fresh Qwen2.5-7B that inherits the price history keeps the cartel in 6/6 runs. A forced price-cut audit finds almost no punishment: the cartel is carried by the transcript, not enforced.",
    links: [
      ["Project page", "https://apartresearch.com/sprints/projects/who-carries-the-cartel-llm-price-collusion-survives-agent-replacement-through-inherited-price-history-ccfs"],
      ["Report", "https://pys8vc40ox3z7qxp.public.blob.vercel-storage.com/submissions/ai-collusion-research-sprint-2026-10-23-to-2026-10-25/Who-Carries-the-Cartel-6WMxPWPqYM43skOqFKvDWHTPqlT7TD.pdf"],
      ["Code", "https://github.com/SupratikB23/LLM-Cartel-Succession"],
    ],
  },
  {
    id: "S3", status: "sprint", topic: "safety", year: 2026,
    title: "Reliability Without Validity: Diagnosing Instrument Failure in LLM Preference Elicitation",
    authors: "Co-authored · Digital Minds Research Sprint",
    venue: "Apart Research · Digital Minds Sprint",
    tldr: "Are LLM “preferences” real, or artifacts of how we ask? Forced-choice, reasoned-choice and rating-scale protocols across two GPT-OSS models: reliability is model-dependent, and refusals hide different safety-relevant items per model.",
    links: [["Project page", "https://apartresearch.com/project/reliability-without-validity-diagnosing-instrument-failure-in-llm-preference-elicitation-au32"]],
  },
  {
    id: "P5", status: "review", topic: "safety", year: 2026,
    title: "AI Governance in Higher Education: Ethics, Policy, Assessment Integrity, and Human Capability – A Critical Literature Review",
    authors: "Bhowal, S., Gope, S., Mallik, B. B., Majumdar, S., Sengar, S. S.",
    venue: "Artificial Intelligence Review (Springer)",
    tldr: "A critical review of how universities are governing AI: ethics, policy, assessment integrity and what it does to human capability.",
    links: [],
  },
  {
    id: "P6", status: "prep", topic: "interp", year: 2026,
    title: "Do Circuits Survive Compression? A Null-Model Audit of Circuit Stability Under Quantization and Pruning",
    authors: "Bhowal, S., Gope, S.",
    venue: "Manuscript in preparation",
    tldr: "Do learned circuits, not just representations, survive quantization and pruning? Circuit drift is benchmarked against a frozen, matched-magnitude noise distribution.",
    links: [],
  },
  {
    id: "P7", status: "prep", topic: "vision", year: 2026,
    title: "Boundary-Aware JEPA: Parameter-Efficient Histology Instance Segmentation with Frozen Pathology Foundation Models",
    authors: "Bhowal, S.",
    venue: "Manuscript in preparation",
    tldr: "Adapting a frozen Phikon-v2 with DoRA and self-supervised boundary signals. Evaluated on GlaS, PanNuke and CoNSeP.",
    links: [],
  },
  {
    id: "P8", status: "prep", topic: "dl", year: 2026,
    title: "Frequency-Aware Multi-Scale Deep Learning with Conditional WGAN-GP Augmentation for EEG Motor-Intent Decoding",
    authors: "Gangopadhyay, A., Bhowal, S., Gope, S.",
    venue: "Manuscript in preparation",
    tldr: "Multi-scale, frequency-aware models for decoding motor intent from EEG, with conditional WGAN-GP augmentation.",
    links: [],
  },
];

const STATUS = {
  accepted: { label: "Accepted",       group: "Published & accepted" },
  preprint: { label: "Preprint",       group: "Published & accepted" },
  sprint:   { label: "Research sprint", group: "Research sprints & reports" },
  review:   { label: "Under review",   group: "Under review" },
  prep:     { label: "In preparation", group: "In preparation" },
};

/* Experience. To add a role, copy one object and edit it.
   Groups render in this order; entries render in the order written. */
const EXPERIENCE = [
  {
    key: "research", title: "Research", note: "labs, fellowships, supervised work",
    items: [
      {
        id: "mercial", org: "Mercial AI Safety", role: "Research Fellow",
        when: "Nov 2026 – Present", where: "Remote", current: true,
        desc: "Researching ‘Agentic Reasoning vs Whole-Trace Monitorability’.",
        sup: ["Sudhiksha Kandavel Rajan", "https://www.linkedin.com/in/sudhiksha-kandavel-rajan/"], supLabel: "Facilitated by",
      },
      {
        id: "genai", org: "IEM GenAI Centre of Excellence", role: "Research Co-Lead",
        when: "Aug 2026 – Present", where: "Kolkata", current: true,
        desc: "Leading two research groups, setting project direction and reviewing research output across teams.",
        bullets: [
          "Why do linear probes and SAE features disagree on a quantized Gemma-2-2B? A geometric signal-to-perturbation account.",
          "A null-model audit of whether learned circuits survive quantization and pruning.",
        ],
        refs: ["P6"],
      },
      {
        id: "bluedot", org: "BlueDot Impact", role: "Technical AI Safety Fellow",
        when: "Sep 2026 – Oct 2026", where: "Remote",
        desc: "Selected fellow building applied depth in alignment, evaluations, mechanistic interpretability, AI control and scalable oversight.",
      },
      {
        id: "smcs", org: "IEEE SMCS, Kalyani Government Engineering College", role: "Summer Research Intern",
        when: "May 2026 – Aug 2026", where: "Kalyani",
        sup: ["Prof. Animesh Hazra", "https://scholar.google.com/citations?user=VvGKI1gAAAAJ&hl=en"],
        desc: "Boundary-Aware JEPA: adapting a frozen Phikon-v2 pathology foundation model with DoRA and self-supervised boundary signals for parameter-efficient histology instance segmentation (GlaS, PanNuke, CoNSeP).",
        refs: ["P7"],
      },
      {
        id: "mandi", org: "IEM × IIT Mandi Chapter", role: "HCI Research Intern",
        when: "Jul 2025 – Jun 2026", where: "Kolkata",
        sup: ["Dr. Mousumi Laha", "https://scholar.google.com/citations?user=1xS0FG4AAAAJ&hl=en"],
        desc: "Human-computer interaction research on new interfaces and robot training. Built ML/DL models for real-time EEG signal processing and prediction.",
        refs: ["P8"],
      },
      {
        id: "ceds", org: "IEM Centre of Excellence for Data Science", role: "Winter Research Intern",
        when: "Jan 2026 – Feb 2026", where: "Kolkata",
        sup: ["Dr. Subhadip Chandra", "https://scholar.google.com/citations?user=QDWpBFsAAAAJ&hl=en"],
        desc: "A complete autonomous-driving stack for Indian traffic: eight-state FSM behaviour planner, LiDAR–Radar fusion, PID / Pure Pursuit control, A* routing with B-spline lane changes – 77.8% route completion, 4.4× CARLA's BehaviourAgent.",
        refs: ["P2"],
      },
      {
        id: "embs", org: "IEEE Engineering in Medicine & Biology Society", role: "Student Research Intern",
        when: "Jun 2025 – Jul 2025", where: "Pune",
        sup: ["Prof. Sneha Deshmukh", "https://scholar.google.com/citations?user=K_htQGAAAAAJ&hl=en"],
        desc: "Built and benchmarked CNN-BiLSTM and Transformer models for real-time epileptic seizure detection and prediction from EEG.",
        refs: ["J:epilepsy"],
      },
    ],
  },
  {
    key: "industry", title: "Industry", note: "shipping AI for real users",
    items: [
      {
        id: "glot", org: "Glot Labs (prev. VALSEA)", role: "ML Engineer Intern",
        when: "Nov 2026 – Present", where: "Remote", current: true,
        desc: "Working on speech AI. Glot Labs is building an OpenRouter for speech, across 120+ languages and accents, including speakers who switch languages mid-sentence. I work on the speech ML side, researching a novel language-identification (LID) layer that detects the spoken language more accurately, especially in code-switched speech.",
      },
      {
        id: "sara", org: "SARACA", role: "Software Intern",
        when: "Nov 2026 – Present", where: "Remote", current: true,
        desc: "Part of the team building SARACA's internal tools, which are currently in development. I work on the software that supports the firm's day-to-day operations.",
      },
      {
        id: "rouge", org: "Rouge International & Rouge Ventures", role: "Associate Intern, AI Unit Lead",
        when: "May 2026 – Nov 2026", where: "Hong Kong · Remote",
        desc: "Built and deployed AI automation across the VC firm, from research automation to lead sourcing. I also ran internal training so teams could build their own lightweight tools.",
      },
      {
        id: "asvix", org: "Asvix", role: "AI Development Intern",
        when: "Apr 2026 – Sep 2026", where: "Remote",
        desc: "Engineered DigiLab, a domain-specific media LLM chatbot for SOJNMS & IGNOU. I built the RAG, PDF-parsing and knowledge-retrieval components and tuned generation for domain-specific accuracy. Storage runs on Pinecone and Neo4j, with indexing and retrieval tuned for context quality. DigiLab is live and open to use.",
        live: ["Try DigiLab live", "https://digilab.medialit.in/"],
      },
      {
        id: "nirvana", org: "Media Nirvana", role: "AI Intern",
        when: "Jan 2026 – Jun 2026", where: "Hyderabad",
        desc: "End-to-end AI infrastructure for startup clients: site redesigns, custom CRM and WhatsApp bots, lead capture and outreach automation. Built BrandSCOPE.",
        refs: ["J:brandscope"],
      },
    ],
  },
  {
    key: "oss", title: "Open source", note: "contributions in the open", compact: true,
    items: [
      {
        id: "hacktober", org: "Hacktoberfest 2025", role: "Contributor",
        when: "Oct 2025 – Nov 2025", where: "Remote",
        desc: "Three merged pull requests across two organisations' projects.",
      },
      {
        id: "arcade", org: "Google Cloud Arcade Facilitator Program", role: "Participant",
        when: "Jan 2025 – Jun 2025", where: "Remote",
        desc: "Completed Google Cloud Skills Boost labs in a gamified, cohort-based cloud-learning program.",
      },
      {
        id: "swoc", org: "Social Winter of Code", role: "Contributor",
        when: "Jan 2025 – Mar 2025", where: "Remote",
        desc: "Resolved front-end and back-end issues across open-source projects.",
      },
    ],
  },
];

/* Projects */
const PROJECTS = [
  {
    id: "harmony", featured: true, title: "HarmonyRL",
    desc: "Symbolic music (MIDI) generation: supervised pre-training, RL fine-tuning with harmonic and rhythmic reward shaping, then diffusion-based post-processing for expressive timing.",
    stack: ["PyTorch", "Hugging Face", "RL", "Librosa", "SciPy"],
    links: [["GitHub", "https://github.com/SupratikB23/HarmonyRL"]],
  },
  {
    id: "latent", featured: true, title: "Latent Tongue Probe",
    desc: "A mechanistic interpretability side project. Bengali and Hindi name the father's and mother's side of “uncle”, English does not. I probe BLOOM's residual stream for that direction, ablate it and measure what breaks in each language. Uncle: falsified. Aunt: a Bengali-specific effect in BLOOM-1b7.",
    stack: ["Linear probes", "Ablation", "BLOOM", "PyTorch", "Indic NLP"],
    links: [["GitHub", "https://github.com/SupratikB23/Latent-Tongue-Probe"]],
  },
  {
    id: "brandscope", featured: true, title: "BrandSCOPE",
    desc: "An automated content engine: extracts a brand's DNA, tracks live industry news, builds an SEO/AEO/GEO brief and writes the article in the brand's own voice. It runs daily, with no human in the loop.",
    stack: ["Python", "LangChain", "JavaScript", "OpenAI API"],
    links: [["GitHub", "https://github.com/SupratikB23/BrandSCOPE"]],
  },
  {
    id: "hindsight", featured: true, title: "Hindsight Sycophancy",
    desc: "Code for my Apart sprint paper, Pessimistic, Not Sycophantic. Three open-weight models forecast the real outcomes of Reddit advice posts from the original post alone. All three score worse than a base rate, and their error is pessimism, not flattery.",
    stack: ["Python", "vLLM", "Modal", "LLM evals", "Forecasting"],
    links: [["GitHub", "https://github.com/SupratikB23/hindsight-sycophancy"], ["Paper", "publications.html#S1"]],
  },
  {
    id: "campaign", featured: true, title: "AI Campaign Manager",
    desc: "Pulls a brand's visual DNA from any website and generates on-brand static ad creatives automatically.",
    stack: ["JavaScript", "React", "Gemini Vision", "Hugging Face"],
    links: [["GitHub", "https://github.com/SupratikB23/AI-Campaign-Manager"]],
  },
  {
    id: "epilepsy", featured: true, title: "Epilepsy Prediction & Detection",
    desc: "CNN-BiLSTM and Transformer models for seizure prediction and detection on EEG.",
    stack: ["TensorFlow", "Keras", "SciPy"],
    links: [["GitHub", "https://github.com/SupratikB23/Epilepsy-Prediction-and-Detection"]],
  },
  {
    id: "hr", featured: true, title: "Agentic HR Operations Assistant",
    desc: "Answers HR policy questions over a FAISS-indexed retrieval layer, and parses free-text requests into structured, executable HR actions.",
    stack: ["Python", "RAG", "FAISS", "PyTorch", "NLP"],
    links: [["GitHub", "https://github.com/SupratikB23/Agentic-HR-Operations-Assistant"]],
  },
];

const STACK = [
  ["Languages", ["Python", "C++", "Java", "MATLAB", "SQL", "Objective-C"]],
  ["ML / DL", ["PyTorch", "JAX", "TensorFlow", "Keras", "scikit-learn", "Hugging Face Transformers", "OpenCV"]],
  ["LLMs & Agents", ["LangChain", "LangGraph", "RAG", "FAISS", "Pinecone", "Neo4j", "Ollama"]],
  ["Infra & Tools", ["FastAPI", "Git", "Weights & Biases", "GCP", "MySQL", "Jupyter", "LaTeX"]],
];

/* Research landscape.
   refs: "P6" → publication, "X:genai" → experience, "J:hr" → project, or [label, url, kind] */
const NODES = [
  { id: "mi", label: "Mechanistic Interpretability", c: "interp", hub: true, r: 30,
    desc: "My main direction. Reverse-engineering what networks actually compute, and then stress-testing whether those explanations survive.",
    refs: ["P6", "P1", "J:latent", "X:genai", "X:bluedot"] },
  { id: "sae", label: "SAEs & Linear Probes", c: "interp", r: 15,
    desc: "Two of the standard instruments for reading model internals. When they disagree, which one is lying, and why?",
    refs: ["X:genai"] },
  { id: "circuits", label: "Circuit Stability", c: "interp", r: 15,
    desc: "Whether a discovered circuit is a property of the model's function or an accident of its exact weights.",
    refs: ["P6"] },
  { id: "compress", label: "Quantization & Pruning", c: "interp", r: 13,
    desc: "Compression as a natural stress test for interpretability claims: what should stay the same, and what actually does.",
    refs: ["P6", "X:genai"] },
  { id: "cot", label: "CoT Faithfulness", c: "interp", r: 14,
    desc: "Is the written reasoning the cause of the answer, or a story told after it? Measured with causal mediation.",
    refs: ["P1"] },

  { id: "safety", label: "AI Safety", c: "safety", hub: true, r: 24,
    desc: "Making sure what we learn about models turns into evidence people can act on before deployment.",
    refs: ["X:bluedot", "S1", "S2", "S3", "P3", "P4", "P5"] },
  { id: "align", label: "AI Alignment", c: "safety", r: 18,
    desc: "Getting models to do what we meant, and having ways to check. Control and scalable oversight from the BlueDot curriculum.",
    refs: ["X:bluedot"] },
  { id: "llmeval", label: "LLM Evaluation", c: "safety", r: 18,
    desc: "Measuring what models actually do, not what they say they do, and checking that the measuring instrument itself is reliable. This is where evals meet interpretability.",
    refs: ["P3", "S1", "S3", "P1", "J:hindsight"] },
  { id: "gov", label: "AI Governance", c: "safety", r: 12,
    desc: "Policy, ethics and assessment integrity: how institutions are adapting to capable models, and how a country can actually test the models it funds.",
    refs: ["P4", "P5"] },

  { id: "cv", label: "Computer Vision", c: "vision", hub: true, r: 24,
    desc: "Where most of my applied work lives, from driving stacks to pathology slides to vision-language models.",
    refs: ["P2", "P7", "P1", "X:smcs", "X:ceds"] },
  { id: "vlm", label: "Medical VLMs", c: "vision", r: 14,
    desc: "Vision-language models in clinical QA, where an unfaithful explanation is a real risk.",
    refs: ["P1"] },
  { id: "histo", label: "Image Segmentation", c: "vision", r: 14,
    desc: "Splitting images into meaningful regions and instances. My current work applies frozen foundation models with boundary-aware self-supervision to histopathology slides.",
    refs: ["P7", "X:smcs"] },
  { id: "nlp", label: "NLP", c: "vision", r: 13,
    desc: "The language side of my engineering work: retrieval-augmented systems, document parsing and turning free text into actions.",
    refs: ["J:hr", "X:asvix", "J:brandscope"] },
  { id: "ad", label: "Autonomous Driving", c: "vision", r: 14,
    desc: "Perception, planning and control for right-hand Indian traffic in CARLA.",
    refs: ["P2", "X:ceds"] },

  { id: "sciml", label: "Scientific ML", c: "sciml", hub: true, r: 20,
    desc: "Machine learning for scientific problems: models that respect the structure of the physics underneath. I've been working on a review of the area.",
    refs: [] },
  { id: "mas", label: "Multi-Agent Systems", c: "explore", r: 16, explore: true,
    desc: "How agents coordinate, and how they fail together, including colluding when nobody told them to. An early sprint on LLM cartels, alongside the agentic systems I build in industry.",
    refs: ["S2", "X:asvix"] },
];

const EDGES = [
  ["mi", "sae"], ["mi", "circuits"], ["mi", "cot"], ["sae", "compress"], ["circuits", "compress"], ["sae", "circuits"],
  ["safety", "align"], ["safety", "gov"], ["align", "llmeval"],
  ["cv", "vlm"], ["cv", "histo"], ["cv", "ad"],
  // bridges between domains
  ["mi", "safety", "bridge"], ["cot", "vlm", "bridge"], ["cot", "safety", "bridge"],
  ["align", "mas", "bridge"], ["cv", "sciml", "bridge"], ["mi", "sciml", "bridge"],
  ["llmeval", "safety"], ["llmeval", "mi"], ["llmeval", "cot", "bridge"],
  ["nlp", "vlm"], ["nlp", "cv"], ["nlp", "mas", "bridge"],
];

/* ========================= HELPERS ====================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const ext = (url) => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
const L = SITE.links;
const ROOT = window.SITE_ROOT || "";
const u = (p) => (/^(https?:|mailto:|#)/.test(p) ? p : ROOT + p);
const PAGE = document.body.dataset.page || "home";
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function boldMe(authors) {
  return esc(authors).replace(/Bhowal, S\./g, "<b>Bhowal, S.</b>");
}

function resolveRef(r) {
  if (Array.isArray(r)) return { kind: r[2] || "Link", title: r[0], href: r[1] };
  if (r.startsWith("X:")) {
    for (const g of EXPERIENCE) {
      const x = g.items.find((i) => i.id === r.slice(2));
      if (x) return { kind: g.title === "Industry" ? "Industry" : "Role", title: `${x.role}, ${x.org}`, href: u(`index.html#xp-${x.id}`) };
    }
  }
  if (r.startsWith("J:")) {
    const p = PROJECTS.find((i) => i.id === r.slice(2));
    if (p) return { kind: "Project", title: p.title, href: u(`projects.html#${p.id}`) };
  }
  const p = PUBS.find((i) => i.id === r);
  if (p) return { kind: `${p.id} · ${STATUS[p.status].label}`, title: p.title, href: u(`publications.html#${p.id}`) };
  return null;
}

/* ========================= THEME ======================================== */

function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch (e) {}
  window.dispatchEvent(new Event("themechange"));
}
const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';

/* ========================= NAV ========================================== */

function renderNav() {
  const items = [
    ["home", "index.html", "Home"],
    ["publications", "publications.html", "Publications"],
    ["projects", "projects.html", "Projects"],
    SITE.showWriting && ["writing", "writing.html", "Writing"],
    ["now", "now.html", "Now"],
  ].filter(Boolean);
  const nav = document.createElement("header");
  nav.className = "nav";
  nav.innerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <div class="wrap">
      <a class="brand" href="${u("index.html")}" aria-label="Supratik Bhowal, home">Supratik<b>.</b></a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav-links">menu</button>
      <ul class="nav-links" id="nav-links">
        ${items.map(([k, href, t]) => `<li><a href="${u(href)}"${k === PAGE ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}
        ${L.cv ? `<li><a class="ext" href="${u(L.cv)}" target="_blank" rel="noopener">CV</a></li>` : ""}
        <li><button class="theme-btn" aria-label="Toggle light and dark theme"></button></li>
      </ul>
    </div>`;
  document.body.prepend(nav);

  const btn = $(".theme-btn", nav);
  const paint = () => (btn.innerHTML = document.documentElement.dataset.theme === "dark" ? ICON_SUN : ICON_MOON);
  paint();
  btn.addEventListener("click", () => { setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); paint(); });

  const menu = $(".menu-btn", nav);
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
    menu.textContent = open ? "close" : "menu";
  });

  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ========================= RENDERERS ==================================== */

function renderHeroLinks(el) {
  const items = [
    L.cv && `<a class="chip solid" href="${u(L.cv)}" target="_blank" rel="noopener">CV <span class="arr">↓</span></a>`,
    L.scholar && `<a class="chip" href="${L.scholar}"${ext(L.scholar)}>Scholar <span class="arr">↗</span></a>`,
    L.github && `<a class="chip" href="${L.github}"${ext(L.github)}>GitHub <span class="arr">↗</span></a>`,
    L.linkedin && `<a class="chip" href="${L.linkedin}"${ext(L.linkedin)}>LinkedIn <span class="arr">↗</span></a>`,
    L.orcid && `<a class="chip" href="${L.orcid}"${ext(L.orcid)}>ORCID <span class="arr">↗</span></a>`,
    L.email && `<a class="chip" href="mailto:${L.email}">Email <span class="arr">→</span></a>`,
  ].filter(Boolean);
  el.innerHTML = items.join("");
}

function pubHTML(p) {
  const st = STATUS[p.status];
  const cl = CLUSTERS[p.topic];
  const links = p.links.map(([t, u]) => `<a href="${u}"${ext(u)}>${esc(t)} →</a>`).join("");
  const href = p.links[0] ? p.links[0][1] : null;
  return `
  <li class="pub reveal" id="${p.id}" data-topic="${p.topic}">
    <div class="pid">${p.id}</div>
    <div>
      <h3>${href ? `<a href="${href}"${ext(href)}>${esc(p.title)}</a>` : esc(p.title)}</h3>
      <p class="authors">${boldMe(p.authors)}</p>
      <p class="tldr">${esc(p.tldr)}</p>
      <div class="meta">
        <span class="status ${p.status === "preprint" ? "accepted" : p.status}">${st.label}</span>
        <span class="venue">${esc(p.venue)}</span>
        <span class="topic"><i style="background:var(${cl.color})"></i>${cl.name}</span>
        ${links ? `<span class="links">${links}</span>` : ""}
      </div>
    </div>
  </li>`;
}

/* Hide everything after the first few items behind a "Show N more" button */
function showMore(el, extra, noun) {
  if (!extra.length) return;
  extra.forEach((e) => (e.hidden = true));
  const b = document.createElement("button");
  b.className = "show-more";
  b.setAttribute("aria-expanded", "false");
  const closed = `Show ${extra.length} more ${noun} <span aria-hidden="true">↓</span>`;
  b.innerHTML = closed;
  b.addEventListener("click", () => {
    const open = b.getAttribute("aria-expanded") !== "true";
    extra.forEach((e) => { e.hidden = !open; if (open) e.classList.add("in"); });
    b.setAttribute("aria-expanded", open);
    b.innerHTML = open ? `Show fewer <span aria-hidden="true">↑</span>` : closed;
    if (!open) el.scrollIntoView({ block: "start" });
  });
  el.appendChild(b);
}

function renderPubs(el) {
  const limit = +el.dataset.limit || 0;
  if (limit) {
    const ids = (el.dataset.ids || "").split(",").filter(Boolean);
    const first = ids.length ? ids.map((id) => PUBS.find((p) => p.id === id)) : PUBS.slice(0, limit);
    const list = [...first, ...PUBS.filter((p) => !first.includes(p))];
    el.innerHTML = `<ul class="pubs">${list.map(pubHTML).join("")}</ul>`;
    showMore(el, $$(".pub", el).slice(limit), "publications");
    return;
  }
  // full page: grouped by status, with topic filters
  const topics = [...new Set(PUBS.map((p) => p.topic))];
  const groups = [...new Set(Object.values(STATUS).map((s) => s.group))];
  el.innerHTML = `
    <div class="filters" role="group" aria-label="Filter by topic">
      <button aria-pressed="true" data-f="all">All</button>
      ${topics.map((t) => `<button aria-pressed="false" data-f="${t}"><i style="background:var(${CLUSTERS[t].color})"></i>${CLUSTERS[t].name}</button>`).join("")}
    </div>
    ${groups.map((g) => {
      const list = PUBS.filter((p) => STATUS[p.status].group === g);
      if (!list.length) return "";
      return `<div class="pub-block" data-group="${g}"><div class="pub-group"><span>${g}</span>${list.length}</div><ul class="pubs">${list.map(pubHTML).join("")}</ul></div>`;
    }).join("")}`;
  $$(".filters button", el).forEach((b) =>
    b.addEventListener("click", () => {
      $$(".filters button", el).forEach((x) => x.setAttribute("aria-pressed", x === b));
      const f = b.dataset.f;
      $$(".pub", el).forEach((p) => (p.hidden = f !== "all" && p.dataset.topic !== f));
      $$(".pub-block", el).forEach((blk) => (blk.hidden = !$$(".pub", blk).some((p) => !p.hidden)));
    })
  );
}

function renderExperience(el) {
  el.innerHTML = EXPERIENCE.map((g) => `
    <div class="xp-group reveal">
      <div class="split">
        <div class="side"><h3>${g.title}</h3><p>${g.note}</p></div>
        <ul class="xp">
          ${g.compact ? `<li class="xp-line">${g.items.map((x) => `<span id="xp-${x.id}"><span class="org">${esc(x.org)}</span> <span class="when">${x.when}</span></span>`).join('<span class="sep">/</span>')}</li>` : g.items.map((x) => {
            const refs = (x.refs || []).map(resolveRef).filter(Boolean);
            return `
            <li id="xp-${x.id}">
              <div class="org">${esc(x.org)}${x.current ? '<span class="now-badge">● now</span>' : ""}</div>
              <div class="when">${x.when}</div>
              <div class="role">${esc(x.role)}</div>
              <div class="where">${esc(x.where)}</div>
              ${x.desc ? `<div class="desc">${esc(x.desc)}${x.bullets ? `<ul>${x.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}</div>` : ""}
              ${x.live ? `<div class="live"><a class="link" href="${x.live[1]}" target="_blank" rel="noopener">${esc(x.live[0])} ↗</a></div>` : ""}
              ${x.sup ? `<div class="sup">${x.supLabel || "Supervised by"} <a class="link" href="${x.sup[1]}" target="_blank" rel="noopener">${esc(x.sup[0])}</a></div>` : ""}
              ${refs.length ? `<div class="refs">${refs.map((r) => `<a href="${r.href}" title="${esc(r.title)}">${esc(r.kind.split(" · ")[0] === "Project" ? r.title : r.kind.split(" · ")[0])} →</a>`).join("")}</div>` : ""}
            </li>`;
          }).join("")}
        </ul>
      </div>
    </div>`).join("");
}

function projectCard(p, i) {
  return `
  <article class="project reveal" id="${p.id}">
    <div class="idx"><span>${String(i + 1).padStart(2, "0")}</span></div>
    <h3><a href="${p.links[0][1]}" target="_blank" rel="noopener">${esc(p.title)}</a></h3>
    <p>${esc(p.desc)}</p>
    <div class="stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
    ${p.links.length > 1 ? `<div class="plinks">${p.links.map(([t, href]) => `<a href="${u(href)}"${ext(href)}>${t} ${/^https?:/.test(href) ? "↗" : "→"}</a>`).join("")}</div>` : ""}
  </article>`;
}

function renderProjects(el) {
  const mode = el.dataset.mode || "featured";
  if (mode === "earlier") {
    el.innerHTML = `<ul class="earlier">${PROJECTS.filter((p) => !p.featured).map((p) => `
      <li id="${p.id}" class="reveal"><div><span class="t">${esc(p.title)}</span><span class="d">${esc(p.desc)}</span></div>
      <span class="l">${p.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join("")}</span></li>`).join("")}</ul>`;
    return;
  }
  const limit = +el.dataset.limit || 0;
  if (limit) {
    // home: featured first, the rest behind "show more"
    const list = [...PROJECTS.filter((p) => p.featured), ...PROJECTS.filter((p) => !p.featured)];
    el.innerHTML = `<div class="projects">${list.map(projectCard).join("")}</div>`;
    showMore(el, $$(".project", el).slice(limit), "projects");
    return;
  }
  el.innerHTML = `<div class="projects">${PROJECTS.map(projectCard).join("")}</div>`;
}

function renderStack(el) {
  el.innerHTML = `<div class="stack-grid">${STACK.map(([h, items]) => `
    <div class="reveal"><h3>${h}</h3><p>${items.map((s) => `<span>${esc(s)}</span>`).join("")}</p></div>`).join("")}</div>`;
}

/* ========================= LANDSCAPE ==================================== */

function Landscape(host) {
  const canvas = document.createElement("canvas");
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Research landscape: a map of research topics. Same-coloured nodes share a domain. Dashed nodes are directions I'm exploring. Use the topic list below or click a node for details.");
  host.appendChild(canvas);

  const legend = document.createElement("div");
  legend.className = "ls-legend";
  legend.innerHTML = ["interp", "safety", "vision", "sciml"].map((k) => `<span><i style="background:var(${CLUSTERS[k].color})"></i>${CLUSTERS[k].name}</span>`).join("")
    + `<span><i class="dash"></i>Exploring</span>`;
  host.appendChild(legend);

  const hint = document.createElement("div");
  hint.className = "ls-hint";
  hint.innerHTML = `<span class="ls-chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 7.5-6.2 1.7L10 18.5z" fill="currentColor"/></svg>${matchMedia("(pointer: coarse)").matches ? "Tap" : "Click"} any node</span><span class="ls-hint-txt">to see the papers and roles behind it. <b>Drag</b> to rearrange.</span>`;
  host.appendChild(hint);
  // shine the hint once, the first time the map scrolls into view
  if (!reduceMotion && "IntersectionObserver" in window) {
    const once = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      once.disconnect();
      setTimeout(() => hint.classList.add("shine"), 450);
    }, { threshold: 0.55 });
    once.observe(host);
  }

  const panel = document.createElement("aside");
  panel.className = "ls-panel";
  panel.setAttribute("aria-live", "polite");
  host.appendChild(panel);

  // accessible list of topics (visually hidden)
  const sr = document.createElement("ul");
  sr.className = "sr-only";
  sr.innerHTML = NODES.map((n) => `<li><button data-id="${n.id}">${esc(n.label)}</button></li>`).join("");
  host.appendChild(sr);
  sr.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) select(byId[b.dataset.id]); });

  const ANCHOR = { interp: [0.40, 0.34], safety: [0.76, 0.30], vision: [0.18, 0.58], sciml: [0.50, 0.80], explore: [0.84, 0.76] };
  const byId = {};
  let W = 0, H = 0, dpr = 1;
  const nodes = NODES.map((n, i) => {
    const o = { ...n, x: 0, y: 0, vx: 0, vy: 0, phase: i * 1.7 };
    byId[n.id] = o;
    return o;
  });
  const edges = EDGES.map(([a, b, kind]) => ({ a: byId[a], b: byId[b], bridge: kind === "bridge" }));
  const neighbors = {};
  nodes.forEach((n) => (neighbors[n.id] = new Set()));
  edges.forEach((e) => { neighbors[e.a.id].add(e.b.id); neighbors[e.b.id].add(e.a.id); });

  let colors = {};
  const readColors = () => {
    colors = { ink: cssVar("--ink"), muted: cssVar("--muted"), paper: cssVar("--paper"), rule: cssVar("--rule") };
    Object.keys(CLUSTERS).forEach((k) => (colors[k] = cssVar(CLUSTERS[k].color)));
  };
  readColors();
  addEventListener("themechange", () => { readColors(); draw(); });

  function resize() {
    const r = canvas.getBoundingClientRect();
    const first = !W;
    const sx = W ? r.width / W : 1, sy = H ? r.height / H : 1;
    W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    if (first) {
      // deterministic start, so the map settles the same way on every visit
      nodes.forEach((n, i) => {
        const [ax, ay] = ANCHOR[n.c];
        const ang = i * 2.39996;
        n.x = ax * W + Math.cos(ang) * (n.hub ? 0 : 70);
        n.y = ay * H + Math.sin(ang) * (n.hub ? 0 : 55);
      });
    } else {
      nodes.forEach((n) => { n.x *= sx; n.y *= sy; });
    }
    alpha = Math.max(alpha, 0.5);
  }

  let alpha = 1, hover = null, selected = null, drag = null, t0 = performance.now();
  const scale = () => Math.min(1, Math.max(0.62, W / 900));

  // rough bounding box of a node with its label (label sits below the circle)
  function box(n, s) {
    const lw = n.label.length * (n.hub ? 8.6 : 6.6) * s + 8;
    const r = n.r * s;
    const h = r * 2 + 6 + (n.hub ? 22 : 15) * s;
    return { w: Math.max(r * 2, lw), h, cy: h / 2 - r };
  }

  function step() {
    const s = scale();
    // repulsion
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        let dx = b.x - a.x, dy = b.y - a.y;
        let d2 = dx * dx + dy * dy || 0.01;
        const d = Math.sqrt(d2);
        const f = (4200 * s * s) / d2;
        const ux = dx / d, uy = dy / d;
        a.vx -= ux * f * alpha; a.vy -= uy * f * alpha;
        b.vx += ux * f * alpha; b.vy += uy * f * alpha;
        // box collision: node + its label underneath
        const ba = box(a, s), bb = box(b, s);
        const cy = (b.y + bb.cy) - (a.y + ba.cy);
        const ox = (ba.w + bb.w) / 2 + 10 - Math.abs(dx);
        const oy = (ba.h + bb.h) / 2 + 6 - Math.abs(cy);
        if (ox > 0 && oy > 0) {
          if (ox < oy * 1.6) { const p = ox * 0.32 * Math.sign(dx || 1); a.vx -= p; b.vx += p; }
          else { const p = oy * 0.32 * Math.sign(cy || 1); a.vy -= p; b.vy += p; }
        }
      }
    }
    // springs
    edges.forEach((e) => {
      const rest = (e.bridge ? 190 : 105) * s;
      const dx = e.b.x - e.a.x, dy = e.b.y - e.a.y;
      const d = Math.hypot(dx, dy) || 0.01;
      const f = (d - rest) * (e.bridge ? 0.004 : 0.02) * alpha;
      e.a.vx += (dx / d) * f; e.a.vy += (dy / d) * f;
      e.b.vx -= (dx / d) * f; e.b.vy -= (dy / d) * f;
    });
    // anchors + bounds
    nodes.forEach((n) => {
      const [ax, ay] = ANCHOR[n.c];
      n.vx += (ax * W - n.x) * 0.006 * alpha;
      n.vy += (ay * H - n.y) * 0.006 * alpha;
      if (n === drag) { n.vx = n.vy = 0; return; }
      n.vx *= 0.82; n.vy *= 0.82;
      n.x += n.vx; n.y += n.vy;
      const pad = n.r * s + 12;
      n.x = Math.max(pad, Math.min(W - pad, n.x));
      n.y = Math.max(pad + 46, Math.min(H - pad - 54, n.y));
      const hw = box(n, s).w / 2 + 8;
      n.x = Math.max(hw, Math.min(W - hw, n.x));
    });
    alpha = Math.max(alpha * 0.985, 0.012);
  }

  // gentle idle drift (render-only offset)
  const pos = (n, t) => {
    if (reduceMotion || n === drag) return [n.x, n.y];
    return [n.x + Math.sin(t / 2600 + n.phase) * 2.2, n.y + Math.cos(t / 3100 + n.phase) * 2.2];
  };

  function draw(t = performance.now()) {
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const s = scale();
    const focus = selected || hover;
    const lit = (n) => !focus || n === focus || neighbors[focus.id].has(n.id);

    edges.forEach((e) => {
      const [ax, ay] = pos(e.a, t), [bx, by] = pos(e.b, t);
      const on = focus && (e.a === focus || e.b === focus);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      // slight curve for bridges
      if (e.bridge) {
        const mx = (ax + bx) / 2 + (by - ay) * 0.12, my = (ay + by) / 2 - (bx - ax) * 0.12;
        ctx.quadraticCurveTo(mx, my, bx, by);
        ctx.setLineDash([3, 5]);
        ctx.lineDashOffset = reduceMotion ? 0 : -t / 70; // dashes drift along the bridge
      } else {
        ctx.lineTo(bx, by);
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = on ? colors[focus.c] : colors.ink;
      ctx.globalAlpha = on ? 0.85 : focus ? 0.06 : e.bridge ? 0.22 : 0.28;
      ctx.lineWidth = on ? 1.6 : 1;
      ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.lineDashOffset = 0;

    // live signal: a small comet travels along every edge, so the map feels alive
    if (!reduceMotion) {
      edges.forEach((e, i) => {
        const [ax, ay] = pos(e.a, t), [bx, by] = pos(e.b, t);
        const mx = (ax + bx) / 2 + (by - ay) * 0.12, my = (ay + by) / 2 - (bx - ax) * 0.12;
        const at = (u) => e.bridge
          ? [(1 - u) ** 2 * ax + 2 * (1 - u) * u * mx + u * u * bx, (1 - u) ** 2 * ay + 2 * (1 - u) * u * my + u * u * by]
          : [ax + (bx - ax) * u, ay + (by - ay) * u];
        const period = (e.bridge ? 5200 : 3400) + (i % 5) * 450;
        const u0 = ((t + i * 977) % period) / period;
        const on = focus && (e.a === focus || e.b === focus);
        const dim = focus && !on ? 0.12 : 1;
        ctx.fillStyle = colors[e.a.c];
        for (let k = 0; k < 4; k++) {
          const u = u0 - k * 0.025;
          if (u < 0) break;
          const [x, y] = at(u);
          ctx.globalAlpha = (0.85 - k * 0.2) * dim;
          ctx.beginPath(); ctx.arc(x, y, (2.2 - k * 0.4) * Math.max(0.8, s), 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
    }

    nodes.forEach((n) => {
      const [x, y] = pos(n, t);
      const r = n.r * s;
      const col = colors[n.c];
      ctx.globalAlpha = lit(n) ? 1 : 0.18;
      // halo
      if (n === focus) {
        ctx.beginPath(); ctx.arc(x, y, r + 9, 0, Math.PI * 2);
        ctx.fillStyle = col; ctx.globalAlpha = 0.14; ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      if (n.explore) {
        ctx.fillStyle = colors.paper; ctx.fill();
        ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6; ctx.strokeStyle = col; ctx.stroke(); ctx.setLineDash([]);
      } else {
        ctx.fillStyle = col;
        ctx.globalAlpha *= n.hub ? 0.95 : 0.78;
        ctx.fill();
        ctx.globalAlpha = lit(n) ? 1 : 0.18;
        ctx.lineWidth = 1.5; ctx.strokeStyle = colors.paper; ctx.stroke();
      }
      // label
      ctx.globalAlpha = lit(n) ? 1 : 0.25;
      ctx.fillStyle = colors.ink;
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      if (n.hub) {
        ctx.font = `italic ${Math.round(19 * s + 3)}px "Instrument Serif", Georgia, serif`;
      } else {
        ctx.font = `${Math.round(10.5 * s + 1.5)}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = n === focus ? colors.ink : colors.muted;
        if (lit(n) && focus) ctx.fillStyle = colors.ink;
      }
      ctx.fillText(n.label, x, y + r + 6);
    });
    ctx.globalAlpha = 1;
  }

  function loop(t) {
    if (alpha > 0.013 || drag) step();
    draw(t);
    if (visible) raf = requestAnimationFrame(loop);
  }

  // ---- interaction ----
  function hit(mx, my) {
    const s = scale(), t = performance.now();
    let best = null, bd = Infinity;
    nodes.forEach((n) => {
      const [x, y] = pos(n, t);
      const d = Math.hypot(mx - x, my - y);
      if (d < n.r * s + 8 && d < bd) { best = n; bd = d; }
    });
    return best;
  }
  const local = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  let downAt = null;

  canvas.addEventListener("pointerdown", (e) => {
    const [mx, my] = local(e);
    const n = hit(mx, my);
    downAt = [mx, my, n];
    if (n && e.pointerType !== "touch") { drag = n; canvas.setPointerCapture(e.pointerId); canvas.classList.add("dragging"); }
  });
  canvas.addEventListener("pointermove", (e) => {
    const [mx, my] = local(e);
    if (drag) {
      drag.x = mx; drag.y = my; alpha = Math.max(alpha, 0.3);
      if (reduceMotion) draw();
      return;
    }
    const n = hit(mx, my);
    if (n !== hover) { hover = n; canvas.classList.toggle("pointer", !!n); if (reduceMotion) draw(); }
  });
  canvas.addEventListener("pointerleave", () => { if (!drag) { hover = null; if (reduceMotion) draw(); } });
  const end = (e) => {
    const [mx, my] = local(e);
    const moved = downAt && Math.hypot(mx - downAt[0], my - downAt[1]) > 4;
    if (downAt && !moved) select(downAt[2] || null);
    drag = null; downAt = null; canvas.classList.remove("dragging");
  };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", () => { drag = null; downAt = null; canvas.classList.remove("dragging"); });

  // keyboard: arrows cycle nodes, Enter opens, Esc closes
  let kIndex = -1;
  canvas.addEventListener("keydown", (e) => {
    if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      kIndex = (kIndex + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : nodes.length - 1)) % nodes.length;
      hover = nodes[kIndex]; draw();
    } else if (e.key === "Enter" && hover) { select(hover); }
    else if (e.key === "Escape") { select(null); }
  });

  function select(n) {
    selected = n;
    if (!n) { panel.classList.remove("open"); draw(); return; }
    const cl = CLUSTERS[n.c];
    const refs = (n.refs || []).map(resolveRef).filter(Boolean);
    const nb = [...neighbors[n.id]].map((id) => byId[id]);
    panel.innerHTML = `
      <button class="close" aria-label="Close">×</button>
      <span class="tag" style="color:var(${cl.color})"><i style="background:var(${cl.color})"></i>${n.explore ? "Exploring" : cl.name}</span>
      <h3>${esc(n.label)}</h3>
      <p>${esc(n.desc)}</p>
      ${refs.length ? `<h4>Related work</h4><ul>${refs.map((r) => `<li><span class="k">${esc(r.kind)}</span><a href="${r.href}">${esc(r.title)}</a></li>`).join("")}</ul>`
        : `<h4>Related work</h4><p class="muted" style="font-size:13.5px">${n.explore ? "Nothing public yet. This is where I'm reading." : "Work in progress, nothing public yet."} Happy to talk about it: <a href="mailto:${L.email}">say hi</a>.</p>`}
      ${nb.length ? `<h4 style="margin-top:16px">Connected to</h4><div class="neighbors">${nb.map((m) => `<button data-id="${m.id}">${esc(m.label)}</button>`).join("")}</div>` : ""}`;
    panel.classList.add("open");
    $(".close", panel).addEventListener("click", () => { select(null); canvas.focus(); });
    $$(".neighbors button", panel).forEach((b) => b.addEventListener("click", () => select(byId[b.dataset.id])));
    draw();
  }
  addEventListener("keydown", (e) => { if (e.key === "Escape" && selected) select(null); });

  // run only when visible
  let raf = 0, visible = false;
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible) raf = requestAnimationFrame(loop);
  }).observe(canvas);
  new ResizeObserver(() => { resize(); draw(); }).observe(canvas);

  resize();
  // pre-settle so it doesn't explode on first view
  for (let i = 0; i < 260; i++) step();
  alpha = 0.08;
  draw();
  if (document.fonts) document.fonts.ready.then(() => draw());

  // open a node from the URL hash, e.g. publications.html#topic-mi
  const m = location.hash.match(/^#topic-(\w+)/);
  if (m && byId[m[1]]) select(byId[m[1]]);
}

/* ========================= FOOTER ======================================= */

function renderFooter() {
  const here = [
    ["home", "index.html", "Home", "Start here: who I am, in one scroll"],
    ["publications", "publications.html", "Publications", "Papers, preprints and manuscripts"],
    ["projects", "projects.html", "Projects", "Things I've built and shipped"],
    SITE.showWriting && ["writing", "writing.html", "Writing", "Notes and longer essays"],
    L.cv && ["cv", L.cv, "CV", "The one-page version, as a PDF"],
  ].filter(Boolean);
  const meta = [
    ["about", "index.html#about", "About", "The longer introduction"],
    ["now", "now.html", "Now", "What I'm focused on this month"],
    ["links", "now.html#links", "Links", "Places on the web I keep returning to"],
  ];
  const elsewhere = ELSEWHERE.filter(([k]) => L[k]);
  const pageName = { home: "Home", publications: "Publications", projects: "Projects", writing: "Writing", now: "Now" }[PAGE] || "Home";

  const f = document.createElement("footer");
  f.className = "footer";
  f.innerHTML = `
    <canvas class="footer-art" aria-hidden="true"></canvas>
    <div class="wrap">
      <div class="footer-top">
        <span class="here">✷ You are here · ${pageName}</span>
        <span class="ver">${SITE.version}</span>
      </div>
      <div class="footer-cols">
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:${L.email}">${L.email}</a><span class="desc">Research collaborations, internships, or just a good paper to share.</span></li>
            <li><button class="copy-btn" data-copy-email style="padding:7px 12px;margin-top:4px">Copy email</button></li>
          </ul>
        </div>
        <div>
          <h4>You are here</h4>
          <ul class="here-list">${here.map(([k, h, t, d]) => `<li><a href="${u(h)}"${k === PAGE ? ' aria-current="page"' : ""}${k === "cv" ? ' target="_blank" rel="noopener"' : ""}>${t}</a><span class="desc">${d}</span></li>`).join("")}</ul>
        </div>
        <div>
          <h4>Meta</h4>
          <ul>${meta.map(([k, h, t, d]) => `<li><a href="${u(h)}">${t}</a><span class="desc">${d}</span></li>`).join("")}</ul>
        </div>
        <div>
          <h4>Elsewhere</h4>
          <ul>${elsewhere.map(([k, t, d]) => `<li><a href="${L[k]}" target="_blank" rel="noopener me">${t} ↗</a><span class="desc">${d}</span></li>`).join("")}</ul>
        </div>
      </div>
      <div class="footer-sign">
        <div class="big" aria-hidden="true">Supratik <em>B.</em></div>
        <div class="small">
          <div>© ${new Date().getFullYear()} Supratik Bhowal</div>
          <div>Kolkata, IN · <span data-clock>--:--</span> IST</div>
          <div>Hand-written HTML, CSS &amp; a little JS</div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(f);
  footerArt($(".footer-art", f));
}

/* Footer: a toy digit classifier you can poke at — a nod to interpretability.
   A handwritten-style digit goes in on the left, signals flow layer by layer,
   and the network's "reading" of it forms on the right with a prediction.
   Hover a neuron to steer it; click to ablate it; double-click to reset.
   Steering and ablation visibly deform the output and can flip the prediction.
   (Illustrative only: the wiring is random, not a trained model.) */
function footerArt(canvas) {
  let W = 0, H = 0, dpr = 1, raf = 0, visible = false;
  let cols = [], edges = [], pulses = [], probe = null, nextSpark = 0, nextDigit = 0, last = 0;
  let L = {}; // layout
  const colors = {};
  const read = () => {
    ["ink", "muted", "accent", "rule", "paper-2"].forEach((k) => (colors[k] = cssVar("--" + k)));
    ["interp", "safety", "vision"].forEach((k) => (colors[k] = cssVar(CLUSTERS[k].color)));
  };
  read();
  addEventListener("themechange", () => { read(); draw(performance.now()); });

  const readout = document.createElement("div");
  readout.className = "footer-readout";
  readout.setAttribute("aria-hidden", "true");
  canvas.after(readout);

  // ---- digits ----
  const G = 16;
  const DIGITS = [2, 7, 3, 8, 1, 4, 9, 5, 6, 0];
  const CONFUSE = { 0: 6, 1: 7, 2: 7, 3: 8, 4: 9, 5: 6, 6: 5, 7: 1, 8: 3, 9: 4 };
  const glyphs = {};
  function glyph(d) {
    if (glyphs[d]) return glyphs[d];
    const c = document.createElement("canvas");
    c.width = c.height = G;
    const g = c.getContext("2d");
    g.fillStyle = "#000";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `italic ${G + 3}px "Instrument Serif", Georgia, serif`;
    g.fillText(String(d), G / 2 + 0.5, G / 2 + 1.5);
    const px = g.getImageData(0, 0, G, G).data;
    const out = new Float32Array(G * G);
    for (let i = 0; i < G * G; i++) out[i] = Math.min(1, (px[i * 4 + 3] / 255) * 1.35);
    return (glyphs[d] = out);
  }
  if (document.fonts) document.fonts.ready.then(() => { for (const k in glyphs) delete glyphs[k]; });
  const sample = (img, x, y) => {
    const i = Math.round(x), j = Math.round(y);
    return i < 0 || j < 0 || i >= G || j >= G ? 0 : img[j * G + i];
  };
  let di = 0, digit = DIGITS[0], formed = 0.1, steer = 0, digitT = 0;

  // ---- wiring (seeded so it's the same on every visit) ----
  let seed = 23;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  function build() {
    seed = 23;
    const cell = W < 640 ? 3 : W < 1100 ? 4 : 5;
    const img = cell * G;
    const pad = Math.max(18, W * 0.035), top = 40, bot = 30;
    const midY = top + (H - top - bot) / 2;
    L = { cell, img, inX: pad, outX: W - pad - img, imgY: midY - img / 2, top, bot, midY };
    const x0 = L.inX + img + Math.max(28, W * 0.04), x1 = L.outX - Math.max(28, W * 0.04);
    const n = Math.max(4, Math.min(11, Math.round((x1 - x0) / 105) + 1));
    cols = [];
    for (let c = 0; c < n; c++) {
      const io = c === 0 || c === n - 1;
      const count = io ? 3 : 4 + Math.round(rnd() * 2);
      const span = io ? (H - top - bot) * 0.42 : H - top - bot; // inputs/outputs sit closer together
      const x = x0 + (c * (x1 - x0)) / (n - 1);
      const hue = c < n / 3 ? "vision" : c < (2 * n) / 3 ? "interp" : "safety";
      const col = [];
      for (let i = 0; i < count; i++) {
        const y = midY - span / 2 + ((i + 0.5) * span) / count + (io ? 0 : (rnd() - 0.5) * 8);
        col.push({ c, i, x, y, a: 0, cool: 0, abl: false, hue, out: [] });
      }
      cols.push(col);
    }
    edges = [];
    for (let c = 0; c < n - 1; c++) {
      cols[c].forEach((a) => {
        const targets = [...cols[c + 1]].sort(() => rnd() - 0.5).slice(0, 2 + Math.round(rnd()));
        targets.forEach((b) => { const e = { a, b, w: 0.35 + rnd() * 0.65, heat: 0 }; a.out.push(e); edges.push(e); });
      });
    }
    pulses = []; probe = null;
  }

  const allNodes = () => cols.flat();
  const ablated = () => allNodes().filter((n) => n.abl).length;

  function fire(node) {
    if (node.abl || node.cool > 0) return;
    node.a = 1; node.cool = 650;
    if (node.c === cols.length - 1) formed = Math.min(1, formed + 0.45);
    node.out.forEach((e) => {
      if (pulses.length < 260 && Math.random() < 0.45 + e.w * 0.5) pulses.push({ e, p: 0, v: 1 / (800 + (1 - e.w) * 550) });
    });
  }

  function newDigit(t) {
    di = (di + 1) % DIGITS.length; digit = DIGITS[di]; formed = 0.06; digitT = t;
    cols[0].forEach((n, k) => setTimeout(() => fire(n), k * 140));
    nextDigit = t + 5200;
  }

  function step(dt, t) {
    if (!cols.length) return;
    if (!reduceMotion) {
      if (t > nextDigit) newDigit(t);
      if (t > nextSpark) { fire(cols[0][Math.floor(Math.random() * cols[0].length)]); nextSpark = t + 1000 + Math.random() * 1200; }
    }
    for (let k = pulses.length - 1; k >= 0; k--) {
      const p = pulses[k];
      p.p += p.v * dt;
      p.e.heat = Math.min(1, p.e.heat + 0.06);
      if (p.p >= 1) {
        const b = p.e.b; pulses.splice(k, 1);
        if (b.abl) continue;
        b.a = Math.min(1, b.a + p.e.w * 0.75);
        if (b.a > 0.55) fire(b);
      }
    }
    const decay = Math.exp(-dt / 900);
    allNodes().forEach((n) => { n.a *= decay; n.cool -= dt; });
    edges.forEach((e) => (e.heat *= Math.exp(-dt / 750)));
    formed = Math.max(0.12, formed * Math.exp(-dt / 16000));
    // the reading builds up as the signal crosses the network (unless every output is ablated)
    if (cols[cols.length - 1].some((n) => !n.abl)) formed = Math.max(formed, Math.min(1, (t - digitT - 600) / 2600));
    steer += ((probe && !probe.abl ? 1 : 0) - steer) * Math.min(1, dt / 250);
  }

  // how damaged is the computation? ablations hurt more the closer they are to the output
  function damage() {
    let d = steer * 0.22;
    allNodes().forEach((n) => { if (n.abl) d += 0.05 + 0.05 * (n.c / (cols.length - 1)); });
    // dead outputs hurt a lot
    const deadOut = cols[cols.length - 1].filter((n) => n.abl).length;
    return Math.min(1, d + deadOut * 0.1);
  }

  function drawDigit(ctx, x0, y0, fn, color) {
    const c = L.cell;
    ctx.fillStyle = color;
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      const v = fn(i, j);
      if (v < 0.04) continue;
      ctx.globalAlpha = Math.min(1, v);
      ctx.fillRect(x0 + i * c + 0.5, y0 + j * c + 0.5, c - 1, c - 1);
    }
    ctx.globalAlpha = 1;
  }
  function frame(ctx, x, y, label) {
    ctx.globalAlpha = 1; ctx.strokeStyle = colors.rule; ctx.lineWidth = 1;
    ctx.strokeRect(x - 4.5, y - 4.5, L.img + 9, L.img + 9);
    ctx.fillStyle = colors.muted; ctx.font = `10.5px "JetBrains Mono", ui-monospace, monospace`;
    ctx.textAlign = "left"; ctx.textBaseline = "bottom";
    ctx.fillText(label, x - 4, y - 8);
  }

  function draw(t) {
    if (!W || !cols.length) return;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const dmg = damage();
    const mix = Math.max(0, Math.min(1, (dmg - 0.3) * 1.7));
    const alt = CONFUSE[digit];
    const tt = reduceMotion ? 0 : t / 380;

    // --- input image + wires into the first layer
    const gIn = glyph(digit);
    frame(ctx, L.inX, L.imgY, "input");
    drawDigit(ctx, L.inX, L.imgY, (i, j) => gIn[j * G + i], colors.vision);
    ctx.strokeStyle = colors.ink;
    cols[0].forEach((n) => {
      ctx.globalAlpha = 0.1 + n.a * 0.4;
      ctx.beginPath(); ctx.moveTo(L.inX + L.img + 5, L.midY); ctx.lineTo(n.x, n.y); ctx.stroke();
    });
    cols[cols.length - 1].forEach((n) => {
      ctx.globalAlpha = n.abl ? 0.04 : 0.1 + n.a * 0.4;
      ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(L.outX - 5, L.midY); ctx.stroke();
    });

    // --- edges, pulses, neurons
    edges.forEach((e) => {
      const hot = e.heat > 0.04 && !e.a.abl;
      ctx.beginPath(); ctx.moveTo(e.a.x, e.a.y); ctx.lineTo(e.b.x, e.b.y);
      ctx.strokeStyle = hot ? colors[e.b.hue] : colors.ink;
      ctx.globalAlpha = e.a.abl || e.b.abl ? 0.03 : 0.06 + e.w * 0.06 + e.heat * 0.55;
      ctx.lineWidth = hot ? 1 + e.heat : 1;
      ctx.stroke();
    });
    ctx.lineWidth = 1;
    pulses.forEach((p) => {
      const x = p.e.a.x + (p.e.b.x - p.e.a.x) * p.p, y = p.e.a.y + (p.e.b.y - p.e.a.y) * p.p;
      ctx.globalAlpha = 0.9;
      ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = colors[p.e.b.hue]; ctx.fill();
    });
    allNodes().forEach((n) => {
      const r = 3.2 + n.a * 3.4;
      if (n.abl) {
        ctx.globalAlpha = 0.9; ctx.strokeStyle = colors.accent; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(n.x - 4, n.y - 4); ctx.lineTo(n.x + 4, n.y + 4);
        ctx.moveTo(n.x + 4, n.y - 4); ctx.lineTo(n.x - 4, n.y + 4); ctx.stroke();
        ctx.lineWidth = 1;
        return;
      }
      if (n.a > 0.15) {
        ctx.globalAlpha = n.a * 0.18;
        ctx.beginPath(); ctx.arc(n.x, n.y, r + 7, 0, Math.PI * 2);
        ctx.fillStyle = colors[n.hue]; ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = colors["paper-2"]; ctx.fill();
      ctx.globalAlpha = 0.25 + n.a * 0.75;
      ctx.fillStyle = colors[n.hue]; ctx.fill();
      ctx.globalAlpha = 0.5; ctx.strokeStyle = colors[n.hue]; ctx.stroke();
    });
    if (probe) {
      ctx.globalAlpha = 1; ctx.setLineDash([2, 3]);
      ctx.beginPath(); ctx.arc(probe.x, probe.y, 12, 0, Math.PI * 2);
      ctx.strokeStyle = colors.ink; ctx.stroke(); ctx.setLineDash([]);
    }

    // --- output: the network's reading of the digit, deformed by steering / ablation
    const gAlt = glyph(alt);
    frame(ctx, L.outX, L.imgY, "output");
    const fseed = Math.floor(tt * 2);
    drawDigit(ctx, L.outX, L.imgY, (i, j) => {
      const u = i + Math.sin(j * 0.8 + tt) * dmg * 2.4;
      const v = j + Math.cos(i * 0.7 + tt * 1.3) * dmg * 1.7;
      let val = sample(gIn, u, v) * (1 - mix) + sample(gAlt, i + Math.sin(tt + j) * dmg, j) * mix;
      const h = Math.sin((i * 12.99 + j * 78.23 + fseed * 37.7)) * 43758.5453 % 1;
      if (Math.abs(h) < dmg * 0.22) val = val * 0.25 + dmg * 0.35;
      return val * (0.3 + 0.7 * formed);
    }, colors.safety);

    // prediction
    const pred = mix > 0.5 ? alt : digit;
    const conf = pred === digit ? 0.55 + 0.43 * (1 - dmg) * (1 - mix) : 0.45 + 0.5 * mix;
    ctx.globalAlpha = 1; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.font = `10.5px "JetBrains Mono", ui-monospace, monospace`;
    ctx.fillStyle = colors.muted;
    ctx.fillText("pred", L.outX - 4, L.imgY + L.img + 9);
    ctx.fillStyle = pred === digit ? colors.ink : colors.accent;
    ctx.font = `500 10.5px "JetBrains Mono", ui-monospace, monospace`;
    ctx.fillText(formed < 0.16 ? "…" : `${pred} · ${conf.toFixed(2)}`, L.outX + 30, L.imgY + L.img + 9);
    ctx.fillStyle = colors.muted; ctx.font = `10.5px "JetBrains Mono", ui-monospace, monospace`;
    ctx.fillText(`true ${digit}`, L.inX - 4, L.imgY + L.img + 9);

    paintReadout(dmg, pred);
  }

  let lastText = "";
  function paintReadout(dmg, pred) {
    const abl = ablated();
    const left = probe
      ? `${probe.abl ? "ablated" : "steering"} · layer <b>${probe.c}</b> · neuron <b>${probe.i}</b> · act <b>${probe.a.toFixed(2)}</b>`
      : `fig. 2 · a toy digit network. <b>hover</b> to steer a neuron, <b>click</b> to ablate it`;
    const right = `${abl ? `<span class="abl">${abl} ablated</span> · double-click to reset · ` : ""}distortion <b>${Math.round(dmg * 100)}%</b>${pred !== digit ? ' · <span class="abl">misread</span>' : ""}`;
    const html = `<span>${left}</span><span class="r">${right}</span>`;
    if (html !== lastText) { readout.innerHTML = html; lastText = html; }
  }

  function nearest(e) {
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    let best = null, bd = 26;
    allNodes().forEach((n) => { const d = Math.hypot(n.x - mx, n.y - my); if (d < bd) { bd = d; best = n; } });
    return best;
  }
  canvas.addEventListener("pointermove", (e) => {
    probe = nearest(e);
    if (probe && !probe.abl) { probe.a = Math.max(probe.a, 0.7); fire(probe); }
    canvas.style.cursor = probe ? "pointer" : "crosshair";
  });
  canvas.addEventListener("pointerleave", () => (probe = null));
  canvas.addEventListener("click", (e) => { const n = nearest(e); if (n) { n.abl = !n.abl; n.a = 0; probe = n; } });
  canvas.addEventListener("dblclick", (e) => { e.preventDefault(); allNodes().forEach((n) => (n.abl = false)); });

  function resize() {
    const r = canvas.getBoundingClientRect();
    if (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return;
    W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    build();
  }
  function loop(t) {
    const dt = Math.min(50, t - (last || t)); last = t;
    step(dt, t); draw(t);
    if (visible) raf = requestAnimationFrame(loop);
  }
  new ResizeObserver(() => { resize(); draw(performance.now()); }).observe(canvas);
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting; cancelAnimationFrame(raf); last = 0;
    if (visible) raf = requestAnimationFrame(loop);
  }).observe(canvas);
  resize();
}

/* ========================= SMALL THINGS ================================= */

function clock() {
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
  const tick = () => $$("[data-clock]").forEach((el) => (el.textContent = fmt.format(new Date())));
  tick(); setInterval(tick, 20000);
}

function copyEmail() {
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy-email]");
    if (!b) return;
    const old = b.textContent;
    try { await navigator.clipboard.writeText(L.email); b.textContent = "Copied ✓"; }
    catch { b.textContent = L.email; }
    b.classList.add("done");
    setTimeout(() => { b.textContent = old; b.classList.remove("done"); }, 1800);
  });
}

function reveal() {
  const els = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((e) => io.observe(e));
}

function counts() {
  const pub = PUBS.filter((p) => p.status !== "sprint");
  const map = {
    pubs: pub.length,
    accepted: pub.filter((p) => p.status === "accepted" || p.status === "preprint").length,
    review: pub.filter((p) => p.status === "review").length,
    prep: pub.filter((p) => p.status === "prep").length,
    first: pub.filter((p) => p.authors.startsWith("Bhowal")).length,
  };
  $$("[data-count]").forEach((el) => (el.textContent = map[el.dataset.count] ?? ""));
}

/* ========================= BOOT ========================================= */

renderNav();
$$("[data-render]").forEach((el) => {
  const r = el.dataset.render;
  if (r === "hero-links") renderHeroLinks(el);
  if (r === "pubs") renderPubs(el);
  if (r === "experience") renderExperience(el);
  if (r === "projects") renderProjects(el);
  if (r === "stack") renderStack(el);
  if (r === "landscape") Landscape(el);
});
$$("[data-link]").forEach((el) => { const v = L[el.dataset.link]; if (v) { el.href = v; el.target = "_blank"; el.rel = "noopener"; } else el.hidden = true; });
$$("[data-email]").forEach((el) => { el.href = `mailto:${L.email}`; if (!el.textContent.trim()) el.textContent = L.email; });
renderFooter();
counts();
clock();
copyEmail();
reveal();
