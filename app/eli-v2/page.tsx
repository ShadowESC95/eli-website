import type { Metadata } from "next";

import { ProductPage, type ProductInfo } from "../components/product";

/* Figures from ELI v2's README, LICENSE and pyproject.toml at 2.5.43. Screenshots are the program itself,
   taken offscreen with an empty profile. */

export const metadata: Metadata = {
  title: "ELI v2 — free and open source",
  description:
    "ELI v2: the free, open-source (GNU AGPL 3.0) edition of the local AI assistant. Any local GGUF model, offline by default, on Windows, macOS and Linux.",
};

const W = 1480, H = 920;
const V2 = "https://github.com/ShadowESC95/ELI_v2.0";

const p: ProductInfo = {
  kicker: "Free · open source (AGPL-3.0) · ELI v2 2.5.43 · Windows · macOS · Linux",
  name: "ELI v2",
  price: "",
  priceNote: "GNU AGPL 3.0: use it, change it and share it, at no cost — with its source",
  tagline: "The earlier generation of ELI, free and open source: a strictly local, private AI assistant and cognitive runtime.",
  intro: [
    "ELI v2 holds a real conversation, drives your computer, reads your screen and your documents, writes and fixes code, and builds up a private picture of you the more you use it — running entirely on your own machine, offline by default and enforced at the network socket.",
    "Point it at any local GGUF model and it tunes itself to your hardware, from a laptop to a multi-GPU tower. It keeps receiving fixes; new features go into ELI v3.",
  ],
  shots: [
    { src: "/images/v2/chat.webp", w: W, h: H, alt: "ELI v2's main window", caption: "The main window: chat, voice, wake word and the switches for network, control, screen watching and gaze." },
    { src: "/images/v2/elis-world.webp", w: W, h: H, alt: "ELI's World in v2", caption: "ELI's World: the rooms and ELI's state." },
    { src: "/images/v2/image-studio.webp", w: W, h: H, alt: "The Image Studio", caption: "Image Studio: local image generation, procedural or with a diffusion model of your own." },
    { src: "/images/v2/quick-actions.webp", w: W, h: H, alt: "Quick Actions", caption: "Quick Actions: any capability pinned to a board." },
    { src: "/images/v2/labs.webp", w: W, h: H, alt: "Labs", caption: "Labs: notebooks, calculator, physics, file chat, simulations and training." },
    { src: "/images/v2/report-builder.webp", w: W, h: H, alt: "Report Builder", caption: "Report Builder: from a brief and your sources to a drafted report." },
  ],
  features: [
    { title: "Free and open", body: "GNU AGPL 3.0: read every line, change it and share it; what you share comes with its source, under the same licence and a name of its own. The source and every release are on GitHub." },
    { title: "Local and private", body: "Inference and memory on your own machine; offline by default, enforced at the network socket." },
    { title: "Any GGUF model", body: "Any local model, tuned to your hardware: GPU layers, context and batch planned from what it finds." },
    { title: "Voice, vision, memory", body: "Speech in and out, screen reading, and a long-term memory of you." },
    { title: "It acts", body: "Drives apps and windows, files and media, writes and fixes code." },
    { title: "Kept working", body: "Fixes keep coming to v2; ELI v3 is where new work goes." },
  ],
  requirements: [
    ["Windows", "Windows 10 or 11, x64: installer, zip or portable; Windows on Arm: portable build."],
    ["macOS", "Apple silicon: .dmg."],
    ["Linux", "x86-64: AppImage, .deb, or the portable package."],
    ["From source", "Python 3.10 or newer."],
    ["Acceleration", "CUDA, Vulkan or Metal, or the processor alone."],
    ["Memory and disk", "Enough for the model you choose; the program is a 0.6–1.9 GB download, by system."],
  ],
  status: [
    "ELI v2 is the free edition: no licence key, no trial, no account.",
  ],
  actions: [
    { label: "Download from GitHub", href: `${V2}/releases/latest`, primary: true },
    { label: "Source", href: V2 },
    { label: "Compare with ELI v3", href: "/eli-v3/" },
  ],
};

export default function Page() {
  return <ProductPage p={p} />;
}
