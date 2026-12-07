import type { Metadata } from "next";

import { DOWNLOAD } from "../components/chrome";
import { ProductPage, type ProductInfo } from "../components/product";

/* Figures from ELI v3's api/server.py, docs/SERVER_AND_WEB_APP.md and clients/mobile/README.md at 3.0.186.
   Screenshots are the web app itself, served by ELI v3 from an empty profile with no model loaded. */

export const metadata: Metadata = {
  title: "ELI on your network — the web app and home server",
  description:
    "ELI's own web server puts ELI on any phone, tablet or browser at home: chat with voice, every command, a smart-home server, measured telemetry, shared research, a tamper-evident audit trail and roles. The AI stays on your computer.",
};

const W = 1480, H = 920;

const p: ProductInfo = {
  kicker: "Included with ELI v3 and ELI v2 · any browser on your network",
  name: "ELI on your network",
  price: "",
  priceText: "Included",
  priceNote: "part of ELI v3 and of ELI v2 · no account · nothing leaves your home network",
  tagline:
    "ELI's own web server puts ELI on any phone, tablet or browser in your home. The AI keeps running on your computer; the browser is a window onto it.",
  intro: [
    "In the desktop app, Settings → Web Server → Start shows a QR code: scan it with your phone and ELI opens, installable on the home screen like an app. Or run it without the desktop app: scripts/eli_serve.sh for this computer only, --lan for your home network.",
    "It is locked down by default: on this computer alone until you open it to the network, and then every action needs a token. It answers only to its own address, so a web page you visit cannot drive it through your browser. Nothing goes to the internet.",
  ],
  stats: [
    { value: "10", label: "tabs: dashboard, chat, commands, home, system, research, audit, admin, settings, connect" },
    { value: "3", label: "roles for the people you let in (admin, member, viewer), each person with their own token" },
    { value: "0", label: "cloud services: speech is transcribed and spoken by ELI's own local models" },
    { value: "1", label: "QR code to open it on a phone; installable on the home screen" },
  ],
  sections: [
    { kicker: "Overview", title: "A dashboard you arrange yourself.",
      body: [
        "Cards you choose and order: ask ELI anything, the agents working on its bus, the model and runtime, live vitals, goals and scheduled tasks, what is playing, rooms, scenes and automations, research corpora, whether the internet is on and what went out, and the integrity of the audit trail.",
      ],
      shot: { src: "/images/web/overview.webp", w: W, h: H, alt: "The Overview tab", caption: "Overview: ELI's state at a glance, and a box to ask it anything." } },
    { kicker: "Chat and commands", title: "Talk to ELI from the sofa.",
      body: [
        "Replies stream in as they are written, with markdown and code, several conversations, stop and regenerate. Tap the microphone to speak: your phone's audio is transcribed by ELI's own Whisper model on your computer, and with “Speak replies” ticked the answer comes back in ELI's own voice. Nothing passes through a cloud service.",
        "The Commands tab lists every one of ELI's actions with example phrases, searchable; tap a phrase to drop it into the chat.",
      ],
      shot: { src: "/images/web/commands.webp", w: W, h: H, alt: "The Commands tab", caption: "Commands: all 220 documented actions, by area, with example phrases." } },
    { kicker: "Home", title: "A smart-home server of its own.",
      body: [
        "ELI keeps its own device registry and talks to devices directly over MQTT, the open standard of ESPHome, Tasmota and Zigbee2MQTT: no Home Assistant needed, no vendor cloud. It finds brokers and devices on your network, groups them into rooms, and runs scenes and automations triggered by a time, sunrise or sunset worked out from your location on the computer itself, or a device turning on or off.",
        "Wi-Fi, Bluetooth speakers and headphones and where sound plays are set up from the same tab. ELI learns how you use your devices and suggests automations; accept one and it is scheduled for real.",
      ],
      shot: { src: "/images/web/home.webp", w: W, h: H, alt: "The Home tab", caption: "Home: Wi-Fi, Bluetooth, sound and the devices on your network, set up in one place." } },
    { kicker: "Research", title: "Shared document collections with citations.",
      body: [
        "Everyone on the server can add documents and notes to a shared corpus and ask questions answered only from those sources, with citations, on ELI's own embedder. Every contribution is attributed in the audit trail. Documents never mix with ELI's memory, and the server reads only from the folder you allow.",
      ],
      shot: { src: "/images/web/research.webp", w: W, h: H, alt: "The Research tab", caption: "Research: documents, ingest, questions and the activity of each corpus." } },
    { kicker: "System", title: "Telemetry that is measured, not guessed.",
      body: [
        "GPU temperature, use and memory, processor load and temperature, RAM, the loaded model and uptime: the same readings ELI answers from when you ask it about itself.",
      ],
      shot: { src: "/images/web/system.webp", w: W, h: H, alt: "The System tab", caption: "System: live readings of the computer ELI runs on." } },
    { kicker: "Audit and admin", title: "Who did what, and proof nobody changed it.",
      body: [
        "Every action is recorded with who did it and how it ended, each record HMAC-SHA-256 chained to the one before with a key kept apart from the database: an edited, deleted or reordered record is detected, and the tab says so.",
        "The Admin console manages users with three roles: a viewer only looks, a member acts, an admin manages. Tokens are stored only as SHA-256 hashes and shown once. The risk policy decides what needs approval.",
      ],
      shot: { src: "/images/web/audit.webp", w: W, h: H, alt: "The Audit tab", caption: "Audit: the chain, verified." } },
    { kicker: "On a phone", title: "Built for the phone in your hand.",
      body: [
        "On a phone the tabs move to a bar along the bottom and every card fits the screen. Add it to the home screen and it opens like an app, with its own icon and an offline shell.",
        "A native companion app for Android and iOS is in the repository for those who want haptics or a sideloaded app; no build of it is published yet, so the web app is the way in.",
      ],
      shot: { src: "/images/web/phone-overview.webp", w: 400, h: 860, alt: "The web app on a phone", caption: "The Overview on a phone." } },
  ],
  steps: [
    { title: "Start the server", body: "In ELI: Settings → Web Server → Start. Or from a terminal: scripts/eli_serve.sh, adding --lan for your home network." },
    { title: "Scan the code", body: "On the same Wi-Fi, scan the QR code (or open the address shown). The page keeps its token and drops it from the address bar." },
    { title: "Add it to the home screen", body: "It installs like an app. From then on, open it from the icon." },
  ],
  faq: [
    { q: "Does the AI run on my phone?", a: "No. ELI and its model keep running on your computer; the phone shows what ELI is doing and sends what you say." },
    { q: "Can someone else on my Wi-Fi use it?", a: "Not without a token. Open to the network, every action needs one; with users defined, each gets their own, with a role." },
    { q: "Can I reach it away from home?", a: "Not by itself: it is for your own network. Don't open its port to the internet; use your own VPN if you need it elsewhere." },
    { q: "Do other programs work with it?", a: "Yes: it has a REST API documented at /docs, including a chat-completions endpoint in the shape most local-model tools expect, and an MCP page for the tools ELI is connected to." },
  ],
  features: [
    { title: "Locked down by default", body: "On this computer alone until you open it to the network; with no token and no explicit opt-out, every action endpoint answers 401, however it was started." },
    { title: "Only its own site", body: "Every request and WebSocket is checked: the host must be this server, and a browser's origin its own address, so no other page can drive ELI through your browser." },
    { title: "Settings anywhere", body: "ELI's settings in groups, its voices and the installed models, changeable by an admin from any device." },
    { title: "Connect a phone", body: "A QR code and the address for your phone, and the firewall command if your computer blocks the port." },
    { title: "MCP", body: "A page listing the MCP servers ELI is connected to and the tools each offers." },
    { title: "Offline-by-default unchanged", body: "Serving your home network changes who at home can reach ELI, never where your data goes." },
  ],
  shots: [
    { src: "/images/web/settings.webp", w: W, h: H, alt: "The Settings tab", caption: "Settings: ELI's options in groups, editable by an admin." },
    { src: "/images/web/admin.webp", w: W, h: H, alt: "The Admin tab", caption: "Admin: the chain's state, users and the risk policy." },
    { src: "/images/web/phone-chat.webp", w: 400, h: 860, alt: "Chat on a phone", caption: "Chat on a phone, with the microphone and spoken replies." },
  ],
  requirements: [
    ["Host", "A computer running ELI v3 or ELI v2: Windows, macOS or Linux."],
    ["Devices", "Any modern browser: Android, iPhone and iPad, or a desktop."],
    ["Network", "The same home network as the host. The default port is 8081."],
    ["Voice in a phone browser", "Browsers allow the microphone on a secure page; start the server with --https for spoken input from a phone."],
  ],
  status: [
    "Part of ELI v3 3.0.186 and ELI v2 2.5.43. The web app ships in both; ELI v3 gets new work first.",
  ],
  actions: [
    { label: "Get ELI v3", href: DOWNLOAD, primary: true },
    { label: "ELI v3", href: "/eli-v3/" },
    { label: "ELI v2 (free)", href: "/eli-v2/" },
  ],
};

export default function Page() {
  return <ProductPage p={p} />;
}
