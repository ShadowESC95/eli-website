import type { Metadata } from "next";

import { DOWNLOAD } from "../components/chrome";
import { ProductPage, type ProductInfo } from "../components/product";

/* Figures from ELI Creation Station's README, docs/HARDWARE.md, docs/MODELS.md and its engines at 0.3.4.
   Screenshots are the program itself, taken offscreen with an empty profile and no model. */

export const metadata: Metadata = {
  title: "ELI Creation Station — a studio on your own computer",
  description:
    "Posts for eight platforms, films and ads with sound, music, sound effects, image editing, platform cards and games, made on your own computer with ELI beside you.",
};

const W = 1480, H = 920;

const p: ProductInfo = {
  kicker: "Add-on · ELI Creation Station 0.3.4 · Windows · macOS · Linux",
  name: "ELI Creation Station",
  price: "19.99",
  priceNote: "one computer · pay once · updates through 1.x · included in the €49.99 ELI v3 Suite",
  tagline: "A desktop studio on your own machine: posts for every platform, films and ads with sound, music, games and code, with ELI beside you on the project.",
  intro: [
    "It runs on its own with its own licence, or ELI v3 opens it in place of its own window and lends it ELI v3's model, voices and hearing. One main language model stays loaded; heavier specialists load only for the job that needs them.",
    "Each machine is placed in a tier, from processor only to workstation, and anything this machine cannot run is shown greyed with the reason. Every output is recorded with the models that made it and their licences, in a tamper-evident ledger.",
  ],
  shots: [
    { src: "/images/creation/home.webp", w: W, h: H, alt: "Creation Station's home: what will you make today?", caption: "Home: tell ELI what you want, or start a film or an ad in the shape each platform shows best." },
    { src: "/images/creation/socials.webp", w: W, h: H, alt: "The Socials studio", caption: "Socials: posts for X, Threads, Bluesky, Instagram, TikTok, LinkedIn, Facebook and YouTube from one brief, each within its limit, in your brand's voice." },
    { src: "/images/creation/film.webp", w: W, h: H, alt: "The Film studio", caption: "Film: plan, produce and export one MP4 with picture, voice, music, effects and captions." },
    { src: "/images/creation/games.webp", w: W, h: H, alt: "The Games studio", caption: "Games: design one from a pitch, or play the ready-made ones in a browser." },
    { src: "/images/creation/images.webp", w: W, h: H, alt: "The Images studio", caption: "Images: the procedural renderer on any machine, in shapes and styles." },
    { src: "/images/creation/editing.webp", w: W, h: H, alt: "The Editing studio", caption: "Editing: crop to a platform's shape, ten colour looks, words and a logo; non-destructive." },
    { src: "/images/creation/audio.webp", w: W, h: H, alt: "The Audio studio", caption: "Audio: voice-overs, music in eight moods and sound effects." },
    { src: "/images/creation/coding.webp", w: W, h: H, alt: "The Coding studio", caption: "Coding: the coding agent writes and runs the code and its tests on your main model." },
  ],
  features: [
    { title: "Posts for eight platforms", body: "From one brief, written within each platform's limit and in your brand voice (needs a main model); a content calendar that exports to any calendar app. It does not post for you or read your accounts." },
    { title: "Films and ads with sound", body: "Ten templates — product launch, social, story, promo, trailer, explainer, customer story, channel intro and more — scenes, camera moves, words, colour looks, voice, music, effects and captions, exported as one MP4. A 1-click ad maker. Any machine." },
    { title: "Music and sound", body: "Music in eight moods, sound effects and voice-overs, made on the computer. Any machine." },
    { title: "Images and editing", body: "Procedural images in shapes and styles, and an editor with ten colour looks, crops for each platform, words and your logo. Any machine." },
    { title: "Platform cards and brand kit", body: "One picture cut to each platform's shape with your words, look and logo; a brand kit (name, voice, colours, logo, hashtags) the studios share." },
    { title: "Games and code", body: "Six ready-made browser games on any machine; game design and the coding agent with a main model." },
    { title: "Honest about the machine", body: "Tiers from processor only to workstation; what this computer cannot run is shown greyed with why." },
    { title: "Every output accounted for", body: "Each output carries the models that made it and their licences, and an entry in a tamper-evident ledger." },
  ],
  requirements: [
    ["Systems", "Windows 10 or 11, x64 (installer); macOS on Apple silicon or Intel (.dmg); Linux x86-64 with glibc 2.35 or newer (AppImage, .run, .deb, archive)."],
    ["Disk", "85–230 MB to download, depending on the system; models are extra (a 4B main model is about 2.5 GB)."],
    ["Main model", "Optional. Films, ads, music, effects, editing, procedural images, platform cards and the ready-made games need none. Posts, game design and coding need one: a GGUF already on the machine, a local model server (Ollama, LM Studio, a llama.cpp server, vLLM) or ELI v3's model. A 4B model wants about 6 GB of RAM."],
    ["ELI v3", "Not needed. Captions made from a recording need ELI v3 running."],
    ["Network", "None: no licence server and no network calls."],
  ],
  hardware: {
    title: "Tiers, by the machine",
    table: {
      headers: ["Tier", "Typical hardware", "What runs well"],
      rows: [
        ["T0 processor only", "Older laptops, virtual machines", "Writing and code with a small main model, procedural images, editing, films and animatics"],
        ["T1 integrated or small", "Apple M-series with 8 GB, integrated graphics, 4 GB cards", "The above, faster"],
        ["T2 6–12 GB", "RTX 2060–4060, RX 6600–7600, Arc A750, Apple silicon with 16 GB", "An 8B main model"],
        ["T3 12–24 GB", "RTX 4070 Ti–4080, RX 7900, Apple silicon with 32 GB", "A 14B main model"],
        ["T4 24 GB or more", "Workstations, several cards, Apple silicon with 64 GB+", "The largest main models, several specialists at once"],
      ],
      note: "Image, video, music and 3D models are planned for later releases: 0.3.4 makes images procedurally and does not download models yet.",
    },
  },
  status: [
    "Version 0.3.4. Run on real hardware on Linux with NVIDIA; processor-only runs are tested in CI on Linux, Windows and macOS.",
    "The builds are not code-signed: Windows and macOS warn on first launch.",
  ],
  actions: [
    { label: "Download", href: DOWNLOAD, primary: true },
    { label: "Pricing", href: "/#pricing" },
  ],
};

export default function Page() {
  return <ProductPage p={p} />;
}
