import type { Metadata } from "next";

import { ProductPage, type ProductInfo } from "../components/product";

/* Figures from ELI v2's README, LICENSE and pyproject.toml at 2.5.58. Screenshots are the program itself,
   taken offscreen with an empty profile. */

export const metadata: Metadata = {
  title: "ELI v2 — free and open source",
  description:
    "ELI v2: the free, open-source (GNU AGPL 3.0) edition of the local AI assistant. Any local GGUF model, offline by default, on Windows, macOS and Linux.",
};

const W = 1480, H = 920;
const V2 = "https://github.com/ShadowESC95/ELI_v2.0";

const p: ProductInfo = {
  kicker: "Free · open source (AGPL-3.0) · ELI v2 2.5.58 · Windows · macOS · Linux",
  name: "ELI v2",
  price: "",
  priceNote: "GNU AGPL 3.0: use it, change it and share it, at no cost — with its source",
  tagline: "The earlier generation of ELI, free and open source: a strictly local, private AI assistant and cognitive runtime.",
  intro: [
    "ELI v2 holds a real conversation, drives your computer, reads your screen and your documents, writes and fixes code, and builds up a private picture of you the more you use it — running entirely on your own machine, offline by default and enforced at the network socket.",
    "Point it at any local GGUF model and it tunes itself to your hardware, from a laptop to a multi-GPU tower. It keeps receiving fixes; new features go into ELI v3.",
  ],
  stats: [
    { value: "232", label: "capabilities in 17 areas, behind one typed or spoken interface" },
    { value: "€0", label: "no licence key, no trial, no account" },
    { value: "AGPL", label: "version 3 only: the source of every release is public" },
    { value: "10", label: "tabs in its web app for your phone and browsers at home" },
  ],
  sections: [
    { kicker: "Conversation", title: "A local assistant that does things.",
      body: [
        "Talk or type. ELI v2 holds a real conversation and acts on your computer: it opens and arranges applications, plays media, reads and writes files, looks at your screen and writes and fixes code. A wake word you can set, speech in and out, and a long-term memory of you, all on your own machine.",
      ],
      shot: { src: "/images/v2/chat.webp", w: W, h: H, alt: "ELI v2's main window", caption: "The main window: chat, voice, the wake word and the switches for the network, control, screen watching and gaze." } },
    { kicker: "Images", title: "Its own image studio.",
      body: [
        "ELI v2 makes pictures on your computer: a procedural renderer that needs no model, or a diffusion model of your own. (In ELI v3, the studio has grown into ELI Creation Station.)",
      ],
      shot: { src: "/images/v2/image-studio.webp", w: W, h: H, alt: "The Image Studio", caption: "Image Studio." } },
    { kicker: "Work", title: "Reports, code and a scientific workspace.",
      body: [
        "The Report Builder turns a brief and your sources into a drafted, reviewed document. Labs gathers notebooks, Jupyter, a calculator, physics, file chat, simulations and model training in one place.",
      ],
      shot: { src: "/images/v2/report-builder.webp", w: W, h: H, alt: "Report Builder", caption: "Report Builder." } },
  ],
  faq: [
    { q: "Is it really free?", a: "Yes. ELI v2 is free and open source under the GNU AGPL, version 3 only: use it, change it and share it. If you share a changed version, it comes with its source, under the same licence, and with a name of its own." },
    { q: "How is it different from ELI v3?", a: "ELI v3 is the paid edition, where new work lands first: the model chooser for every kind of computer, the measured load plan, the command parser, bundles such as ELI VR and Creation Station, and support. ELI v2 keeps receiving fixes." },
    { q: "Windows refuses to run it.", a: "With Smart App Control on, Windows runs a program it does not already know only when it is code-signed. Setup says so before it installs, and ELI says so if Windows refuses its engine. The release pipeline is ready to sign v2 through SignPath's free programme for open-source projects; until that is approved, the builds are unsigned." },
    { q: "Can I contribute?", a: "Yes: issues and pull requests on GitHub, under the same AGPL terms. What is contributed to v2 stays in v2." },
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
    ["macOS", "Apple chip (M1 or later): macOS 14 or newer. Intel: macOS 13.5 or newer, no image generation. A .dmg for each."],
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
