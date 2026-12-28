// All site content lives here. Edit this file to update the page.

export type Link = { label: string; url: string };

export const profile = {
  name: 'Shayan Bali',
  role: 'Applied AI Research Scientist Intern',
  affiliation: { label: 'Thomson Reuters', url: 'https://www.thomsonreuters.com/en/about-us/labs' },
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

export const citations = {
  summary: '31 citations, h-index 4 (December 2026)',
  links: [
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=cZZFLkkAAAAJ&hl=en' },
    { label: 'Semantic Scholar', url: 'https://www.semanticscholar.org/author/Shayan-Bali/2286305130' },
    { label: 'ACL Anthology', url: 'https://aclanthology.org/people/shayan-bali/' },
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
  lead?: boolean; // first or co-first author
  note?: string;
  links?: Link[];
};

export const publications: Publication[] = [
  {
    title: 'Exploring Gender Associations with Musical Instruments in Multimodal LLMs',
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
    lead: true,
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
    lead: true,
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
    lead: true,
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
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2026.lrec-1.313/' },
      { label: 'BibTeX', url: 'https://aclanthology.org/2026.lrec-1.313.bib' },
    ],
  },
  {
    title: 'PerHalluEval: Persian Hallucination Evaluation Benchmark for Large Language Models',
    authors: 'Mohammad Hosseini*, Kimia Hosseini*, Shayan Bali, Zahra Zanjani, Saeedeh Momtazi',
    venue: 'LREC 2026',
    year: 2026,
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2026.lrec-1.243/' },
      { label: 'BibTeX', url: 'https://aclanthology.org/2026.lrec-1.243.bib' },
    ],
  },
  {
    title: 'APARSIN: A Multi-Variety Sentiment and Translation Benchmark for Iranic Languages',
    authors: 'Sadegh Jafari, Tara Azin, Farhad Roodi*, Zahra Dehghani Tafti*, …, Shayan Bali*, …, Els Lefever, Veronique Hoste',
    venue: 'SilkRoadNLP Workshop at EACL 2026',
    year: 2026,
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2026.silkroadnlp-1.9/' },
      { label: 'BibTeX', url: 'https://aclanthology.org/2026.silkroadnlp-1.9.bib' },
    ],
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
    title: 'RFBES at SemEval-2024 Task 8: Investigating Syntactic and Semantic Features for Distinguishing AI-Generated and Human-Written Texts',
    authors: 'Mohammad Heydari Rad*, Farhan Farsi*, Shayan Bali*, Romina Etezadi, Mehrnoush Shamsfard',
    venue: 'SemEval Workshop at NAACL 2024',
    year: 2024,
    lead: true,
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2024.semeval-1.69/' },
      { label: 'BibTeX', url: 'https://aclanthology.org/2024.semeval-1.69.bib' },
    ],
  },
];

export const underReview = [
  { title: 'Contradiction-Aware Error Clustering for Traceable Prompt Optimization of LLM', detail: 'First author. NAACL 2027' },
  { title: 'Trait and Occupation Bias in Audio LLMs for Persian L2 Speech', detail: 'Second author. COLING 2027' },
  {
    title: 'What You Say != How You Say: A Novel Dataset and Model for Joint Speech Recognition and Stress Detection',
    detail: 'Interspeech 2027',
  },
];

export type Entry = {
  title: string;
  org?: string;
  url?: string;
  place?: string;
  supervisor?: Link;
  dates: string;
  points: string[];
  links?: Link[];
};

