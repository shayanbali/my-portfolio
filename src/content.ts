// All site content lives here. Edit this file to update the page.

export type Link = { label: string; url: string };

export const profile = {
  name: 'Shayan Bali',
  role: 'Applied AI Research Scientist',
  affiliation: { label: 'Thomson Reuters', url: 'https://tax.thomsonreuters.co.uk/' },
  location: 'London, UK',
  email: 'shayanbali@gmail.com',
  photo: 'photo64.jpg',
  cv: 'Shayan_Bali_CV_final.pdf',
  links: [
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=cZZFLkkAAAAJ&hl=en' },
    { label: 'GitHub', url: 'https://github.com/shayanbali' },
    { label: 'Hugging Face', url: 'https://huggingface.co/yoyo-research-group' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shayan-bali/' },
  ] as Link[],
};

export const interests = [
  'LLM evaluation and benchmarking',
  'Bias and fairness',
  'Multimodal LLMs',
  'Speech processing for low-resource languages',
  'Interpretability and model steering',
  'Agentic systems',
];

export type Publication = {
  title: string;
  authors: string; // "Shayan Bali" is set in bold; * marks equal contribution
  venue: string;
  year: number;
  note?: string;
  links?: Link[];
};

export const publications: Publication[] = [
  {
    title: 'Symphony of Bias: Exploring Gender Associations with Musical Instruments in Multimodal LLMs',
    authors: 'Farhan Farsi, Shayan Bali, Mohammad Heydari Rad, Negar Heidary, Donya Rooein',
    venue: 'Findings of EACL 2027',
    year: 2027,
    note: 'Accepted',
    links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2607.26355' }],
  },
  {
    title: 'Detecting Subtle Biases: An Ethical Lens on Underexplored Areas in AI Language Models Biases',
    authors: 'Shayan Bali, Farhan Farsi, Mohammad Hosseini, Adel Khorramrouz, Ehsaneddin Asgari',
    venue: 'EACL 2026, Main Conference',
    year: 2026,
    note: 'Oral',
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2026.eacl-long.345/' },
      { label: 'BibTeX', url: 'https://aclanthology.org/2026.eacl-long.345.bib' },
    ],
  },
  {
    title: 'Preserving the Iranian Turkic Language: Community-Driven ASR Datasets and Benchmarking for South Azerbaijani',
    authors: 'Farhan Farsi*, Shayan Bali*, Jalil Nourmohammadi Khiarak, Mohammad Hossein Aref, Taher Akbari Saeed',
    venue: 'Interspeech 2026, Long Track',
    year: 2026,
    links: [
      { label: 'Paper', url: 'https://www.isca-archive.org/interspeech_2026/farsi26_interspeech.pdf' },
      { label: 'DOI', url: 'https://doi.org/10.21437/Interspeech.2026-1516' },
    ],
  },
  {
    title: 'Mapping Movies: A Mind-Map Approach to Aphasia-Friendly Video',
    authors: 'Shayan Bali, A. Nevsky, F. Bircanin, T. Neate',
    venue: 'ACM CHI 2026, Late-Breaking Work',
    year: 2026,
    links: [
      { label: 'Paper', url: 'https://dl.acm.org/doi/pdf/10.1145/3772363.3798702' },
      { label: 'Code', url: 'https://github.com/shayanbali/mindmap-summarization' },
    ],
  },
  {
    title: 'PBBQ: A Persian Bias Benchmark Dataset Curated with Human-AI Collaboration for Large Language Models',
    authors: 'Farhan Farsi, Shayan Bali, Fatemeh Valeh, Parsa Ghofrani, Alireza Pakniat, Seyedkian Kashfipour, Amir H. Payberah',
    venue: 'LREC 2026',
    year: 2026,
    links: [{ label: 'Paper', url: 'http://www.lrec-conf.org/proceedings/lrec2026/pdf/2026.lrec2026-1.313.pdf' }],
  },
  {
    title: 'PerHalluEval: Persian Hallucination Evaluation Benchmark for Large Language Models',
    authors: 'Mohammad Hosseini*, Kimia Hosseini*, Shayan Bali, Zahra Zanjani, Saeedeh Momtazi',
    venue: 'LREC 2026',
    year: 2026,
    links: [{ label: 'Paper', url: 'http://www.lrec-conf.org/proceedings/lrec2026/pdf/2026.lrec2026-1.243.pdf' }],
  },
  {
    title: 'MELAC: Massive Evaluation of Large Language Models with Alignment of Culture in Persian Language',
    authors:
      'F. Farsi*, F. Aghababaloo*, S. Shariati Motlagh*, P. Ghofrani, M. Sadraei Javaheri, Shayan Bali, A. Shabani, F. Bijary, G. Zamaninejad, A. Salehoof, S. Momtazi',
    venue: 'IJCNLP-AACL 2025, Main Conference',
    year: 2025,
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2025.ijcnlp-long.105/' },
      { label: 'BibTeX', url: 'https://aclanthology.org/2025.ijcnlp-long.105.bib' },
    ],
  },
  {
    title: 'Persian in a Court: Benchmarking VLMs in Persian Multi-Modal Tasks',
    authors: 'F. Farsi, S. Shariati Motlagh, Shayan Bali, S. Sabouri, S. Momtazi',
    venue: 'EvalMG Workshop at COLING 2025',
    year: 2025,
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2025.evalmg-1.5/' },
      { label: 'BibTeX', url: 'https://aclanthology.org/2025.evalmg-1.5.bib' },
    ],
  },
  {
    title: 'Investigating Syntactic and Semantic Features for Distinguishing AI-Generated and Human-Written Texts',
    authors: 'M. Rad*, F. Farsi*, Shayan Bali*, R. Etezadi, M. Shamsfard',
    venue: 'SemEval Workshop at NAACL 2024',
    year: 2024,
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2024.semeval-1.69/' },
      { label: 'BibTeX', url: 'https://aclanthology.org/2024.semeval-1.69.bib' },
    ],
  },
];

