import type { Metadata } from "next";

import { DOWNLOAD, REPO } from "../components/chrome";
import { PRICE_LATER, ProductPage, type ProductInfo } from "../components/product";

/* Figures from ELI v3's own documents (README, blueprints/installation.md, models/MODEL_LICENSES.md) and
   its model catalogue (eli/core/model_download.py) as of 3.0.203. Screenshots are the program itself,
   taken offscreen from the release's window with an empty profile. */

export const metadata: Metadata = {
  title: "ELI v3 — the local AI assistant",
  description:
    "ELI v3 runs on your own computer: voice, vision, memory and 248 capabilities, any local GGUF model sized to your hardware, offline by default. Windows, macOS, Linux.",
};

const W = 1480, H = 920;

const p: ProductInfo = {
  kicker: "ELI v3 · the core · Windows · macOS · Linux",
  name: "ELI v3",
  price: PRICE_LATER, // "29.99"
  priceNote: "one computer · pay once · every 3.x update included · or the Suite with ELI VR and Creation Station", // the Suite: €49.99
  tagline:
    "An assistant that sees your screen, hears you, speaks back, remembers, and does 248 different things on your behalf — entirely on hardware you own.",
  intro: [
    "ELI is a whole pipeline, not a chat box: every turn is understood, the memory relevant to it is gathered, an action is chosen, and the result is checked against the evidence before it reaches you. Specialist agents run beside the model; grounding guards stop it claiming an action it never took.",
    "It is model-agnostic. Point it at any GGUF model, or let the setup offer one: open models for your hardware, from a computer with no graphics card of its own to a workstation, each tier's offered as fast, normal and large, each shown with where it would run on your computer and one recommended — and a vision model and the memory embedder chosen the same way. A mixture-of-experts model runs on a small graphics card with its experts in RAM — a 35B-A3B model on one 8 GB card.",
  ],
  stats: [
    { value: "248", label: "capabilities behind one typed or spoken interface" },
    { value: "22", label: "open chat models offered for your hardware, with 7 vision models and 5 memory embedders" },
    { value: "15", label: "specialist agents working beside the model on every turn" },
    { value: "0", label: "accounts, subscriptions or uploads: offline by default, enforced at the socket" },
  ],
  sections: [
    { kicker: "Sized to your computer", title: "It runs on the hardware you already have.",
      body: [
        "The first launch reads your computer and offers the open models that suit it, in three roles: fast, normal and large. Each is shown with where it would run (on the graphics card, split between card and memory, with a mixture of experts' experts in RAM, or on the processor), and one is recommended.",
        "Before anything loads, ELI's load plan measures the placement with llama.cpp itself: how many layers go on each card, how much context fits, which experts stay in RAM. Then it tells you what it chose and why, in a sentence, instead of failing halfway through a reply.",
      ],
      points: [
        "From a laptop with no graphics card to a multi-GPU workstation; NVIDIA, AMD, Intel, Apple silicon or the processor alone.",
        "Every model from its maker or unsloth on Hugging Face, pinned to a revision, checked by SHA-256, kept with its licence.",
        "Any other GGUF model works too: drop it in, and the same plan sizes it.",
      ],
      shot: { src: "/images/v3/model-chooser.webp", w: 1100, h: 720, alt: "The first-launch model chooser", caption: "The model chooser for an 8 GB card: fast, normal and large, each with where it would run here." } },
    { kicker: "Conversation", title: "A conversation that gets things done.",
      body: [
        "Talk or type. ELI reads what you say by its form (a command, a question, a remark) before any pattern sees your words, so “close Spotify” closes Spotify and “you didn't close Spotify” doesn't. Several commands in one message are carried out in order.",
        "Every turn runs a twelve-stage pipeline: the memory relevant to it is gathered, specialist agents work beside the model, and the reply is checked against the evidence before you see it. A sentence that claims something nothing backs is held back.",
      ],
      points: [
        "Five reasoning modes, Quick to Expert, chosen by how deep the question is.",
        "A wake word you train, that hears you over music; a voice that answers in 36 voices, or a more human one in ten languages on a capable GPU.",
        "Its own calendar and reminders, alarms, timers and jobs it runs overnight.",
      ],
      shot: { src: "/images/v3/chat.webp", w: W, h: H, alt: "ELI's main window with the chat", caption: "The main window: chat, voice, the reasoning mode and the switches for the network, control, screen watching and gaze." } },
    { kicker: "Memory", title: "It remembers you, on your disk.",
      body: [
        "A vector index, full-text search, a knowledge graph and working memory keep a living picture of you: your projects, preferences and the way you like answers. It is read on every turn, so you don't repeat yourself across sessions, and it changes as you do: current projects stay current, abandoned ones fade.",
        "Ask “what did we talk about last Tuesday?” and the answer comes from the record, with the dates. Ask what it knows about you and it shows you, sourced. Nothing of it leaves the machine.",
      ] },
    { kicker: "Your desktop", title: "It sees the screen and works the desktop.",
      body: [
        "A local vision model reads whatever is on the screen or in an image; OCR pulls text out of pictures; “find the button that says Export” finds it. Eye tracking with your webcam lets a spoken “click that” act where you are looking.",
        "ELI opens, closes, focuses and tiles your applications, types, clicks, sets the volume and plays your music. If an app isn't installed, it offers to install it, with your yes.",
      ],
      shot: { src: "/images/v3/screen-vision.webp", w: W, h: H, alt: "Screen vision and OCR", caption: "Screen vision: a local vision model and OCR, no cloud service." } },
    { kicker: "Writing", title: "Reports grounded in your own sources.",
      body: [
        "Give the Report Builder a brief and your sources (PDFs, data, code, notebooks) and ELI writes the document in stages: evidence, an outline, each section drafted against the evidence, then reviewed and revised. Every claim is tied to a source or marked as needing one; nothing is invented to fill a gap.",
        "Out come Markdown, HTML, LaTeX, PDF or Word. Any document converts between formats, and File Chat lets you talk to a file or a whole folder about what is actually in it.",
      ],
      shot: { src: "/images/v3/report-builder.webp", w: W, h: H, alt: "Report Builder", caption: "Report Builder: a brief and your sources in, a drafted and reviewed report out." } },
    { kicker: "Code", title: "A coding agent on your own model.",
      body: [
        "Describe a task and ELI plans it, splits it into a dependency graph, writes it, runs it in a sandbox against tests it writes, and repairs what fails, remembering the fix for next time. Point it at your files and it examines them, offers fixes, and applies only what you accept, reverting anything that breaks.",
      ],
      shot: { src: "/images/v3/coding.webp", w: W, h: H, alt: "The coding agent", caption: "The coding agent and its own editor." } },
    { kicker: "Anywhere at home", title: "Open ELI on your phone.",
      body: [
        "ELI's own web server puts it on any phone, tablet or browser on your home network: Settings → Web Server → Start shows a QR code. The model still runs on your computer; the phone is a window onto it, installable on its home screen.",
        "Ten tabs: a dashboard of cards you choose, chat with voice in and out, every command, ELI's own smart-home server, measured telemetry, shared research corpora, a tamper-evident audit trail, an admin console with roles, settings and pairing.",
      ],
      shot: { src: "/images/web/overview.webp", w: 1480, h: 920, alt: "ELI's web app overview", caption: "The web app's Overview: ELI's state, the agents on its bus, and a box to ask it anything." } },
    { kicker: "Extensions", title: "Add tools without handing over the keys.",
      body: [
        "Plugins and MCP servers from the marketplace or your own: each is scanned before it runs, contained, and granted only the categories of access you allow. ELI asks before a tool acts on your machine.",
      ],
      shot: { src: "/images/v3/extensions.webp", w: W, h: H, alt: "Extensions", caption: "Extensions: what is installed, what it may do, and where it came from." } },
    { kicker: "Accountable", title: "It shows its work.",
      body: [
        "Every turn is recorded: how it was routed, what ran, how long each part took, which model call wrote the reply. Ask why it was slow, or why it did something, and ELI answers from that record, not from a guess. The record is HMAC-chained, so an edited or deleted entry is detected.",
      ],
      shot: { src: "/images/v3/audit.webp", w: W, h: H, alt: "The audit record", caption: "Audit: every turn, chained and verifiable." } },
  ],
  steps: [
    { title: "Download", body: "The Windows installer, the macOS disk image, or the Linux AppImage, .deb or portable package: one download, no account." },
    { title: "Choose your models", body: "ELI reads your hardware and offers chat, vision and memory models for it, each with where it would run. Download any number." },
    { title: "It plans the load", body: "The load plan measures what fits on your cards and in memory and tells you what it chose before the model loads." },
    { title: "Talk or type", body: "A short, skippable introduction, then ask for anything: a question, a document, a command, several at once." },
    { title: "It acts and checks", body: "Commands run on your machine; replies are checked against the evidence; anything it can't back is held back." },
    { title: "It learns you", body: "Your preferences, projects and routines build up in its memory on your disk, and it offers to automate what you repeat." },
  ],
  faq: [
    { q: "Does anything leave my computer?", a: "Not unless you ask for something online (a web search, the news, downloading a model). ELI is offline by default, enforced at the network socket, and it tells you when it goes online. No account, no telemetry." },
    { q: "Will it run on my computer?", a: "On Windows 10 or 11, macOS on Apple silicon (14 or newer) or Intel (13.5 or newer), or Linux x86-64. With no graphics card it runs on the processor; with one it uses NVIDIA, AMD or Intel cards, or Apple's Metal. The model chooser shows which models fit and where each would run." },
    { q: "Can I use my own model?", a: "Yes: any GGUF chat model. The offered ones are a starting point; drop any .gguf into the models folder and the load plan sizes it to your hardware." },
    { q: "Windows refuses to run it. Why?", a: "ELI's Windows builds aren't code-signed yet. Where Windows' Smart App Control is on, it refuses unsigned programs; the installer warns you, and ELI says so when it opens. For ELI to run there, Smart App Control has to be off (Windows Security → App & browser control)." },
    { q: "macOS says it cannot verify ELI.", a: "ELI isn't notarized by Apple yet. Click Done, then open System Settings → Privacy & Security and click Open Anyway, once." },
    { q: "What happens after the trial?", a: "Seven days free from first use, then a licence for each computer, paid once, with every 3.x update included; its price is to be confirmed. The key is checked on your machine; nothing phones home." }, // €29.99
    { q: "Can I move it to a new computer?", a: "Yes. Deactivate it on the old one and send us the new one's activation code: you get that computer's own key." },
    { q: "How is it different from ELI v2?", a: "ELI v2 is the free, open-source edition (AGPL-3.0). ELI v3 is the paid edition, where the new work lands first: the model chooser for every kind of computer, the measured load plan, the command parser that reads what you mean before any rule, bundles such as ELI VR and Creation Station, and support." },
  ],
  shots: [
    { src: "/images/v3/model-chooser.webp", w: 1100, h: 720, alt: "ELI's first-launch model chooser: chat models by hardware tier and role, with tabs for vision and memory",
      caption: "First launch: the chat models for this computer's tier (here, an 8 GB graphics card) as fast, normal and large, each with where it would run, one recommended; vision and memory have tabs of their own. Each is Apache-2.0 or MIT, checked against its published checksum, and kept with its licence." },
    { src: "/images/v3/chat.webp", w: W, h: H, alt: "ELI's main window with the chat", caption: "The main window: chat, voice, wake word, reasoning modes and the switches for network, control, screen watching and gaze." },
    { src: "/images/v3/elis-world.webp", w: W, h: H, alt: "ELI's World: ELI's rooms and its state", caption: "ELI's World: ELI's rooms, which one it is in, its expression and what it is attending to." },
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
    { title: "248 capabilities", body: "Apps and windows, media, files, code, the web when you allow it, its own calendar and reminders, scheduled work overnight. If an app is missing it offers to install it." },
    { title: "Reasoning", body: "Five modes, Quick to Expert, chosen by how deep the question is; when the evidence is weak it gathers again before answering." },
    { title: "Any model, sized for you", body: "Any GGUF model; ELI plans GPU layers, context and batch from the machine it finds, splits across several cards, and keeps a mixture of experts' experts in RAM when the card cannot hold them." },
    { title: "Plugins and MCP", body: "Community tools in a click, or any MCP server — each scanned, contained, and granted only the categories you allow." },
    { title: "Fine-tuning", body: "LoRA and QLoRA training with a guided wizard on your own GPU. The dataset never leaves the disk." },
    { title: "Offline by default", body: "Every route out of the machine passes one guard and a process-wide socket failsafe. Your conversations live in a database on your disk; nothing is uploaded." },
  ],
  requirements: [
    ["Windows", "Windows 10 or 11, x64: installer, zip or portable. Windows on Arm: portable build."],
    ["macOS", "Apple chip (M1 or later): macOS 14 or newer. Intel: macOS 13.5 or newer, no image generation. A .dmg for each."],
    ["Linux", "x86-64: AppImage (glibc 2.39 or newer: Ubuntu 24.04+, Debian 13+, Fedora 40+, Mint 22+), .deb, or the portable package with its own Python environment for older systems."],
    ["Processor", "Any 64-bit processor: the release carries llama.cpp's processor code for each level of x86 instructions and picks the one this processor runs."],
    ["Memory and disk", "Enough for the model you choose: the setup shows which models fit. The program is a 0.6–1.5 GB download; models are 2–77 GB."],
    ["Acceleration", "NVIDIA (CUDA) or AMD and Intel (Vulkan) through a GPU pack fetched once, on an Intel Mac Vulkan for its graphics card, Apple Metal built in on Apple chips, or the processor alone. Each card is tested on your computer before ELI uses it."],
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
    "Current release: 3.0.203. Every release is built for Windows, macOS and Linux on GitHub's machines, and its installers are run there on each; day-to-day use is most tested on Linux x86-64 with NVIDIA.",
    "Seven days free from first use; then a licence for one computer, every 3.x update included; its price is to be confirmed. The ELI v3 Suite adds ELI VR and ELI Creation Station.", // €29.99, the Suite €49.99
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
