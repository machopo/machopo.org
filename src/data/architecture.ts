export interface CrateLink {
  name: string;
  href: string;
  external?: boolean;
}

export type ProcessGroup = "overview" | "browser" | "renderer" | "viz" | "boundary";

/** What it says is in `locales/<language>/architecture.toml`, by its id. */
export interface ArchLayer {
  id: string;
  process: ProcessGroup;
  crates: CrateLink[];
  /** The path `code` is from; other examples' titles are translated. */
  codePath?: string;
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
    crates: [],
    isOverview: true,
  },
  // ---------------------------------------------------------------------------
  // Layer 1 (Top): Browser Process
  // ---------------------------------------------------------------------------
  {
    id: "browser",
    process: "browser",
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
    crates: [
      crate("dom_wasm"),
      { name: "wasmtime", href: "https://github.com/wusyong/wasmtime", external: true },
    ],
    codePath: "crates/dom_wasm/wit/machopo-dom.wit",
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
    crates: [
      crate("dom_js"),
      crate("bindings"),
      { name: "rusty_v8", href: "https://github.com/wusyong/rusty_v8", external: true },
    ],
    code: `bindings   V8 isolate · UnifiedHeapController · MainThreadDebugger (CDP)
dom_js     Generated JS templates · Wrappers · V8Engine / V8WorkerEngine
workers    Isolated V8 isolate & WorkerScheduler per Dedicated/SharedWorker`,
  },
  {
    id: "dom",
    process: "renderer",
    crates: [crate("dom"), crate("dom_api"), crate("dom_api_macros")],
    code: `dom_api declaration table
 ├──► dom_js   (V8 templates, wrappers & unified heap slots)
 └──► dom_wasm (Component Model machopo:dom WIT bindings)`,
  },
  {
    id: "elise",
    process: "renderer",
    crates: [
      { name: "elise", href: "https://github.com/wusyong/elise", external: true },
      crate("bindings"),
      crate("dom_wasm"),
      crate("dom"),
    ],
    code: `Wasmtime GC Objects ──┐
                      ├──► Elise Heap ──► Live DOM Nodes & Events
V8 JS Wrappers ───────┘     (shared tracing + cycle collection)`,
  },
  {
    id: "pipeline",
    process: "renderer",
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
    code: `Main Thread   Parse ─► Style ─► Layout ─► Pre-paint ─► Paint ─► Layerize
Compositor    Commit ─► Tile / Raster (vello_cpu) ─► Activate ─► Draw`,
  },
  // ---------------------------------------------------------------------------
  // Layer 3 (Bottom): GPU Process
  // ---------------------------------------------------------------------------
  {
    id: "viz",
    process: "viz",
    crates: [crate("viz"), crate("viz_platform")],
    code: `VizCompositorThread  SurfaceAggregator · HitTestAggregator · DisplayScheduler
CrGpuMain            WgpuRenderer (Metal / DX12 / Vulkan) · PlatformPresenter`,
  },
  // ---------------------------------------------------------------------------
  // Cross-Process Boundary
  // ---------------------------------------------------------------------------
  {
    id: "ipc",
    process: "boundary",
    crates: [
      crate("ipc"),
      crate("protocol"),
      { name: "sunaba", href: "https://github.com/wusyong/sunaba", external: true },
    ],
    code: `#[derive(MaxWireLen)]   // bounded wire size verified at compile time
SharedBuffer / DataPipe // zero-copy tiles & backpressured body streams
sunaba OS sandbox       // enforced before untrusted web content runs`,
  },
];
