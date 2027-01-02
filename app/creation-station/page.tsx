import type { Metadata } from "next";

import { DOWNLOAD } from "../components/chrome";
import { PRICE_LATER, ProductPage, type ProductInfo } from "../components/product";

/* Figures from ELI Creation Station's README, docs/HARDWARE.md, docs/MODELS.md and its engines at 0.3.7.
   Screenshots are the program itself, taken offscreen with an empty profile and no model. */

export const metadata: Metadata = {
  title: "ELI Creation Station — a studio on your own computer",
  description:
    "Posts for eight platforms, films and ads with sound, music, sound effects, image editing, platform cards and games, made on your own computer with ELI beside you.",
};

const W = 1480, H = 920;

const p: ProductInfo = {
  kicker: "Add-on · ELI Creation Station 0.3.7 · Windows · macOS · Linux",
  name: "ELI Creation Station",
  price: PRICE_LATER, // "19.99"
  priceNote: "one computer · pay once · updates through 1.x · included in the ELI v3 Suite", // the Suite: €49.99
  tagline: "A desktop studio on your own machine: posts for every platform, films and ads with sound, music, games and code, with ELI beside you on the project.",
  intro: [
    "It runs on its own with its own licence, or ELI v3 opens it in place of its own window and lends it ELI v3's model, voices and hearing. One main language model stays loaded; heavier specialists load only for the job that needs them.",
    "Each machine is placed in a tier, from processor only to workstation, and anything this machine cannot run is shown greyed with the reason. Every output is recorded with the models that made it and their licences, in a tamper-evident ledger.",
  ],
  stats: [
    { value: "8", label: "social platforms written for from one brief, each within its own limit" },
    { value: "10", label: "film and ad templates, exported as one MP4 with picture, voice, music and captions" },
    { value: "8", label: "moods of music composed on your computer, no model needed" },
    { value: "6", label: "ready-made browser games, and a studio to design your own" },
  ],
  sections: [
    { kicker: "Socials", title: "One brief, every platform.",
      body: [
        "Write once and get posts for X, Threads, Bluesky, Instagram, TikTok, LinkedIn, Facebook and YouTube, each within that platform's limit and in your brand's voice. A content calendar with a month view keeps them planned and exports to any calendar app.",
        "Platform cards cut one picture to each platform's shape (4:5, 9:16, 16:9, square) with your words, a colour look and your logo. Creation Station never posts for you and never reads your accounts.",
      ],
      shot: { src: "/images/creation/socials.webp", w: W, h: H, alt: "The Socials studio", caption: "Socials: posts for eight platforms from one brief." } },
    { kicker: "Film", title: "Films and ads with sound, on any machine.",
      body: [
        "Scenes, camera moves, transitions, on-screen words and a colour look on a timeline of picture, voice, music, effects and captions, with a preview that plays exactly what will be written. Ten templates, from a product launch ad to a cinematic trailer, in the shapes each platform shows best.",
        "The 1-click ad maker asks a few questions, then plans the ad, makes a picture for every scene, has a voice read it, composes music under it, adds captions and writes the MP4. Captions are also saved as .srt and .vtt.",
      ],
      shot: { src: "/images/creation/film.webp", w: W, h: H, alt: "The Film studio", caption: "Film: plan, produce and export one MP4." } },
    { kicker: "Audio", title: "Voice-overs, music and sound effects.",
      body: [
        "Voice-overs in ELI v3's voices when ELI v3 runs on the computer, in Piper voices you have, or in the computer's own speech; ELI can write the script from a brief. Music is composed on the machine itself in eight moods, from three seconds to ten minutes, with tempo, key and instruments chosen.",
      ],
      shot: { src: "/images/creation/audio.webp", w: W, h: H, alt: "The Audio studio", caption: "Audio: voice-overs, music and effects." } },
    { kicker: "Images and editing", title: "Pictures and edits without a cloud service.",
      body: [
        "The procedural renderer makes scenes, posters, emblems and abstracts from your words on every machine, with a style, a kind of picture and a palette; up to eight per job. The editor crops to each platform's shape, applies ten colour looks, and adds words and your logo, without touching the original.",
        "A local diffusion image model is supported through a worker process; in this release it is not yet set up for you, so pictures come from the procedural renderer out of the box.",
      ],
      shot: { src: "/images/creation/editing.webp", w: W, h: H, alt: "The Editing studio", caption: "Editing: crops, colour looks, words and your logo." } },
    { kicker: "Games and code", title: "Play, design and build.",
      body: [
        "Six ready-made games play in a browser on any machine. With a main language model, the Games studio designs one from a pitch, and the coding agent writes and runs code and its tests.",
      ],
      shot: { src: "/images/creation/games.webp", w: W, h: H, alt: "The Games studio", caption: "Games: ready-made ones, or design your own." } },
  ],
  faq: [
    { q: "Do I need ELI v3?", a: "No. Creation Station runs on its own with its own licence. With ELI v3 installed, ELI v3 opens it in place of its own window and lends it its model, voices and hearing. From ELI v3 3.0.205 you can also ask ELI for a tune, a post, a picture, a video advert or a game, and Creation Station makes it." },
    { q: "What can my computer run?", a: "It places your machine in a tier, from processor only to workstation, and shows anything it cannot run greyed out with the reason. Films, music, effects, procedural images, editing, platform cards and the ready-made games run on any machine; writing posts, game design and the coding agent need a main language model." },
    { q: "Does it post to my accounts?", a: "No. It writes the posts and plans them on a calendar you can export; it never posts for you and never reads your accounts." },
    { q: "Where do my files go?", a: "Nowhere but your disk. Every output is recorded with the models that made it and their licences, in a tamper-evident ledger on your computer." },
    { q: "Is it included in the Suite?", a: "Yes: the ELI v3 Suite is ELI v3 with ELI VR and Creation Station. On its own it is for one computer, paid once; prices are to be confirmed." }, // Suite €49.99, on its own €19.99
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
    ["Systems", "Windows 10 or 11, x64 (installer); macOS 14 or newer on Apple silicon or 13.5 or newer on Intel (.dmg); Linux x86-64 with glibc 2.35 or newer (AppImage, .run, .deb, archive)."],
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
      note: "Image, video, music and 3D models are planned for later releases: 0.3.7 makes images procedurally and does not download models yet.",
    },
  },
  status: [
    "Version 0.3.7. Run on real hardware on Linux with NVIDIA; processor-only runs are tested in CI on Linux, Windows and macOS.",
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