export const research: Entry[] = [
  {
    title: 'Co-Founder & Researcher',
    org: 'YoYo Research Group',
    url: 'https://yoyo-research-group.github.io/index.html',
    place: 'Independent research group',
    dates: 'Aug 2023 – present',
    points: [
      'Established the group’s research agenda alongside my co-founder: identifying underexplored questions, directing multiple concurrent projects, coordinating research activities and managing publication strategies.',
      'Mentored undergraduate and early-career researchers on research direction, experimental design, methodology and scientific writing.',
      'Built an international network of over 30 research collaborators, including researchers from ETH Zurich, the University of Southern California, KTH Royal Institute of Technology, King’s College London, QCRI, Ghent University and Thomson Reuters.',
      'Conducted research on bias, fairness, evaluation and benchmarking of LLMs, multimodal LLMs and speech systems, including multilingual datasets for bias detection and bias mitigation through post-training alignment (RLHF, DPO).',
      'Fine-tuned speech models (Whisper family, Meta MMS-1B), including cross-lingual fine-tuning to improve ASR on low-resource languages.',
      'Developed a novel approach to joint ASR and stress detection using interpretability methods (LAPE) and model steering, without fine-tuning.',
      'Published in peer-reviewed AI and NLP venues, and released datasets and models with over 7,700 dataset downloads and 1,100 model downloads on Hugging Face.',
    ],
    links: [{ label: 'Hugging Face', url: 'https://huggingface.co/yoyo-research-group' }],
  },
  {
    title: 'Research Assistant',
    org: 'Institute for Research in Fundamental Sciences (IPM)',
    url: 'https://www.linkedin.com/company/institute-for-research-in-fundamental-sciences-ipm',
    place: 'Tehran, Iran',
    dates: 'Aug 2023 – Sep 2024',
    supervisor: { label: 'Dr Fatemeh Aghaeipoor', url: 'https://scholar.google.com/citations?user=oOBigssAAAAJ&hl=en' },
    points: [
      'Investigated GANs and diffusion models, analysing GAN latent spaces to understand the relationship between latent representations and generated visual features.',
      'Conducted a comparative evaluation of Vision Transformer (ViT) interpretability across 20,000 images, using Grad-CAM and Attention Rollout to identify influential image regions.',
    ],
  },
  {
    title: 'Research Assistant',
    org: 'Shahid Beheshti University',
    url: 'https://www.linkedin.com/school/shahid-beheshti-university',
    place: 'Tehran, Iran',
    dates: 'Aug 2023 – Jul 2024',
    supervisor: { label: 'Dr Mehrnoush Shamsfard', url: 'https://scholar.google.com/citations?user=BVAsKDsAAAAJ&hl=en' },
    points: [
      'Designed a transformer-based model to distinguish AI-generated from human-written text using semantic and syntactic features, attaining F1-scores of 0.853 (multilingual) and 0.858 (English).',
      'Took part in SemEval 2024 Task 8A, ranking 10th of 57 teams in the multilingual track and 23rd of 124 teams in the monolingual track.',
      'Published the findings as a co-first author at the 18th International Workshop on Semantic Evaluation (SemEval 2024), co-located with NAACL 2024.',
    ],
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2024.semeval-1.69/' },
      { label: 'Official rankings', url: 'https://aclanthology.org/2024.semeval-1.279.pdf' },
    ],
  },
];

