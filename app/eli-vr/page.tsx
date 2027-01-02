import type { Metadata } from "next";

import { DOWNLOAD } from "../components/chrome";
import { PRICE_LATER, ProductPage, type ProductInfo } from "../components/product";

/* Figures from ELI VR's README, docs/INSTALL.md, docs/ELI_INTEGRATION.md and docs/PLATFORM_SUPPORT.md at
   0.9.31. Pictures are renders from ELI VR's own documentation (docs/images). */

export const metadata: Metadata = {
  title: "ELI VR — ELI's rooms, in a headset or on a monitor",
  description:
    "ELI VR: fifteen places to stand in, your desktop on a curved screen, and ELI in the room when ELI v3 runs beside it. PC VR through OpenXR, or a 3D window on a monitor.",
};

const p: ProductInfo = {
  kicker: "Add-on · ELI VR 0.9.31 · Linux · Windows · macOS (monitor)",
  name: "ELI VR",
  price: PRICE_LATER, // "9.99"
  priceNote: "one computer · pay once · updates through 1.x · included in the ELI v3 Suite", // the Suite: €49.99
  tagline: "A spatial workspace you stand inside: fifteen animated places, your real desktop on a curved screen, and — with ELI v3 running — ELI in the room with you.",
  intro: [
    "Built on Godot and OpenXR. It runs in a PC VR headset, and when there is no headset it opens as an ordinary 3D window on a monitor. It runs without ELI; with ELI v3 on the same computer, ELI is in the rooms as a body of light you can talk to, that builds from what you say, sets up small games, and shows its real memories, goals and beliefs as things you can pick up.",
    "No account and no telemetry: the only connections are on the computer itself, to its desktop helper and to ELI v3 when the link is on.",
  ],
  stats: [
    { value: "15", label: "animated places: nine ELI rooms and six workspaces" },
    { value: "60", label: "things ELI can build in each room, from what you say" },
    { value: "5", label: "kinds of game ELI sets up where you stand, scored and remembered" },
    { value: "8", label: "colour themes, with four quality profiles picked for your hardware" },
  ],
  sections: [
    { kicker: "The places", title: "Fifteen places to stand in, every one of them moving.",
      body: [
        "Nine ELI rooms: the Core Room on an orbiting deck with Earth below, the Memory Archive, the Workshop, the Reflection Chamber, the Debug Basement, the Upgrade Bay, the Simulation Lab, the Anomaly Room with its black hole, and the Evidence Wall. Six workspaces beside them: a forest sanctuary, an ocean platform, a deep-space observatory, an arctic aurora, a desert observatory and an underwater research lab.",
        "The night sky is NASA's star map, Earth is NASA's Blue Marble and the materials are scanned. Portals take you between places, and a wrist menu and a console are always to hand.",
      ],
      shot: { src: "/images/vr/rooms-all.webp", w: 1600, h: 544, alt: "All of ELI VR's places", caption: "Every place in ELI VR, side by side." } },
    { kicker: "Your desktop", title: "Your real desktop, curved round you.",
      body: [
        "Your desktop at full resolution on a screen you grab to move, resize and curve; it remembers where you left it. In a headset it is handed to the runtime's compositor as a layer of its own, as dedicated VR desktop apps do, so text stays sharp.",
        "Point and click reach the desktop on Windows, macOS, X11, and on GNOME and KDE under Wayland. The frames travel over the computer's own loopback only, protected by a key for each session.",
      ],
      shot: { src: "/images/vr/core-room.webp", w: 1280, h: 720, alt: "The Core Room", caption: "The Core Room, where the console and the curved screen live." } },
    { kicker: "With ELI v3", title: "ELI in the room with you.",
      body: [
        "With ELI v3 running on the same computer, ELI appears as a body of light whose colour and motion follow its state: serene, curious, focused, concerned. It moves among its things and comes to you while you talk. Hold a button to speak, and it answers in its own voice from where it stands.",
        "ELI knows which room you are in, where you stand and what you are looking at, so “where are we?” and “what am I looking at?” just work. ELI has a room of its own whose sky and ground it shapes, and it can relight any room.",
      ],
      shot: { src: "/images/vr/eli-room.webp", w: 1100, h: 619, alt: "ELI's own room", caption: "ELI's own room, shaped by ELI." } },
    { kicker: "Building", title: "Say it, and it rises out of the floor.",
      body: [
        "“Build me a tall red pillar.” “Put a lamp to my left.” “Undo.” ELI builds from what you say: sixteen named shapes, and on a model of 3B parameters or more, objects made part by part (up to 24 parts), real 3D props and painted pictures. Grab anything it makes and move it. Up to sixty things in each room.",
        "Building uses a strict grammar, so it works even with a very small model.",
      ],
      shot: { src: "/images/vr/workshop.webp", w: 960, h: 540, alt: "The Workshop", caption: "The Workshop." } },
    { kicker: "ELI's mind, made visible", title: "Memories you can take off the shelf.",
      body: [
        "ELI's real memories stand as books in the Memory Archive: take one down and read it in your hand. Its goals are in the Upgrade Bay; its beliefs, how sure it is of each, and the evidence for them are on the Evidence Wall; contradictions gather in the Anomaly Room. Its thoughts hang as sheets you can pull down and ask it about.",
        "What ELI did for you appears in the house too: searches, documents, the music playing, your agenda. Screens show ELI's actual log and state, and when there is nothing real to show they say why rather than make something up.",
      ],
      shot: { src: "/images/vr/evidence-wall.webp", w: 960, h: 540, alt: "The Evidence Wall", caption: "The Evidence Wall: beliefs, certainty and evidence." } },
    { kicker: "Play", title: "Games made up where you stand.",
      body: [
        "“Let's play a game” sets one up in the room you are in: targets, catch, sort, order or hide. Games are scored, ELI remembers how you did, and the next one adapts. “Set up the range” puts out a table of six weapons and pop-up targets; on a monitor, a mouse click fires.",
      ],
      shot: { src: "/images/vr/deep-space.webp", w: 960, h: 540, alt: "The Deep Space Observatory", caption: "The Deep Space Observatory." } },
  ],
  faq: [
    { q: "Do I need a headset?", a: "No. Without one, ELI VR opens as a normal 3D window: mouse-look and the keyboard. With a PC VR headset and an active OpenXR runtime, it uses the headset." },
    { q: "Which headsets work?", a: "Any PC headset with an OpenXR runtime: SteamVR (Index, Vive and most others), Meta Quest Link or Air Link, Windows Mixed Reality, Virtual Desktop; on Linux also Monado, WiVRn and ALVR. Standalone headsets work as PC headsets through those links. In a headset it has been tested on Linux with Monado and an Oculus Rift CV1; the others are mapped but not yet tried on real hardware." },
    { q: "Does it need ELI v3?", a: "No: the places, the desktop screen and the console work on their own. ELI in the room, building, games and ELI's mind made visible need ELI v3 running on the same computer." },
    { q: "Does it go online?", a: "No. No sign-in, telemetry, analytics, cloud sync, downloads or update checks; the licence check is offline. Its only connections are on the computer itself." },
    { q: "Windows or macOS warn about it.", a: "The builds aren't code-signed or notarized yet, so SmartScreen and Gatekeeper warn the first time; the install guide gives the way through for each. On macOS it runs on a monitor only, as there is no common OpenXR runtime there." },
  ],
  shots: [
    { src: "/images/vr/core-room.webp", w: 1280, h: 720, alt: "The Core Room: an orbital deck above Earth", caption: "The Core Room: an orbiting station deck with Earth below and the Milky Way beyond." },
    { src: "/images/vr/rooms-all.webp", w: 1600, h: 544, alt: "All of ELI VR's places", caption: "The places: nine ELI rooms and six workspaces." },
    { src: "/images/vr/eli-room.webp", w: 1100, h: 619, alt: "ELI's own room", caption: "ELI's own room, whose sky and ground ELI shapes." },
    { src: "/images/vr/memory-archive.webp", w: 960, h: 540, alt: "The Memory Archive", caption: "The Memory Archive, where ELI's real memories stand as books." },
    { src: "/images/vr/workshop.webp", w: 960, h: 540, alt: "The Workshop", caption: "The Workshop." },
    { src: "/images/vr/evidence-wall.webp", w: 960, h: 540, alt: "The Evidence Wall", caption: "The Evidence Wall: ELI's beliefs, how sure it is of each, and the evidence." },
    { src: "/images/vr/forest.webp", w: 960, h: 540, alt: "The Forest Sanctuary", caption: "The Forest Sanctuary." },
    { src: "/images/vr/deep-space.webp", w: 960, h: 540, alt: "The Deep Space Observatory", caption: "The Deep Space Observatory." },
    { src: "/images/vr/underwater.webp", w: 960, h: 540, alt: "The Underwater Research Lab", caption: "The Underwater Research Lab." },
  ],
  features: [
    { title: "Fifteen places", body: "Nine ELI rooms — the Core Room, Memory Archive, Workshop, Reflection Chamber, Debug Basement, Upgrade Bay, Simulation Lab, Anomaly Room and Evidence Wall — and six workspaces from a forest to the deep sea. Every room moves." },
    { title: "Headset or monitor", body: "It uses a headset when an OpenXR runtime is active and opens a 3D window when none is; on a monitor, mouse-look and the keyboard." },
    { title: "Your desktop, curved round you", body: "Your real desktop at full resolution on a screen you can grab, resize and curve; point and click reach the desktop on Windows, macOS, X11 and on GNOME and KDE under Wayland." },
    { title: "ELI in the room", body: "With ELI v3 running, ELI appears as a body of light whose colour and motion follow its state; hold a button to talk and it answers in its own voice, knowing which room you are in and what you are looking at." },
    { title: "Building from what you say", body: "“Build me a tall red pillar”, “put a lamp to my left”, “undo”: objects rise from the floor and can be picked up and moved; larger models make objects part by part and place props and pictures." },
    { title: "Games and a range", body: "“Let's play a game” sets one up in the room — targets, catch, sort, order or hide — scored and remembered; “set up the range” puts out six guns and pop-up targets." },
    { title: "ELI's mind, visible", body: "ELI's memories as books, its goals in the Upgrade Bay, its beliefs and their evidence on the Evidence Wall, its thoughts as sheets you can take down and ask about." },
    { title: "Looks and quality", body: "Eight colour themes and four quality profiles, picked at start from the machine in auto mode." },
  ],
  requirements: [
    ["Systems", "Linux x86-64 (AppImage or archive), Windows 10 or 11 64-bit (zip), macOS 11 or newer on Apple silicon or Intel (monitor only: there is no common OpenXR runtime on macOS)."],
    ["Graphics", "Anything with Vulkan 1.0 or newer; older cards can use the OpenGL fallback."],
    ["Memory", "8 GB of RAM; 16 GB is comfortable."],
    ["Disk", "About 1 GB to download."],
    ["Headset", "Optional. Any PC headset with an OpenXR runtime: SteamVR, Meta Quest Link, Windows Mixed Reality, Virtual Desktop's VDXR; on Linux SteamVR, Monado, WiVRn or ALVR. Quest and Pico through a PC link."],
    ["Linux note", "The AppImage's desktop helper needs glibc 2.39 or newer (Ubuntu 24.04, Fedora 40, Debian 13 and later)."],
    ["ELI v3", "Not needed to run. ELI in the rooms, talking, building, games and ELI's records need ELI v3 running on the same computer with a model loaded."],
  ],
  hardware: {
    title: "What runs it well",
    intro: "No frame rates or graphics-card models are published yet: none has been measured in a headset on the current code. The reference setup is a mid-range desktop graphics card driving a 90 Hz PC headset.",
    table: {
      headers: ["Machine", "What to expect"],
      rows: [
        ["Discrete graphics card, 16 GB RAM, 8 or more threads", "The auto quality pick chooses high"],
        ["Integrated graphics", "Expect the low profile in the 3D window"],
        ["Older graphics card", "Use the OpenGL compatibility mode"],
        ["ELI v3 with a model beside it", "Shares the card and RAM with the model; ELI v3's loader fits the model to what is left"],
      ],
    },
  },
  status: [
    "Version 0.9.31, an early build: it has been run in a headset on Linux with Monado and an Oculus Rift CV1, and on a monitor on Linux. The Windows and macOS builds are built in CI and not yet run on real hardware; Valve Index, HTC Vive and Windows Mixed Reality controllers are mapped but untested.",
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