export const underReview = [
  { title: 'Contradiction-Aware Error Clustering for Traceable Prompt Optimization of LLM', detail: 'First author. NAACL 2027' },
  { title: 'Trait and Occupation Bias in Audio LLMs for Persian L2 Speech', detail: 'Second author. NAACL 2027' },
  {
    title: 'What You Say != How You Say: A Novel Dataset and Model for Joint Speech Recognition and Stress Detection',
    detail: 'IEEE ICASSP 2027',
  },
];

export type Entry = {
  title: string;
  org?: string;
  url?: string;
  place?: string;
  dates: string;
  points: string[];
  links?: Link[];
};

export const research: Entry[] = [
  {
    title: 'Co-Founder & Researcher',
    org: 'Yoyo Research Group',
    url: 'https://yoyo-research-group.github.io/index.html',
    place: 'Independent research group',
    dates: 'Aug 2023 – present',
    points: [
      'Research on bias, fairness, evaluation and benchmarking of LLMs, multimodal LLMs and speech systems, including multilingual bias datasets and mitigation through post-training alignment (RLHF, DPO).',
      'Fine-tuned speech models (Whisper family, Meta MMS-1B), including cross-lingual fine-tuning to improve ASR on low-resource languages.',
      'Developed a joint ASR and stress detection approach using interpretability methods (LAPE) and model steering, without fine-tuning.',
      'Collaborated with researchers from ETH Zurich, University of Southern California, KTH Royal Institute of Technology, King’s College London, QCRI, Ghent University and Thomson Reuters.',
    ],
  },
  {
    title: 'Research Assistant',
    org: 'Institute for Research in Fundamental Sciences (IPM)',
    url: 'https://www.linkedin.com/company/institute-for-research-in-fundamental-sciences-ipm',
    place: 'Tehran, Iran',
    dates: 'Aug 2023 – Sep 2024',
    points: [
      'Explored GANs and diffusion models, analysed GAN latent spaces for interpretability, and evaluated ViT explainability across 20K images using Grad-CAM and Attention Rollout.',
    ],
  },
  {
    title: 'Research Assistant',
    org: 'Shahid Beheshti University',
    url: 'https://www.linkedin.com/school/shahid-beheshti-university',
    place: 'Tehran, Iran',
    dates: 'Aug 2023 – Jul 2024',
    points: [
      'Designed a transformer-based model to distinguish AI-generated from human-written text using semantic and syntactic features, with F1-scores of 0.853 (multilingual) and 0.858 (English).',
    ],
  },
];

