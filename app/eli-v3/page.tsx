import type { Metadata } from "next";

import { DOWNLOAD, REPO } from "../components/chrome";
import { ProductPage, type ProductInfo } from "../components/product";

/* Figures from ELI v3's own documents (README, blueprints/installation.md, models/MODEL_LICENSES.md) and
   its model catalogue (eli/core/model_download.py) as of 3.0.186. Screenshots are the program itself,
   taken offscreen from the release's window with an empty profile. */

export const metadata: Metadata = {
  title: "ELI v3 — the local AI assistant",
  description:
    "ELI v3 runs on your own computer: voice, vision, memory and 242 capabilities, any local GGUF model sized to your hardware, offline by default. Windows, macOS, Linux.",
};

const W = 1480, H = 920;

const p: ProductInfo = {
  kicker: "ELI v3 · the core · Windows · macOS · Linux",
  name: "ELI v3",
  price: "29.99",
  priceNote: "one computer · pay once · every 3.x update included · or €49.99 as the Suite with ELI VR and Creation Station",
  tagline:
    "An assistant that sees your screen, hears you, speaks back, remembers, and does 242 different things on your behalf — entirely on hardware you own.",
  intro: [
    "ELI is a whole pipeline, not a chat box: every turn is understood, the memory relevant to it is gathered, an action is chosen, and the result is checked against the evidence before it reaches you. Specialist agents run beside the model; grounding guards stop it claiming an action it never took.",
    "It is model-agnostic. Point it at any GGUF model, or let the setup offer one: open models for your hardware, from a computer with no graphics card of its own to a workstation, each tier's offered as fast, normal and large, each shown with where it would run on your computer and one recommended — and a vision model and the memory embedder chosen the same way. A mixture-of-experts model runs on a small graphics card with its experts in RAM — a 35B-A3B model on one 8 GB card.",
  ],
  shots: [
    { src: "/images/v3/model-chooser.webp", w: 1100, h: 720, alt: "ELI's first-launch model chooser: chat models by hardware tier and role, with tabs for vision and memory",
      caption: "First launch: the chat models for this computer's tier (here, an 8 GB graphics card) as fast, normal and large, each with where it would run, one recommended; vision and memory have tabs of their own. Each is Apache-2.0 or MIT, checked against its published checksum, and kept with its licence." },
    { src: "/images/v3/chat.webp", w: W, h: H, alt: "ELI's main window with the chat", caption: "The main window: chat, voice, wake word, reasoning modes and the switches for network, control, screen watching and gaze." },
    { src: "/images/v3/elis-world.webp", w: W, h: H, alt: "ELI's World: ELI's rooms and its state", caption: "ELI's World: the rooms ELI lives in, where it is, its expression and what it is attending to." },
    { src: "/images/v3/extensions.webp", w: W, h: H, alt: "Extensions: plugins, MCP servers and the marketplace", caption: "Extensions: plugins and MCP servers, each scanned, sandboxed and asking before it acts." },
    { src: "/images/v3/quick-actions.webp", w: W, h: H, alt: "Quick Actions board", caption: "Quick Actions: any of ELI's capabilities pinned to a board." },
    { src: "/images/v3/labs.webp", w: W, h: H, alt: "Labs scientific workspace", caption: "Labs: notebooks, Jupyter, a calculator, physics, file chat, simulations and training." },
    { src: "/images/v3/report-builder.webp", w: W, h: H, alt: "Report Builder", caption: "Report Builder: a brief and your sources in, a drafted, reviewed report out (Markdown, HTML, LaTeX, PDF, DOCX)." },
    { src: "/images/v3/coding.webp", w: W, h: H, alt: "Coding agent", caption: "The coding agent: it plans, writes, runs and repairs code against tests it writes, on your own model." },
    { src: "/images/v3/screen-vision.webp", w: W, h: H, alt: "Screen vision and OCR", caption: "Screen vision: ELI looks at the screen with a local vision model and OCR." },
    { src: "/images/v3/audit.webp", w: W, h: H, alt: "Orchestrator audit", caption: "Audit: a tamper-evident record of every turn, chained and verifiable." },
    { src: "/images/v3/welcome.webp", w: 980, h: 760, alt: "ELI's first-run welcome", caption: "A fresh install starts as a blank slate: nothing preloaded, no account." },
  ],
  features: [
    { title: "Voice", body: "Local speech recognition and synthesis: 36 voices in American and British English and Mandarin on any processor, and on a graphics card with room for it a more human voice in ten languages that can clone yours from a recording. A wake word you train." },
    { title: "Vision and gaze", body: "A local vision model reads documents, interfaces and anything on the screen, with OCR and an ambient mode. Eye tracking lets a spoken “click that” act where you are looking." },
    { title: "Memory", body: "A vector index, full-text search, a knowledge graph and working memory keep a living picture of you; “what did we talk about last week” is answered from the record." },
    { title: "242 capabilities", body: "Apps and windows, media, files, code, the web when you allow it, its own calendar and reminders, scheduled work overnight. If an app is missing it offers to install it." },
    { title: "Reasoning", body: "Five modes, Quick to Expert, chosen by how deep the question is; when the evidence is weak it gathers again before answering." },
    { title: "Any model, sized for you", body: "Any GGUF model; ELI plans GPU layers, context and batch from the machine it finds, splits across several cards, and keeps a mixture of experts' experts in RAM when the card cannot hold them." },
    { title: "Plugins and MCP", body: "Community tools in a click, or any MCP server — each scanned, contained, and granted only the categories you allow." },
    { title: "Fine-tuning", body: "LoRA and QLoRA training with a guided wizard on your own GPU. The dataset never leaves the disk." },
    { title: "Offline by default", body: "Every route out of the machine passes one guard and a process-wide socket failsafe. Your conversations live in a database on your disk; nothing is uploaded." },
  ],
  requirements: [
    ["Windows", "Windows 10 or 11, x64: installer, zip or portable. Windows on Arm: portable build."],
    ["macOS", "Apple silicon: .dmg."],
    ["Linux", "x86-64: AppImage (glibc 2.39 or newer: Ubuntu 24.04+, Debian 13+, Fedora 40+, Mint 22+), .deb, or the portable package with its own Python environment for older systems."],
    ["Processor", "Any 64-bit processor: the release carries llama.cpp's processor code for each level of x86 instructions and picks the one this processor runs."],
    ["Memory and disk", "Enough for the model you choose: the setup shows which models fit. The program is a 0.6–1.5 GB download; models are 2–77 GB."],
    ["Acceleration", "NVIDIA (CUDA) or AMD and Intel (Vulkan) through a one-time GPU pack, Apple Metal built in, or the processor alone."],
    ["Network", "Only to download the program, a model and the voice. Nothing at run time unless you allow it."],
    ["Windows note", "The builds are not yet code-signed: SmartScreen warns, and a PC with Smart App Control on refuses ELI's engine library (ELI opens and says so)."],
  ],
  hardware: {
    title: "Pick by the hardware you have",
    intro: "A computer whose graphics share its memory, or that has none (the processor alone, integrated graphics, a Mac), is the first tier; with a graphics card, the tier is the cards' free memory together. Each tier offers its models as fast, normal and large. Every model can be chosen on any machine; the setup says where each would run on yours.",
    table: {
      headers: ["Your computer", "Fast", "Normal", "Large"],
      rows: [
        ["No graphics card of its own: the processor, integrated graphics, a Mac", "Qwen3.5-2B, Gemma 4 E2B", "Qwen3.5-4B, Phi-4-mini, Ministral 3 3B", "gpt-oss-20b, Qwen3.6-35B-A3B (mixtures of experts, quick on the processor)"],
        ["A graphics card with up to 4 GB", "Qwen3.5-2B, Gemma 4 E2B", "Qwen3.5-4B, Phi-4-mini", "Qwen3.6-35B-A3B, gpt-oss-20b with their experts in RAM"],
        ["4 to 12 GB (an RTX 2060 Super, 3060, 4060)", "Qwen3.5-4B, Gemma 4 E4B", "Qwen3.5-9B, Ministral 3 8B, Gemma 4 12B", "Qwen3.6-35B-A3B, gpt-oss-20b (experts in RAM), Phi-4"],
        ["12 to 24 GB", "Qwen3.5-9B, gpt-oss-20b", "Ministral 3 14B, Phi-4, Qwen3.8-27B", "Qwen3.6-35B-A3B, Gemma 4 26B-A4B, Inkling 2 Mini"],
        ["24 GB or more", "Qwen3.6-35B-A3B, gpt-oss-20b", "Qwen3.8-27B, Gemma 4 31B, Olmo 3.1 32B", "gpt-oss-120b, Qwen3.5-122B-A10B, Mistral Small 4 119B"],
      ],
      note: "Every one is under Apache-2.0 or MIT, from its maker or unsloth on Hugging Face, pinned to a revision, checked by SHA-256 as it downloads and kept with its licence. Vision models (Qwen3.5 and Gemma 4, with their projectors) and five embedders for ELI's memory are offered the same way. Any other GGUF works too.",
    },
  },
  status: [
    "Current release: 3.0.186. Every release is built for Windows, macOS and Linux on GitHub's machines, and its installers are run there on each; day-to-day use is most tested on Linux x86-64 with NVIDIA.",
    "Seven days free from first use; then €29.99 for one computer, every 3.x update included. The ELI v3 Suite (€49.99) adds ELI VR and ELI Creation Station.",
  ],
  actions: [
    { label: "Try it free for 7 days", href: DOWNLOAD, primary: true },
    { label: "Pricing", href: "/#pricing" },
    { label: "Source on GitHub", href: REPO },
  ],
};

export default function Page() {
  return <ProductPage p={p} />;
}