export const industry: Entry[] = [
  {
    title: 'Applied AI Research Scientist Intern',
    org: 'Thomson Reuters',
    url: 'https://www.thomsonreuters.com/en/about-us/labs',
    place: 'London, UK',
    dates: 'May 2026 – present',
    points: [
      'Designed and developed automated LLM prompt-refinement pipelines that analyse recurring classification errors and iteratively optimise prompts, reducing reliance on manual prompt engineering.',
      'Investigated memory-augmented LLM approaches, including Reflexion and episodic memory, to capture recurring errors and feed learned lessons into prompt optimisation and inference.',
      'First author of a paper on automated prompt refinement for LLM classifiers, under review at NAACL 2027.',
      'Contributed to an LLM-based billing audit classifier, improving its accuracy, robustness and reliability in real-world legal applications.',
      'Developing agentic frameworks for reference-free evaluation of legal AI outputs, incorporating human-aligned judgement to reduce dependence on annotated reference answers and subject matter experts.',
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
    points: [
      'Thesis: Making Visual Content Accessible: A Full-Stack Framework for Interactive Mind-Map Summarization Using AI and LLMs.',
      'Conducted research as part of a UKRI-funded project, developing an AI-powered framework to improve audiovisual accessibility for people with aphasia and complex communication needs.',
    ],
    links: [{ label: 'Code', url: 'https://github.com/shayanbali/mindmap-summarization' }],
  },
  {
    title: 'B.Sc. in Computer Engineering, 18.60/20 (top 6%)',
    org: 'Amirkabir University of Technology',
    place: 'Tehran, Iran',
    dates: 'Sep 2019 – Apr 2024',
    points: ['Thesis: Disease Diagnosis based on Brain Functional Network Analysis Focusing on Graph Neural Networks using fMRI data.'],
    links: [
      { label: 'Code', url: 'https://github.com/shayanbali/brain-disease-diagnosis-gnn' },
      { label: 'QS Top 500 (2026)', url: 'https://www.topuniversities.com/universities/amirkabir-university-technology' },
    ],
  },
];

export const projects: Entry[] = [
  {
    title: 'Mapping Movies: AI-driven Interactive Mind-map Summarization Framework',
    dates: '2026',
    points: [
      'Developed a full-stack TypeScript and Python framework that converts audiovisual content into interactive mind-map summaries using ASR, topic modeling, segmentation, summarization and TTS, with an accessible interface for users with complex communication needs.',
      'Extended my dissertation into an independent research project after my MSc, in collaboration with my former supervisor, Dr Timothy Neate, resulting in a first-author publication at ACM CHI 2026 (LBW).',
    ],
    links: [{ label: 'Code', url: 'https://github.com/shayanbali/mindmap-summarization' }],
  },
  {
    title: 'Open Persian LLM Leaderboard',
    dates: '2025',
    points: [
      'Collaborated with Part AI Research Center and the NLP Lab at Amirkabir University of Technology on a publicly accessible benchmarking platform for Persian LLMs.',
      'Contributed to dataset development, task design and evaluation methodology for assessing reasoning, language understanding and mathematical capabilities in Persian.',
      'Helped establish a framework spanning six evaluation tasks and over 40,000 samples, with 31 models evaluated to date.',
    ],
    links: [
      { label: 'Hugging Face', url: 'https://huggingface.co/spaces/PartAI/open-persian-llm-leaderboard' },
      { label: 'Part AI Research', url: 'https://www.linkedin.com/company/partdp-ai/home/' },
    ],
  },
  {
    title: 'Game Recommendation System',
    dates: '2023',
    points: ['Built a PySpark recommender using ALS-based collaborative filtering on 981K+ ratings across 10K games, achieving 0.902 test RMSE.'],
    links: [{ label: 'Code', url: 'https://github.com/shayanbali/Game-Recommender-with-Spark' }],
  },
];

export const awards: Entry[] = [
  {
    title: 'Oral Presentation Selection, EACL 2026',
    dates: '2026',
    points: ['First-author paper selected for oral presentation at the 19th Conference of the European Chapter of the Association for Computational Linguistics.'],
  },
  {
    title: 'SemEval 2024 International Competition',
    dates: '2024',
    points: ['Ranked 10th among 57 teams in the multilingual track and 23rd among 124 teams in the monolingual track of Task 8A, AI-generated text detection.'],
  },
  {
    title: 'Academic Excellence, Amirkabir University of Technology',
    dates: '2019 – 2024',
    points: ['Ranked 10th among 154 students in the BSc Computer Engineering programme, with a cumulative GPA of 18.60/20.'],
  },
  {
    title: 'Iranian National University Entrance Examination',
    dates: '2019',
    points: ['Ranked 203rd among over 165,000 candidates nationwide.'],
  },
  {
    title: 'Iranian National Mathematics Olympiad',
    dates: '2018',
    points: ['Passed the first stage and qualified for the second stage of the national competition.'],
  },
];

export const service: Entry[] = [
  {
    title: 'Reviewer, ACL Rolling Review (ARR) and ACL conferences',
    dates: '2026',
    points: [
      'Reviewed 15 NLP papers across three ARR cycles: October 2026 (NAACL 2027 and COLING 2027; 8 papers), August 2026 (EACL 2027; 3 papers) and May 2026 (EMNLP 2026 and AACL 2026; 4 papers).',
    ],
  },
  {
    title: 'Founder and content creator, The Paper Station',
    dates: '2026 – present',
    points: ['An educational YouTube channel that makes AI research accessible to wider audiences through clear, engaging explanations of scientific publications.'],
    links: [{ label: 'YouTube', url: 'https://www.youtube.com/@ThePaperStation' }],
  },
  {
    title: 'Research paper presenter at international conferences',
    dates: '2024 – 2026',
    points: ['Presented original research at events including EvalMG at COLING 2025, EACL 2026 (oral presentation) and ACM CHI 2026.'],
  },
  {
    title: 'Workshop instructor, Amirkabir Artificial Intelligence Student Summit (AAISS)',
    dates: 'Jan 2025',
    points: ['Delivered an introductory NLP workshop covering foundational concepts, deep learning architectures, practical applications and widely used NLP frameworks.'],
  },
  {
    title: 'Teaching assistant, Amirkabir University of Technology',
    dates: 'Oct 2023 – Jan 2024',
    points: [
      'Mentored over 150 students across 6+ courses, including Data Mining, Algorithms, Applied Linear Algebra and Data Structures, by crafting weekly assignments, grading projects and recording tutorial videos.',
    ],
  },
];