export const industry: Entry[] = [
  {
    title: 'Applied AI Research Scientist',
    org: 'Thomson Reuters',
    url: 'https://tax.thomsonreuters.co.uk/',
    place: 'London, UK',
    dates: 'May 2026 – present',
    points: [
      'Designed automated LLM prompt-refinement pipelines that use model performance and recurring failure patterns to optimize prompts iteratively.',
      'Explored memory-augmented LLM approaches, including Reflexion and episodic memory, to turn recurring errors into reusable feedback.',
      'Contributed to an LLM-based billing audit classifier, evaluating real-world performance and improving accuracy, robustness and reliability.',
      'Developing agentic systems for reference-free evaluation that incorporate human-aligned judgment.',
    ],
  },
  {
    title: 'Graduate AI Intern',
    org: 'Jaris Technologies',
    url: 'https://jaristechnologies.com/',
    place: 'London, UK',
    dates: 'Dec 2025 – Apr 2026',
    points: [
      'Researched object detection and segmentation for autonomous airport ramp operations, and investigated vision-language models such as Alpamayo for autonomous driving.',
    ],
  },
  {
    title: 'Machine Learning Engineer',
    org: 'Vista Samaneh Asa',
    url: 'https://www.linkedin.com/company/asa-inc-/',
    place: 'Tehran, Iran',
    dates: 'May 2023 – Sep 2023',
    points: [
      'Developed BERT-based multi-label classification (93% accuracy) and XLM-RoBERTa NER (95% token-level accuracy) models for financial news.',
      'Built a news summarization system by adapting PageRank for sentence ranking, reducing text length by 30–60%.',
      'Worked with cross-functional teams to deploy AI in real-time production systems for a stock brokerage with seven million users.',
    ],
  },
  {
    title: 'Artificial Intelligence Intern',
    org: 'Faradis Alborz',
    url: 'https://www.linkedin.com/company/faradis-alborz/',
    place: 'Tehran, Iran',
    dates: 'Jul 2021 – Oct 2021',
    points: ['Reduced cash demand forecasting error by 12% across 500+ ATMs using time-series models and Keras neural networks.'],
  },
];

export const education: Entry[] = [
  {
    title: 'M.Sc. in Advanced Computing, Distinction',
    org: 'King’s College London',
    place: 'London, UK',
    dates: 'Sep 2024 – Sep 2025',
    points: ['Thesis: Making Visual Content Accessible: A Full-Stack Framework for Interactive Mind-Map Summarization Using AI and LLMs.'],
    links: [{ label: 'Code', url: 'https://github.com/shayanbali/mindmap-summarization' }],
  },
  {
    title: 'B.Sc. in Computer Engineering, 18.60/20 (top 6%)',
    org: 'Amirkabir University of Technology',
    place: 'Tehran, Iran',
    dates: 'Sep 2019 – Apr 2024',
    points: ['Thesis: Disease Diagnosis based on Brain Functional Network Analysis Focusing on Graph Neural Networks using fMRI data.'],
    links: [{ label: 'Code', url: 'https://github.com/shayanbali/brain-disease-diagnosis-gnn' }],
  },
];

export const projects: Entry[] = [
  {
    title: 'Open Persian LLM Leaderboard',
    dates: '2025',
    points: [
      'Contributed to a public benchmark for Persian LLMs: dataset creation, task design and evaluation methodology, with datasets measuring reasoning, language understanding and model capabilities.',
    ],
    links: [{ label: 'Hugging Face', url: 'https://huggingface.co/spaces/PartAI/open-persian-llm-leaderboard' }],
  },
  {
    title: 'Mapping Movies: Interactive Mind-Map Summarization',
    dates: '2025',
    points: [
      'A full-stack TypeScript and Python framework that converts audiovisual content into interactive mind-map summaries using ASR, topic modeling, segmentation, summarization and TTS, for users with complex communication needs.',
    ],
    links: [{ label: 'Code', url: 'https://github.com/shayanbali/mindmap-summarization' }],
  },
  {
    title: 'Game Recommendation System',
    dates: '2023',
    points: ['A PySpark recommender using ALS collaborative filtering on 981K+ ratings across 10K games, with a test RMSE of 0.902.'],
    links: [{ label: 'Code', url: 'https://github.com/shayanbali/Game-Recommender-with-Spark' }],
  },
];

export const service: Entry[] = [
  {
    title: 'Peer reviewer, ACL Rolling Review (ARR) and ACL conferences',
    dates: '2026',
    points: [],
  },
  {
    title: 'Paper presenter at NAACL 2024, COLING 2025, EACL 2026 and CHI 2026',
    dates: '2024 – 2026',
    points: [],
  },
  {
    title: 'Workshop instructor, Amirkabir Artificial Intelligence Student Summit (AAISS)',
    dates: 'Jan 2025',
    points: ['Introductory NLP workshop covering core concepts, deep learning methods, common tasks and popular libraries.'],
  },
  {
    title: 'Teaching assistant, Amirkabir University of Technology',
    dates: 'Oct 2023 – Jan 2024',
    points: ['Mentored 150+ students across 6+ courses, including Data Mining, Algorithms and Linear Algebra.'],
  },
];

export const skills = [
  {
    label: 'ML and AI',
    items:
      'PyTorch, TensorFlow, Keras, scikit-learn, Transformers, GANs, diffusion models, LLM APIs, NLP, speech processing, RAG, agentic AI',
  },
  { label: 'Tools and data', items: 'Git, Docker, FastAPI, Apache Spark, SQL, Pandas, NumPy, Matplotlib' },
];
