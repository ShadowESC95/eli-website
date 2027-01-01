import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { DOWNLOAD, Footer, MARKETPLACE, Nav, REPO } from "./components/chrome";
import { PRICE_LATER, priceShown } from "./components/product";

/* Every figure here is checked against ELI v3's README: 248 capabilities across 18 areas,
   five reasoning modes, 36 Kokoro voices (American and British English, Mandarin) on any CPU and
   Qwen3-TTS in ten languages on a GPU. Its releases ship a Windows installer and portable builds
   (x64 and Arm), a .dmg for Apple chips and one for Intel Macs, and a Linux AppImage, .deb and portable build. Prices are
   unset for now; the ones to put back stand beside each as a comment. */

/* Fill in each `checkout` with its Stripe Payment Link (eli-licensing offerings) and its button
   becomes Buy; until then it offers the free trial. */
const PLANS: { id: string; name: string; price: string; blurb: string; covers: string; checkout: string;
  featured?: boolean }[] = [
  { id: "eli-personal", name: "ELI v3", price: PRICE_LATER, /* "29.99" */ checkout: "",
    blurb: "The assistant itself: voice, vision, memory, 248 capabilities.",
    covers: "Every ELI v3 (3.x) update included" },
  { id: "eli-suite", name: "ELI v3 Suite", price: PRICE_LATER, /* "49.99" */ checkout: "", featured: true,
    blurb: "ELI v3 with ELI VR and ELI Creation Station. ELI Legal is sold on its own.", /* "Save €9.98 on buying each." */
    covers: "ELI v3 3.x, and ELI VR and ELI Creation Station through 1.x" },
  { id: "legal-personal", name: "ELI Legal", price: PRICE_LATER, /* "79.99" */ checkout: "",
    blurb: "Governed legal case preparation for legal professionals, courts and tribunals: a high-risk AI system under the EU AI Act.",
    covers: "Updates through version 1.x included" },
  { id: "vr-personal", name: "ELI VR", price: PRICE_LATER, /* "9.99" */ checkout: "",
    blurb: "ELI's rooms as places to stand in, in a headset or on a monitor.",
    covers: "Updates through version 1.x included" },
  { id: "creation-personal", name: "ELI Creation Station", price: PRICE_LATER, /* "19.99" */ checkout: "",
    blurb: "Posts, images, films and ads with sound, voices and music, games and code, made with ELI beside you.",
    covers: "Updates through version 1.x included" },
];

/* The hero visual: ELI's mark is a ring, so the field is a ring with particles
   orbiting INSIDE it and none crossing the boundary. It is the product argument
   as a picture — it all happens on your machine, nothing leaves. */
