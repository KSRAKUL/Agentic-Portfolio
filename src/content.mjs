// Everything the website says lives in this file. Edit it, then run: node build.mjs

export const site = {
  // Put your domain here after you buy it, for example 'https://ksrakul.com' (no slash at the end).
  url: '',
  name: 'K S Rakul',
  first: 'Rakul',
  role: 'Agentic AI Engineer',
  place: 'India',
  email: 'ksrakul27@gmail.com',
  description:
    'K S Rakul is an Agentic AI Engineer at Kyndryl. He builds multi-agent systems, LLM applications and mobile apps that people can use.',
  links: {
    github: 'https://github.com/KSRAKUL',
    linkedin: 'https://www.linkedin.com/in/ksrakul/',
    leetcode: 'https://leetcode.com/u/ksrakul27/',
  },
}

// Final results are announced on 4 January 2027. Change these two lines after that.
export const hackathon = {
  rank: 'Top 6',
  name: 'Kyndryl &amp; Microsoft Agentic AI Hackathon',
  line: 'Global finalist, Kyndryl &amp; Microsoft Agentic AI Hackathon, 13,000+ participants',
}

export const hero = {
  lines: ["I'm K S Rakul,", 'an Agentic AI Engineer'],
  sub: 'I build AI agents that do the real work, and ask a person before anything risky',
}

export const about = {
  short:
    'I started with mobile apps and deep learning. Now I build <mark>multi-agent systems</mark> at Kyndryl, and I like taking them <mark>from model to working product</mark>.',
  long: [
    "I'm an Infrastructure Specialist at Kyndryl, where I work on agentic AI. I led Team HacKyn, five early professionals, to the final six of the Kyndryl &amp; Microsoft Agentic AI Hackathon, out of more than 13,000 participants worldwide. We built Behave, a platform where AI agents investigate an incident and a person approves the fix.",
    "Before that I studied Information Technology at Kalasalingam University, and I didn't wait for a job to start shipping. I published 3+ apps on the Play Store and Amazon Appstore, built and deployed several websites, and published research on explainable AI in IEEE Xplore.",
    'What I care about is simple: AI that people can trust. It should show its reasons, stay inside its limits, and know when to ask.',
  ],
}

export const jobs = [
  {
    id: 'kyndryl',
    logo: ['kyndryl.svg', 124, 40],
    company: 'Kyndryl',
    when: 'September 2026 to now',
    role: 'Infrastructure Specialist',
    tags: ['Agentic AI', 'Azure AI Foundry', 'FastAPI', 'React'],
    points: [
      'Led Team HacKyn, five people, to the global final six of the Kyndryl &amp; Microsoft Agentic AI Hackathon with Behave.',
      'Designed the multi-agent system: an orchestrator reads each incident and picks only the specialists it needs from 13 agents.',
      'Added four human approval gates, and a gateway that runs a fix only if it matches exactly what was approved.',
    ],
  },
  {
    id: 'kalasalingam',
    logo: ['kalasalingam.webp', 187, 171],
    company: 'Kalasalingam University',
    when: '2022 to 2026',
    role: 'B.Tech, Information Technology',
    tags: ['CGPA 8.18', 'Research', 'Hackathons'],
    points: [
      'Graduated with a CGPA of 8.18 out of 10.',
      'Won the Best Research Project Award, and presented the work to the ABET Accreditation Board.',
    ],
  },
]

export const awards = [
  { big: hackathon.rank, title: hackathon.name, note: 'Global finalist, 13,000+ participants' },
  { big: '3rd', title: 'IEEE AI Vision Hackathon', note: 'Among 80+ teams, with a cash prize' },
  { big: '3rd', title: 'Google Developer Groups × GFG Hackathon', note: 'Among 100+ teams, with a cash prize' },
  { big: 'IEEE', title: 'Research published in IEEE Xplore', note: 'Explainable AI for brain tumor classification' },
  { big: 'Best', title: 'Best Research Project Award', note: 'Kalasalingam Academy of Research and Education' },
]

