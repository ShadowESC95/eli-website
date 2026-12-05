import type { Metadata } from "next";

import { DOWNLOAD } from "../components/chrome";
import { ProductPage, type ProductInfo } from "../components/product";

/* Figures from ELI VR's README, docs/INSTALL.md, docs/ELI_INTEGRATION.md and docs/PLATFORM_SUPPORT.md at
   0.9.28. Pictures are renders from ELI VR's own documentation (docs/images). */

export const metadata: Metadata = {
  title: "ELI VR — ELI's rooms, in a headset or on a monitor",
  description:
    "ELI VR: fifteen places to stand in, your desktop on a curved screen, and ELI in the room when ELI v3 runs beside it. PC VR through OpenXR, or a 3D window on a monitor.",
};

const p: ProductInfo = {
  kicker: "Add-on · ELI VR 0.9.28 · Linux · Windows · macOS (monitor)",
  name: "ELI VR",
  price: "9.99",
  priceNote: "one computer · pay once · updates through 1.x · included in the €49.99 ELI v3 Suite",
  tagline: "A spatial workspace you stand inside: fifteen animated places, your real desktop on a curved screen, and — with ELI v3 running — ELI in the room with you.",
  intro: [
    "Built on Godot and OpenXR. It runs in a PC VR headset, and when there is no headset it opens as an ordinary 3D window on a monitor. It runs without ELI; with ELI v3 on the same computer, ELI is in the rooms as a body of light you can talk to, that builds from what you say, sets up small games, and shows its real memories, goals and beliefs as things you can pick up.",
    "No account and no telemetry: the only connections are on the computer itself, to its desktop helper and to ELI v3 when the link is on.",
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
    "Version 0.9.28, an early build: it has been run in a headset on Linux with Monado and an Oculus Rift CV1, and on a monitor on Linux. The Windows and macOS builds are built in CI and not yet run on real hardware; Valve Index, HTC Vive and Windows Mixed Reality controllers are mapped but untested.",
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