function Field() {
  const orbits = [
    { dur: "26s", r: 168, c: "var(--accent)",  angles: [0, 74, 143, 219, 291] },
    { dur: "38s", r: 124, c: "var(--violet)",  angles: [26, 108, 190, 262] },
    { dur: "19s", r: 82,  c: "var(--accent2)", angles: [58, 160, 300] },
  ];
  return (
    <div className="field" aria-hidden>
      <div className="field__ring" />
      <div className="field__ring field__ring--inner" />
      <div className="field__core" />
      {orbits.map((o, i) => (
        <div key={i} className="orbit" style={{ ["--dur" as string]: o.dur }}>
          {o.angles.map((a) => (
            <i key={a} style={{
              ["--a" as string]: `${a}deg`,
              ["--r" as string]: `${o.r}px`,
              ["--c" as string]: o.c,
            }} />
          ))}
        </div>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-16 sm:pt-24 sm:pb-24">
        <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-16 items-center">
          <div>
            <p className="kicker kicker--bar mb-7">ELI v3 · Local-first AI · Windows · macOS · Linux</p>
            <h1 className="display text-[3rem] sm:text-[4.4rem] lg:text-[5rem]">
              Your AI.<br />
              Your machine.<br />
              <span className="grad">Nothing leaves.</span>
            </h1>
            <p className="mt-8 text-lg text-[color:var(--fg-dim)] max-w-xl leading-relaxed">
              ELI sees your screen, hears you, speaks back, remembers what you told
              it weeks ago, and does 248 different things on your behalf &mdash;
              running entirely on hardware you own. No account. No subscription.
              No telemetry.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={DOWNLOAD} className="btn btn-primary">Try it free for 7 days</a>
              <a href="#pricing" className="btn btn-ghost">Pricing</a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <Field />
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8">
          {[
            ["248", "capabilities · 18 areas"],
            ["5", "reasoning modes · quick to expert"],
            ["0", "accounts · telemetry · cloud"],
            ["7", "days free · then pay once"],
          ].map(([n, label]) => (
            <div key={label}>
              <dt className="text-5xl font-extrabold tracking-tighter grad-cyan">{n}</dt>
              <dd className="mt-2 text-sm text-[color:var(--mut)] font-[family-name:var(--font-geist-mono)] tracking-wide">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const TICKER = [
  "open app", "web search", "read screen", "gaze click", "write code", "run tests",
  "schedule task", "play media", "summarise", "remember", "translate", "explain code",
  "generate image", "watch folder", "control lights", "take note", "debug traceback",
  "train lora", "call mcp tool", "check system", "read pdf", "speak reply",
];

function Ticker() {
  return (
    <div className="ticker py-6 border-y border-[color:var(--line)]">
      <div className="ticker__track">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex gap-10 pr-10" aria-hidden={dup === 1}>
            {TICKER.map((t) => (
              <span key={t} className="ticker__item flex items-center gap-3">
                <span className="dot-cyan h-1 w-1 rounded-full inline-block" />
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Cell({ kicker, title, children, span = "" }:
  { kicker: string; title: string; children: ReactNode; span?: string }) {
  return (
    <div className={`card card-hover p-7 ${span}`}>
      <p className="kicker mb-3.5">{kicker}</p>
      <h3 className="text-lg font-semibold tracking-tight mb-3">{title}</h3>
      <p className="text-[color:var(--fg-dim)] leading-relaxed text-[.95rem]">{children}</p>
    </div>
  );
}

function What() {
  return (
    <section id="what">
      <div className="mx-auto max-w-7xl px-6 py-28">
        <p className="kicker kicker--bar mb-6">Capabilities</p>
        <h2 className="display text-[2.2rem] sm:text-5xl max-w-3xl">
          Not a chat box with a<br /><span className="grad">microphone bolted on.</span>
        </h2>
        <p className="mt-7 text-[color:var(--fg-dim)] max-w-2xl leading-relaxed">
          Most assistants answer questions. ELI perceives, remembers, decides and
          acts &mdash; and you can watch every part of it work, because all of it is
          running on your own machine.
        </p>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Cell kicker="Voice" title="It hears you and answers aloud" span="lg:col-span-2">
            Local speech recognition and synthesis: 36 voices in American and British
            English and Mandarin on any CPU, and on a GPU with room for it a more
            human voice in ten languages that can clone yours from a recording. It
            listens for a wake word you train, over background music, and ducks
            your media while you speak.
          </Cell>
          <Cell kicker="Gaze" title="It follows where you look">
            Eye tracking, so a spoken &ldquo;click that&rdquo; acts on whatever your
            gaze is resting on.
          </Cell>
          <Cell kicker="Vision" title="It can see your screen">
            A local vision model reads documents, interfaces, anything on the
            display, with OCR and an ambient mode. Ask what is on screen and it
            takes a real look rather than guessing.
          </Cell>
          <Cell kicker="Memory" title="It remembers, and forgets properly" span="lg:col-span-2">
            A four-store memory &mdash; a vector index, full-text search, a knowledge
            graph and working memory &mdash; keeps a living picture of you, read on
            every turn. Active projects stay current while abandoned ones fade, and
            &ldquo;what did we talk about last week&rdquo; is answered from the record.
          </Cell>
          <Cell kicker="Action" title="248 things it can actually do" span="lg:col-span-2">
            Open and drive applications and windows, control media, manage files,
            write and debug code, search the web when you allow it, keep its own
            calendar and reminders, and run scheduled work overnight. If an app is
            missing, it offers to install it.
          </Cell>
          <Cell kicker="Reasoning" title="It thinks harder when it needs to">
            Five modes, Quick to Expert, chosen by how deep the question is. When
            the evidence is weak it gathers again and escalates before answering.
          </Cell>
          <Cell kicker="Agents" title="It maintains itself">
            Specialist agents run on an orchestrator with parallelism, retries and
            fallback. It logs its own failures and can patch its own code, with
            automatic rollback.
          </Cell>
          <Cell kicker="Training" title="Fine-tune it on your work">
            LoRA and QLoRA training with a guided wizard, on your own GPU. The
            dataset never leaves the disk.
          </Cell>
          <Cell kicker="Extensible" title="Plugins and MCP servers">
            Install community tools in a click, or connect any MCP server &mdash;
            each scanned, sandboxed, and required to ask before it acts.
          </Cell>
        </div>
      </div>
    </section>
  );
}

const PRICE_TAG = "Price to be confirmed";
const PRODUCTS: { name: string; href: string; price: string; kind: string; img: string; tagline: string }[] = [
  { name: "ELI v3", href: "/eli-v3/", price: PRICE_TAG, /* "€29.99" */ kind: "The core", img: "/images/v3/model-chooser.webp",
    tagline: "The assistant itself: voice, vision, memory and 248 capabilities, any local model sized to your hardware." },
  { name: "ELI VR", href: "/eli-vr/", price: PRICE_TAG, /* "€9.99" */ kind: "Add-on", img: "/images/vr/core-room.webp",
    tagline: "ELI's rooms as places to stand in, in a PC VR headset or on a monitor; ELI in the room when ELI v3 runs beside it." },
  { name: "ELI Creation Station", href: "/creation-station/", price: PRICE_TAG, /* "€19.99" */ kind: "Add-on", img: "/images/creation/home.webp",
    tagline: "Posts for eight platforms, films and ads with sound, music, editing and games, made on your own computer." },
  { name: "ELI Legal", href: "/eli-legal/", price: PRICE_TAG, /* "€79.99" */ kind: "Sold on its own", img: "/images/legal/workflow.webp",
    tagline: "Governed legal case preparation for a named human to review. High-risk AI under the EU AI Act; conformity assessment not yet complete." },
  { name: "ELI v2", href: "/eli-v2/", price: "Free", kind: "Open source", img: "/images/v2/chat.webp",
    tagline: "The earlier generation of ELI, free and open source (AGPL-3.0): local, private, any GGUF model." },
  { name: "ELI on your network", href: "/web-app/", price: "Included", kind: "In ELI v3 and v2", img: "/images/web/overview.webp",
    tagline: "ELI's own web server and web app: ELI on your phone and every browser at home, with chat, a smart-home server, research and a tamper-evident audit trail." },
];

function Products() {
  return (
    <section id="products">
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-28">
        <p className="kicker kicker--bar mb-6">Products</p>
        <h2 className="display text-[2.2rem] sm:text-5xl max-w-3xl">
          One core.<br /><span className="grad">Products that build on it.</span>
        </h2>
        <p className="mt-7 text-[color:var(--fg-dim)] max-w-2xl leading-relaxed">
          ELI v3 is the core. Each add-on is a product of its own: installed and licensed on its own, with its own
          seven-day trial, and opened from ELI v3 they share its models. The ELI v3 Suite includes ELI VR and ELI
          Creation Station; ELI Legal is sold on its own; ELI v2 is free and open source. Each page shows the program
          itself, what it needs and what it runs best on.
        </p>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((a) => (
            <Link key={a.name} href={a.href} className="card card-hover overflow-hidden flex flex-col group">
              <Image src={a.img} alt={`${a.name}, as it looks`} width={1480} height={920}
                     className="w-full h-auto aspect-[16/10] object-cover object-top border-b border-[color:var(--line)]" />
              <div className="p-7 flex flex-col flex-1">
                <p className="kicker mb-3.5">{a.kind} · {a.price}</p>
                <h3 className="text-lg font-semibold tracking-tight mb-3">{a.name}</h3>
                <p className="text-[color:var(--fg-dim)] leading-relaxed text-[.95rem] flex-1">{a.tagline}</p>
                <span className="mt-6 text-sm text-[color:var(--accent)] group-hover:underline">Details, requirements and pictures &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [core, suite, ...addons] = PLANS;
  const card = (p: (typeof PLANS)[number], big: boolean) => (
    <div key={p.id} className={`card p-7 ${big ? "sm:p-9" : ""} flex flex-col ${p.featured ? "border-[color:var(--accent)] shadow-[var(--glow)]" : ""}`}>
      <div className="flex items-center gap-3">
        <h3 className={`${big ? "text-2xl" : "text-lg"} font-semibold tracking-tight`}>{p.name}</h3>
        {p.featured && <span className="chip !text-[10px] !px-2 !py-0.5">Three in one{/* Best value */}</span>}
      </div>
      <p className="mt-4">
        <span className={`${p.price === PRICE_LATER ? "text-3xl" : big ? "text-5xl" : "text-4xl"} font-extrabold tracking-tighter grad-cyan`}>{priceShown(p.price)}</span>
        <span className="ml-2 text-sm text-[color:var(--mut)]">one computer · pay once</span>
      </p>
      <p className="mt-4 text-[color:var(--fg-dim)] leading-relaxed text-[.95rem] flex-1">{p.blurb}</p>
      <ul className="mt-5 space-y-2 text-sm text-[color:var(--fg-dim)]">
        {["7 days free from first use", p.covers, "Works offline: no account, no subscription"].map((t) => (
          <li key={t} className="flex gap-2.5">
            <span aria-hidden className="dot-cyan mt-[.45rem] h-1.5 w-1.5 rounded-full shrink-0" />{t}
          </li>
        ))}
      </ul>
      <a href={p.checkout || DOWNLOAD} className={`btn ${p.featured || big ? "btn-primary" : "btn-ghost"} mt-7 justify-center`}>
        {p.checkout ? `Buy ${p.name}` : "Try it free for 7 days"}
      </a>
    </div>
  );
  return (
    <section id="pricing">
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-28">
        <p className="kicker kicker--bar mb-6">Pricing</p>
        <h2 className="display text-[2.2rem] sm:text-5xl max-w-3xl">
          Pay once.<br /><span className="grad">Keep it on your machine.</span>
        </h2>
        <p className="mt-7 text-[color:var(--fg-dim)] max-w-2xl leading-relaxed">
          Every product runs free for seven days from its first use. After that, a licence covers
          one computer, which gets its own key: it works without the internet, and nothing checks in.
        </p>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {card(core, true)}
          {card(suite, true)}
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {addons.map((p) => card(p, false))}
        </div>
        <p className="mt-10 text-sm text-[color:var(--mut)] leading-relaxed max-w-3xl">
          Prices are to be confirmed.{/* Prices in euro, VAT included. */}
          {PLANS.every((p) => !p.checkout) && " Online checkout opens shortly; until then, every product runs free for seven days."}
          {" "}Three or more computers are priced separately: pricing for teams is coming soon.
          {" "}Buying is under the <Link href="/terms/" className="text-[color:var(--accent)] hover:underline">Terms of Sale</Link>;
          {" "}see also the <Link href="/privacy/" className="text-[color:var(--accent)] hover:underline">Privacy Notice</Link>.
        </p>
      </div>
    </section>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-5">
      <span className="chip shrink-0 h-11 w-11 rounded-xl grid place-items-center text-sm">{n}</span>
      <div>
        <h3 className="font-semibold mb-1.5">{title}</h3>
        <p className="text-[color:var(--fg-dim)] text-[.95rem] leading-relaxed">{children}</p>
      </div>
    </li>
  );
}

function How() {
  return (
    <section id="how">
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-16">
          <div>
            <p className="kicker kicker--bar mb-6">Architecture</p>
            <h2 className="display text-[2.2rem] sm:text-5xl">
              A whole pipeline,<br /><span className="grad">not a prompt.</span>
            </h2>
            <p className="mt-7 text-[color:var(--fg-dim)] leading-relaxed">
              Every turn runs the same route: what you said is understood, relevant
              memory is gathered, an action is chosen, and the result is checked
              before it reaches you.
            </p>
            <p className="mt-4 text-[color:var(--fg-dim)] leading-relaxed">
              ELI is model-agnostic. Point it at any GGUF model and it works out what
              your hardware can hold &mdash; GPU layers, batch size, context &mdash;
              rather than making you guess.
            </p>
          </div>
          <ol className="space-y-8">
            <Step n="01" title="Perceive">
              Speech, text, screen and gaze arrive together. Tone is read from both
              the words and the audio, so the reply matches how you actually sound.
            </Step>
            <Step n="02" title="Recall">
              Vector and keyword search run over your history in parallel and merge
              by rank, alongside a knowledge graph of durable facts about you.
            </Step>
            <Step n="03" title="Decide">
              ELI decides whether to answer, act or ask, from what you meant. Specialist agents
              run in parallel where they help.
            </Step>
            <Step n="04" title="Act">
              One of 248 capabilities runs &mdash; opening an app, editing a file,
              calling an MCP tool, scheduling work for tonight.
            </Step>
            <Step n="05" title="Verify">
              Grounding guards check the answer against the evidence actually
              gathered, so ELI does not claim an action it never took.
            </Step>
          </ol>
        </div>
      </div>
    </section>
  );
}

function Private() {
  return (
    <section id="private">
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <p className="kicker kicker--bar mb-6">Offline by default</p>
            <h2 className="display text-[2.2rem] sm:text-5xl">
              Privacy you can check,<br /><span className="grad">not a promise.</span>
            </h2>
            <p className="mt-7 text-[color:var(--fg-dim)] leading-relaxed">
              Most assistants ask you to trust a privacy policy. ELI is built so the
              question barely arises: the model runs on your hardware, your
              conversations live in a database on your disk, and there is no server
              to send anything to.
            </p>
            <p className="mt-4 text-[color:var(--fg-dim)] leading-relaxed">
              Network access is not a setting scattered through the code. Every route
              out of the machine passes through a single guard, backed by a
              process-wide socket failsafe &mdash; so a component that tries to go
              online when you have not allowed it does not get a warning, it gets a
              closed door.
            </p>
            <div className="mt-9"><a href={REPO} className="btn btn-ghost">Read the source</a></div>
          </div>
          <div className="card p-8">
            <p className="kicker mb-6">What stays on your machine</p>
            <ul className="space-y-5 text-[.95rem]">
              {[
                ["Your conversations", "A local SQLite database. Never uploaded, never used to train anything."],
                ["The model", "Runs on your own CPU or GPU. Swap it for any GGUF model you like."],
                ["Your voice and screen", "Speech and vision are processed on-device. Nothing is streamed out."],
                ["Your files", "Read only when a task needs them, and only where you allow."],
                ["Your training data", "Fine-tuning runs on your GPU. The dataset never leaves the disk."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3.5">
                  <span aria-hidden className="dot-cyan mt-[.5rem] h-1.5 w-1.5 rounded-full shrink-0" />
                  <span><strong className="font-semibold">{t}</strong>
                    <span className="text-[color:var(--fg-dim)]"> &mdash; {d}</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-7 pt-5 border-t border-[color:var(--line)] text-sm text-[color:var(--mut)] leading-relaxed">
              When you do want the internet &mdash; a web search, the news &mdash;
              you turn it on, and it goes through the same guard every time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marketplace() {
  return (
    <section>
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-28">
        <div className="card p-10 sm:p-14 overflow-hidden relative">
          <p className="kicker kicker--bar mb-6">Marketplace</p>
          <h2 className="display text-[2rem] sm:text-4xl max-w-3xl">
            Add tools in a click.<br /><span className="grad">Every one read by a person first.</span>
          </h2>
          <p className="mt-7 text-[color:var(--fg-dim)] max-w-2xl leading-relaxed">
            Plugins and MCP servers built by the community. Each is signed at
            approval, checksummed on download, scanned on your own machine, and has
            to ask you about every capability it wants before it is installed.
            Review raises the floor &mdash; it is not a guarantee, and ELI still asks.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={MARKETPLACE} className="btn btn-primary">Open the marketplace</a>
            <a href={`${MARKETPLACE}#submit`} className="btn btn-ghost">Publish a plugin</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Specs() {
  const rows: [string, string][] = [
    ["Platforms", "Windows (installer or portable, x64 and Arm), macOS (Apple silicon or Intel), Linux (AppImage, .deb, portable)"],
    ["Models", "Open chat, vision and memory models offered for your hardware at first launch, fast, normal or large, each shown with where it runs on your computer, or any local GGUF; ELI sizes it to the hardware it finds"],
    ["Acceleration", "NVIDIA (CUDA), AMD and Intel (Vulkan), Apple Metal, or the processor alone"],
    ["Fine-tuning", "LoRA / QLoRA with 4-bit quantisation, on your own GPU"],
    ["Storage", "Local SQLite, a FAISS vector index and a knowledge graph"],
    ["Network", "Offline by default; every route gated at one chokepoint"],
    ["Licence", "7 days free from first use, then a licence for each computer. Pay once; no subscription."],
  ];
  return (
    <section>
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-28">
        <p className="kicker kicker--bar mb-6">Specifications</p>
        <h2 className="display text-[2.2rem] sm:text-5xl mb-12">
          Runs on what<br /><span className="grad">you already have.</span>
        </h2>
        <div className="card overflow-hidden">
          <table className="w-full text-[.95rem]">
            <tbody>
              {rows.map(([k, v], i) => (
                <tr key={k} className={i ? "border-t border-[color:var(--line)]" : ""}>
                  <th scope="row" className="text-left align-top font-[family-name:var(--font-geist-mono)] text-[color:var(--accent)] text-xs uppercase tracking-widest p-6 w-[34%] sm:w-[24%]">{k}</th>
                  <td className="p-6 text-[color:var(--fg-dim)]">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Download() {
  return (
    <section className="relative overflow-hidden">
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-32 text-center">
        <Image src="/eli-icon.png" alt="" width={72} height={72}
               className="rounded-2xl mx-auto mb-10 logo-glow-lg" />
        <h2 className="display text-[2.6rem] sm:text-6xl">
          Run it <span className="grad">yourself.</span>
        </h2>
        <p className="mt-8 text-[color:var(--fg-dim)] max-w-xl mx-auto leading-relaxed">
          Platform-specific installers for Windows, macOS and Linux. It brings its own voices and
          everything else it needs &mdash; point it at a model and it starts.
        </p>
        <div className="mt-11 flex flex-wrap gap-3 justify-center">
          <a href={DOWNLOAD} className="btn btn-primary">Choose your download</a>
          <a href={REPO} className="btn btn-ghost">View on GitHub</a>
        </div>
        <p className="mt-9 text-xs text-[color:var(--mut)] font-[family-name:var(--font-geist-mono)] tracking-widest uppercase">
          Windows .exe · macOS .dmg · Linux AppImage
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="relative z-0">
      <Nav />
      <Hero />
      <Ticker />
      <What />
      <Products />
      <How />
      <Private />
      <Pricing />
      <Marketplace />
      <Specs />
      <Download />
      <Footer />
    </main>
  );
}
