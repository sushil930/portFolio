export type AsciiSceneId =
  | 'creationHands'
  | 'davidBust'
  | 'peonyCV'
  | 'soaringWing'
  | 'reachingHands'
  | 'kvMesh'
  | 'visionAttn'
  | 'astGraph'
  | 'edgeRag';

export type AsciiRenderMode = 'density' | 'bayer' | 'contour';

export interface LatestCommit {
  sha: string;
  shortSha: string;
  message: string;
  date: string;
  author: string;
  url: string;
}

export interface ProjectCaseStudy {
  id: string;
  objectLabel: string;
  fileName: string;
  statusTag: string;
  confidence: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  featured?: boolean;
  scene: AsciiSceneId;
  summary: string;
  problem: string;
  architecture: string;
  highlights?: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  asciiDiagram: string;
  repoUrl: string;
  paperUrl: string;
  liveUrl?: string;
  stars?: number;
  defaultBranch?: string;
  latestCommit?: LatestCommit | null;
  readme?: string;
}

export interface CapabilityDomain {
  code: string;
  title: string;
  latencyTarget: string;
  tools: string[];
  description: string;
}

export const PORTFOLIO_CONFIG = {
  brand: {
    handle: 'kai.vance',
    division: 'AI systems',
    fullName: 'Kai Vance',
    role: 'AI Systems & Inference Engineer',
    tagline:
      'Building low-latency LLM runtimes, multimodal vision pipelines, and typed agentic software.',
    location: 'San Francisco',
    availability: 'Selective contracts · Q1–Q2',
    email: 'kai@kaivance.dev',
    github: 'https://github.com/kaivance-ai',
    xHandle: 'https://x.com/kaivance_dev',
    huggingface: 'https://huggingface.co/kaivance',
    edition: '2026',
  },

  hero: {
    eyebrow: 'San Francisco · Systems & Inference',
    titleLine1: 'Inference & perception,',
    titleLine2: 'built close to the hardware',
    titleLine3: '',
    description:
      'Low-level CUDA kernels, token-pruned vision pipelines, and AST-constrained code agents engineered for predictable latency.',
    ctaPrimary: 'View selected work',
    ctaSecondary: 'Open CLI',
    hudObjects: [
      {
        id: 'obj-1',
        label: '01',
        file: 'human_intent.vec',
        note: 'prompt topology',
        box: { left: '6%', top: '24%', width: '34%', height: '38%' },
      },
      {
        id: 'obj-2',
        label: '02',
        file: 'weights_fp8.bin',
        note: 'aligned fp8 tensor',
        box: { left: '58%', top: '34%', width: '36%', height: '42%' },
      },
    ],
  },

  projects: [] as ProjectCaseStudy[],

  capabilities: [
    {
      code: '01',
      title: 'Inference & kernels',
      latencyTarget: '< 40 ms TTFT',
      tools: ['PyTorch 2.x', 'Triton', 'CUDA', 'vLLM', 'TensorRT-LLM', 'Rust'],
      description:
        'Custom FP8/INT4 quantization kernels, speculative decoding pipelines, and multi-node KV-cache routing built for predictable tail latency.',
    },
    {
      code: '02',
      title: 'Multimodal & vision',
      latencyTarget: '60 fps shader & VLM',
      tools: ['ViT / SigLIP', 'ONNX', 'WebGPU', 'OpenCV', 'GLSL', 'Bayer DSP'],
      description:
        'Spatial grounding transformers, OCR patch pruning, procedural dithering engines, and real-time computer vision inspection overlays.',
    },
    {
      code: '03',
      title: 'Agentic systems',
      latencyTarget: 'Typed AST checks',
      tools: ['TypeScript', 'MCP', 'Tree-sitter', 'Evals', 'Firecracker', 'SQLite'],
      description:
        'Tool-use execution loops constrained by compiler grammars, microVM sandbox verification, and replayable telemetry traces.',
    },
    {
      code: '04',
      title: 'Interfaces & tooling',
      latencyTarget: 'Canvas 2D & WASM',
      tools: ['React 19', 'TypeScript', 'WebAssembly', 'Tailwind', 'WebSockets', 'Canvas 2D'],
      description:
        'Editorial developer interfaces, streaming token visualizers, keyboard-first command palettes, and responsive canvas tooling.',
    },
  ] as CapabilityDomain[],

  manifesto: {
    kicker: 'Engineering notes',
    title: 'Craft close to the hardware',
    subtitle: 'Why fewer abstractions ship faster and break less',
    paragraphs: [
      'Dependable AI software rarely starts with another orchestration wrapper. Most tail-latency spikes and silent bugs live in unmeasured memory copies, loose schemas, and interfaces that hide underlying state from the operator.',
      'When you can inspect the exact bytes moving through a KV cache, measure pruned vision tokens directly, or constrain model output against a syntax tree before execution, debugging returns to deterministic engineering.',
      'The visual studies on this site follow the same rule: quiet typography paired with real-time ASCII geometry and interactive Canvas 2D fields, without heavy visual noise.',
    ],
    stats: [
      { label: 'Open-source stars', value: '8.4K+' },
      { label: 'Tokens served daily', value: '1.9B' },
      { label: 'Production uptime', value: '99.98%' },
    ],
  },
} as const;