// shot: a wide screenshot. phones: portrait app screens. All of them are real screens from the running projects.
export const projects = [
  {
    id: 'behave',
    name: 'Behave',
    icon: '#c8102e',
    letter: 'B',
    line: 'AI agents that investigate and fix application incidents',
    kind: 'Agentic AI platform',
    shot: 'behave',
    alt: 'Behave command centre with open incidents, incident activity and service health',
    more: { shot: 'behave-approval', alt: 'Behave asking a person to approve a proposed code change' },
    text: [
      'When an application breaks, an orchestrator agent reads the incident and picks the right specialists from 13 agents: logs, code, root cause, fix, review.',
      'They work with read-only tools. A fix runs only after a person approves it, and only if it is exactly the change they approved. The person who asks for a change can never approve it.',
    ],
    facts: [['13', 'specialist agents'], ['13', 'read-only tools'], ['4', 'human approval gates']],
    stack: ['Python', 'FastAPI', 'React 19', 'TypeScript', 'Azure AI Foundry', 'Azure AI Search'],
    links: [['GitHub', 'https://github.com/KSRAKUL/AgenticAI-Behave']],
  },
  {
    id: 'asset-manager',
    name: 'Asset Manager',
    icon: '#2f7f8d',
    letter: 'A',
    line: 'Finds the servers a company forgot, and proves every change',
    kind: 'AIOps',
    shot: 'asset',
    alt: 'Asset Manager home page with healthy servers, critical findings and alerts',
    more: { shot: 'asset-rootcause', alt: 'Asset Manager explaining the root cause of a finding' },
    text: [
      'Large companies keep server records in many tools, and the lists never agree. Asset Manager reads 15 kinds of sources, matches the records and finds every difference.',
      'It explains the cause, names who must act, and closes a problem only when the systems prove it is gone. This is a working proof of concept with sample data.',
    ],
    facts: [['15', 'kinds of sources'], ['46', 'checks'], ['137', 'automated tests']],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'JavaScript'],
    links: [['GitHub', 'https://github.com/KSRAKUL/NetworkServerAssetManager']],
  },
  {
    id: 'deploywise',
    name: 'DeploywiseAI',
    icon: '#2d5a8c',
    letter: 'D',
    line: 'Tells you a release is risky before you ship it',
    kind: 'DevOps',
    shot: 'deploywise',
    alt: 'DeploywiseAI blocking a release with a score of 51 out of 100 and the reasons for it',
    text: [
      'Give it a GitHub repository, a ZIP or a CI/CD workflow. It scores the risk with ten fixed rules, plus scanners for leaked secrets, unsafe Dockerfiles and risky dependencies.',
      'The AI only advises, so the score is the same every time. A what-if simulator shows how the score changes when you add a security scan, an approval or a rollback plan.',
    ],
    facts: [['10', 'risk rules'], ['70', 'automated tests'], ['4', 'ways to import']],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker', 'Ollama'],
    links: [['GitHub', 'https://github.com/KSRAKUL/DeploywiseAI-IntelligentWorkflowAnalysis-Simulation']],
  },
  {
    id: 'ecocrops',
    name: 'EcoCrops',
    img: 'eco-logo',
    line: 'Tells farmers in Tamil Nadu what to grow, and when',
    kind: 'Mobile app',
    phones: [
      ['eco-home', 'EcoCrops home screen with districts of Tamil Nadu'],
      ['eco-district', 'EcoCrops showing crops for each season in Ariyalur'],
      ['eco-academy', 'EcoCrops farming academy with guides'],
    ],
    tint: '#2e7d32',
    text: [
      'Pick a district and see which crops suit each season, check the weather, and learn from short farming guides.',
      'It keeps working when the network is weak, because the data is stored on the phone. It is live on the Amazon Appstore, and I have maintained it for more than 16 months.',
    ],
    facts: [['37', 'districts'], ['3', 'growing seasons'], ['16+', 'months maintained']],
    stack: ['Flutter', 'Dart', 'OpenWeather API'],
    links: [
      ['Amazon Appstore', 'https://www.amazon.com/gp/product/B0DND432LW'],
      ['GitHub', 'https://github.com/KSRAKUL/EcoCrops'],
    ],
  },
  {
    id: 'scanmybody',
    name: 'ScanMyBody',
    icon: '#2563eb',
    letter: 'S',
    line: 'Reads a brain MRI, and shows where it looked',
    kind: 'Published research',
    phones: [
      ['scan-home', 'ScanMyBody home screen'],
      ['scan-result', 'ScanMyBody result page for a test MRI scan'],
      ['scan-heatmap', 'ScanMyBody heatmap showing which area of the MRI the model used'],
    ],
    tint: '#2563eb',
    text: [
      'My research on explainable AI, published in IEEE Xplore, turned into a mobile app. Three deep learning models work together to classify a brain MRI scan.',
      'A Grad-CAM heatmap shows which part of the scan led to the answer, so the result can be questioned. It is a research project, not a medical device.',
    ],
    facts: [['3', 'stacked models'], ['4', 'scan classes'], ['IEEE', 'Xplore paper']],
    stack: ['TensorFlow', 'PyTorch', 'Grad-CAM', 'Flutter', 'Docker'],
    links: [
      ['App on GitHub', 'https://github.com/KSRAKUL/ScanMyBody---Mobile-App'],
      ['Research on GitHub', 'https://github.com/KSRAKUL/Explainable-AI-for-Brain-Tumor-classification-with-Stacked-Transfer-Learning'],
    ],
  },
  {
    id: 'stax',
    name: 'Stax',
    img: 'stax-logo',
    line: 'Runs a whole shop from one screen, even offline',
    kind: 'Business app',
    shot: 'stax',
    alt: 'Stax home page for a sample shop with sales, profit, cash and customer dues',
    more: { shot: 'stax-smart', alt: 'Stax suggesting what a sample shop should order next' },
    text: [
      'Make one bill, and the stock, customer balance and accounts follow by themselves. It works for a grocery, a pharmacy, a jeweller or a restaurant, in English, Tamil and Hindi.',
      "Everything stays on the owner's device: no server, no account, no tracking. It is still in development, and the shop in the picture is invented.",
    ],
    facts: [['3', 'languages'], ['0', 'servers needed'], ['25', 'questions it can answer']],
    stack: ['TypeScript', 'React', 'PWA', 'Playwright'],
    links: [],
  },
  {
    id: 'hiresense',
    name: 'HireSense',
    icon: '#6d4aff',
    letter: 'H',
    line: 'Screens a resume without sending it to the cloud',
    kind: 'LLM application',
    shot: 'hiresense',
    alt: 'HireSense with a sample resume uploaded and a job description filled in',
    text: [
      'Upload a resume, paste the job description, and get a score, the missing skills and interview questions.',
      'The language model runs on your own computer, so personal details never leave it.',
    ],
    facts: [['4', 'step pipeline'], ['5', 'levels of fit'], ['100%', 'local AI']],
    stack: ['Python', 'FastAPI', 'Next.js', 'Ollama', 'Qwen 2.5'],
    links: [['GitHub', 'https://github.com/KSRAKUL/AI-Powered-Resume-Screening-and-Candidate-Assessment-System']],
  },
  {
    id: 'voicex',
    name: 'VoiceX',
    icon: '#7c3aed',
    letter: 'V',
    line: 'Changes the voice, keeps the words and the feeling',
    kind: 'Voice AI',
    shot: 'voicex',
    alt: 'VoiceX page for uploading a target voice and your own voice',
    text: [
      'It learns a voice from as little as ten seconds of audio, then converts your speech into it while keeping your timing and tone.',
      'You can record in the browser and watch the training progress live.',
    ],
    facts: [['10 s', 'of audio to start'], ['RVC v2', 'voice model'], ['Live', 'training progress']],
    stack: ['Python', 'PyTorch', 'FAISS', 'FastAPI', 'React'],
    links: [['GitHub', 'https://github.com/KSRAKUL/VoiceX--Voice-Clone-AI-']],
  },
  {
    id: 'infovex',
    name: 'Infovex Technologies',
    icon: '#6a48f0',
    letter: 'I',
    line: 'A company website with a 3D laptop that greets you',
    kind: 'Website',
    shot: 'infovex',
    alt: 'Infovex Technologies website with a 3D laptop on the home page',
    text: ['A full company website: services, tech stack, about, contact and legal pages, with 3D and motion that stay light on phones.'],
    facts: [],
    stack: ['Next.js', 'React', 'Three.js', 'Framer Motion'],
    links: [],
  },
]

