export interface CrateLink {
  name: string;
  href: string;
  external?: boolean;
}

export type ProcessGroup = "overview" | "browser" | "renderer" | "viz" | "boundary";

export interface ArchLayer {
  id: string;
  process: ProcessGroup;
  menuLabel: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  crates: CrateLink[];
  codeTitle?: string;
  code?: string;
  isOverview?: boolean;
}

const CRATE_BASE = "https://github.com/machopo/machopo/tree/main/crates";

function crate(name: string): CrateLink {
  return { name, href: `${CRATE_BASE}/${name}` };
}

export const ARCHITECTURE_LAYERS: ArchLayer[] = [
  {
    id: "overview",
    process: "overview",
    menuLabel: "Architecture",
    badge: "Multi-Process Architecture",
    title: "The Machopo stack",
    summary:
      "Machopo splits the browser into multiple isolated process layers—Browser, Renderer, and GPU—powered by Elise for unified DOM garbage collection and bounded IPC across OS sandboxes.",
    highlights: [
      "Browser (top) brokers windows, navigation, network, storage, and audio.",
      "Renderer (middle) pairs Wasmtime & V8 on an engine-agnostic DOM backed by Elise GC and an incremental pipeline.",
      "GPU (bottom) aggregates surfaces and presents via wgpu with native hardware VSync.",
    ],
    crates: [],
    isOverview: true,
  },
  // ---------------------------------------------------------------------------
  // Layer 1 (Top): Browser Process
  // ---------------------------------------------------------------------------
  {
    id: "browser",
    process: "browser",
    menuLabel: "Browser",
    badge: "Browser Process · Privileged",
    title: "Shell, Navigation & Services",
    summary:
      "The privileged Browser process owns native windows, tabs, site-isolated process hosting, HTTP/TLS networking, persistent storage, audio mixing, and CDP/WebDriver automation.",
    highlights: [
      "Site-isolated multi-process model by default; cross-site navigations and iframes swap renderer processes.",
      "Origin-bound authorization derives origins and StorageKeys from the authoritative frame tree, with per-renderer budgets.",
      "UI and IO threads never block on renderer replies; built-in CDP pipe/HTTP server and machopodriver.",
    ],
    crates: [
      crate("shell"),
      crate("browser"),
      crate("ui"),
      crate("net"),
      crate("blob_storage"),
      crate("indexed_db"),
      crate("audio"),
      crate("os_crypt"),
      crate("driver"),
    ],
    codeTitle: "Browser process responsibilities",
    code: `main (UI)      Windows · TabStrip · Navigation · Input routing
IOThread       Renderer & GPU IPC · Subresource & Font brokering
NetworkService HTTP/TLS · Cookies · Cache · IndexedDB · Blobs · Audio`,
  },
  // ---------------------------------------------------------------------------
  // Layer 2 (Middle): Renderer Process + elise Unified GC
  // ---------------------------------------------------------------------------
  {
    id: "wasmtime",
    process: "renderer",
    menuLabel: "Wasmtime",
    badge: "Renderer Process · WebAssembly Engine",
    title: "Wasmtime & Component Model",
    summary:
      "Machopo treats WebAssembly as a first-class scripting language on the web. Wasmtime runs Component Model guests directly against the live DOM with zero tree copying across FFI.",
    highlights: [
      "Generated machopo:dom@0.2.0 WIT bindings come straight from the same dom_api declaration table as JS.",
      "Our Wasmtime fork uses Elise as its GC backend (gc-elise), so Wasm GC objects and DOM nodes share one heap.",
      "Deterministic sandboxing and fast startup without shipping a JavaScript glue layer.",
    ],
    crates: [
      crate("dom_wasm"),
      { name: "wasmtime", href: "https://github.com/wusyong/wasmtime", external: true },
    ],
    codeTitle: "crates/dom_wasm/wit/machopo-dom.wit",
    code: `package machopo:dom@0.2.0;

interface dom {
  document-query-selector: func(this: document, selectors: string)
    -> result<option<element>, dom-exception>;
  node-set-text-content: func(this: node, value: option<string>)
    -> result<_, dom-exception>;
}`,
  },
  {
    id: "v8",
    process: "renderer",
    menuLabel: "V8",
    badge: "Renderer Process · JavaScript Engine",
    title: "V8 JavaScript Runtime",
    summary:
      "Full modern JavaScript runs on V8 with pointer compression, unified heap tracing into Elise, per-local-root DevTools inspector contexts, and off-main-thread Workers.",
    highlights: [
      "UnifiedHeapController lets V8 major GC trace DOM wrappers and Elise-managed nodes as one object graph.",
      "V8-specific code stays strictly isolated inside bindings and dom_js, keeping the DOM engine-agnostic.",
      "Dedicated and Shared Workers run their own V8 isolates and sequence-managed task schedulers.",
    ],
    crates: [
      crate("dom_js"),
      crate("bindings"),
      { name: "rusty_v8", href: "https://github.com/wusyong/rusty_v8", external: true },
    ],
    codeTitle: "V8 integration boundary",
    code: `bindings   V8 isolate · UnifiedHeapController · MainThreadDebugger (CDP)
dom_js     Generated JS templates · Wrappers · V8Engine / V8WorkerEngine
workers    Isolated V8 isolate & WorkerScheduler per Dedicated/SharedWorker`,
  },
  {
    id: "dom",
    process: "renderer",
    menuLabel: "DOM",
    badge: "Renderer Process · Engine-Agnostic DOM",
    title: "Modular DOM & Web APIs",
    summary:
      "A single engine-agnostic DOM tree and declaration table powers both JavaScript and WebAssembly scripts, exposing HTML, SVG, events, Shadow DOM, and observers.",
    highlights: [
      "One declaration table in dom_api generates both V8 bindings (dom_js) and the WIT interface (dom_wasm).",
      "Engine-neutral core keeps dom and dom_api completely free of V8- or Wasmtime-specific code.",
      "Dirty flags feed incremental style invalidation, layout, and paint directly from DOM mutations.",
    ],
    crates: [crate("dom"), crate("dom_api"), crate("dom_api_macros")],
    codeTitle: "Single-source Web API surface",
    code: `dom_api declaration table
 ├──► dom_js   (V8 templates, wrappers & unified heap slots)
 └──► dom_wasm (Component Model machopo:dom WIT bindings)`,
  },
  {
    id: "elise",
    process: "renderer",
    menuLabel: "Elise",
    badge: "Garbage Collector · Wasmtime · V8 · DOM",
    title: "Elise Garbage Collector",
    summary:
      "Machopo's own tracing garbage collector hosts the live DOM heap and integrates directly with both V8's unified heap and Wasmtime's GC (gc-elise), collecting cross-engine cycles as one graph.",
    highlights: [
      "Participates directly in V8 major GC marking via UnifiedHeapController and embedder root tracing.",
      "Acts as the native GC collector for our Wasmtime fork so Wasm GC objects and DOM nodes share one heap.",
      "Verified continuously with a heap verifier, Miri, loom, shuttle, Verus proofs, and TLA+ models.",
    ],
    crates: [
      { name: "elise", href: "https://github.com/wusyong/elise", external: true },
      crate("bindings"),
      crate("dom_wasm"),
      crate("dom"),
    ],
    codeTitle: "Unified cross-engine GC graph",
    code: `Wasmtime GC Objects ──┐
                      ├──► Elise Heap ──► Live DOM Nodes & Events
V8 JS Wrappers ───────┘     (shared tracing + cycle collection)`,
  },
  {
    id: "pipeline",
    process: "renderer",
    menuLabel: "Pipeline",
    badge: "Renderer Process · Rendering",
    title: "Style, Layout & Compositor",
    summary:
      "An incremental pipeline turns HTML and CSS into GPU tiles, keeping scrolling and input responsive on a dedicated compositor thread.",
    highlights: [
      "On-demand parallel style recalculation (StylePool) with interleaved container-query layout (Taffy).",
      "Incremental dirty flags, display-list R-trees, and per-tile vello_cpu rasterization with async decoding.",
      "Dedicated Compositor thread handles 60+ fps scrolling, sticky/fixed layers, and hit-testing off-main-thread.",
    ],
    crates: [
      crate("html"),
      crate("css"),
      crate("style"),
      crate("layout"),
      crate("text"),
      crate("paint"),
      crate("compositor"),
      crate("raster"),
    ],
    codeTitle: "Incremental rendering pipeline",
    code: `Main Thread   Parse ─► Style ─► Layout ─► Pre-paint ─► Paint ─► Layerize
Compositor    Commit ─► Tile / Raster (vello_cpu) ─► Activate ─► Draw`,
  },
  // ---------------------------------------------------------------------------
  // Layer 3 (Bottom): GPU Process
  // ---------------------------------------------------------------------------
  {
    id: "viz",
    process: "viz",
    menuLabel: "GPU",
    badge: "GPU Process · Hardware VSync",
    title: "Viz Display Compositor & Presenters",
    summary:
      "An isolated GPU process aggregates CompositorFrames from Browser UI and sandboxed renderers, verifies embed permissions, renders via wgpu, and presents with native OS VSync.",
    highlights: [
      "Zero-exception FrameSinkHierarchy & 128-bit EmbedToken checks, 3D BSP sorting, filters, and per-edge AA.",
      "Native presenters: macOS CAContext/CADisplayLink, Windows DirectComposition, Linux Wayland dmabuf.",
      "Zero-copy tile handoff over shared memory with automatic GPU watchdog recovery on device loss.",
    ],
    crates: [crate("viz"), crate("viz_platform")],
    codeTitle: "GPU process pipeline",
    code: `VizCompositorThread  SurfaceAggregator · HitTestAggregator · DisplayScheduler
CrGpuMain            WgpuRenderer (Metal / DX12 / Vulkan) · PlatformPresenter`,
  },
  // ---------------------------------------------------------------------------
  // Cross-Process Boundary
  // ---------------------------------------------------------------------------
  {
    id: "ipc",
    process: "boundary",
    menuLabel: "IPC & Sandbox",
    badge: "Cross-Process Boundary · Zero Trust",
    title: "IPC, Wire Protocol & Sandbox",
    summary:
      "Connects Browser, Renderers, and GPU over statically size-bounded channels and zero-copy shared memory, locking child processes inside OS sandboxes.",
    highlights: [
      "Compile-time MaxWireLen bounds on every message; large payloads move over shared-memory regions and data pipes.",
      "Core channel, region pool, and pipe arithmetic verified with Verus proofs, TLA+ models, Miri, and fuzzers.",
      "OS sandboxing via sunaba (Linux namespaces/Landlock/seccomp, macOS Seatbelt, Windows AppContainer).",
    ],
    crates: [
      crate("ipc"),
      crate("protocol"),
      { name: "sunaba", href: "https://github.com/wusyong/sunaba", external: true },
    ],
    codeTitle: "Cross-process guarantees",
    code: `#[derive(MaxWireLen)]   // bounded wire size verified at compile time
SharedBuffer / DataPipe // zero-copy tiles & backpressured body streams
sunaba OS sandbox       // enforced before untrusted web content runs`,
  },
];