// The tabs on the home page, in this order. Behave has its own section above them.
export const homeTabs = ['deploywise', 'ecocrops', 'scanmybody', 'asset-manager', 'stax']

export const college = [
  ['Sign Language Translator', 'Turns hand signs into text and speech in real time', 'Computer vision'],
  ['Auto-Doc Agent', 'Plans and writes a formatted Word document from one request', 'AI agent'],
  ['Legal Document Summarizer', 'Pulls out key clauses and answers questions about them', 'LLM'],
  ['Crop Recommendation', 'Suggests crops from soil, climate and season', 'Machine learning'],
  ['Mental Health Chat Assistant', 'A supportive chatbot with mood tracking', 'NLP'],
]

// [icon in src/icons, name, colour]. These are the tiles on the globe.
export const tools = [
  ['python', 'Python', '#3b82c4'],
  ['microsoftazure', 'Azure AI Foundry', '#0f82d8'],
  ['langchain', 'LangChain', '#1f9a78'],
  ['langgraph', 'LangGraph', '#d43a68'],
  ['openai', 'Azure OpenAI', 'var(--ink)'],
  ['huggingface', 'Hugging Face', '#f0a500'],
  ['ollama', 'Ollama', 'var(--ink)'],
  ['tensorflow', 'TensorFlow', '#f58200'],
  ['pytorch', 'PyTorch', '#ee4c2c'],
  ['keras', 'Keras', '#d00000'],
  ['scikitlearn', 'Scikit-learn', '#f7931e'],
  ['opencv', 'OpenCV', '#7a52e8'],
  ['mediapipe', 'MediaPipe', '#0aa3b5'],
  ['numpy', 'NumPy', '#4d77cf'],
  ['pandas', 'Pandas', '#8a5cd6'],
  ['jupyter', 'Jupyter', '#f37626'],
  ['openjdk', 'Java', '#e76f00'],
  ['dart', 'Dart', '#0f8fc4'],
  ['javascript', 'JavaScript', '#d9b100'],
  ['typescript', 'TypeScript', '#3178c6'],
  ['cplusplus', 'C++', '#2f74b5'],
  ['html5', 'HTML and CSS', '#e34f26'],
  ['react', 'React', '#149eca'],
  ['nextdotjs', 'Next.js', 'var(--ink)'],
  ['nodedotjs', 'Node.js', '#4c9a45'],
  ['threedotjs', 'Three.js', 'var(--ink)'],
  ['framer', 'Framer Motion', '#0a84ff'],
  ['vite', 'Vite', '#9135ff'],
  ['flutter', 'Flutter', '#0b8fd6'],
  ['fastapi', 'FastAPI', '#05998b'],
  ['flask', 'Flask', '#3babc3'],
  ['pydantic', 'Pydantic', '#e92063'],
  ['sqlalchemy', 'SQLAlchemy', '#d71f00'],
  ['postgresql', 'PostgreSQL', '#4169e1'],
  ['mysql', 'MySQL', '#4479a1'],
  ['firebase', 'Firebase', '#f59b00'],
  ['supabase', 'Supabase', '#2fae75'],
  ['docker', 'Docker', '#2496ed'],
  ['amazonwebservices', 'AWS', '#f28d00'],
  ['git', 'Git', '#f05032'],
  ['github', 'GitHub', 'var(--ink)'],
  ['githubactions', 'CI/CD', '#2088ff'],
  ['linux', 'Linux', '#d79a00'],
  ['playwright', 'Playwright', '#2ead33'],
  ['opentelemetry', 'OpenTelemetry', '#f5a800'],
  ['postman', 'Postman', '#ff6c37'],
  ['figma', 'Figma', '#f24e1e'],
  ['visualstudiocode', 'VS Code', '#0a84d0'],
]

export const skills = [
  ['Agentic AI and LLMs', 'Azure AI Foundry, Azure OpenAI, LangChain, LangGraph, RAG, multi-agent systems, tool calling'],
  ['Machine learning', 'TensorFlow, Keras, PyTorch, Scikit-learn, Hugging Face, Ollama, OpenCV'],
  ['Web and mobile', 'React, Next.js, Node.js, Flutter'],
  ['Backend and cloud', 'FastAPI, Flask, REST APIs, Firebase, Supabase'],
  ['Languages', 'Python, Java, Dart, JavaScript, SQL'],
]
