export interface DesignScenario {
  id: string;
  title: string;
  requirements: string;
  nonFunctional: string;
  api: string;
  state: string;
  cache: string;
  errors: string;
  tradeoffs: string;
  security: string;
  accessibility: string;
  performance: string;
  testing: string;
  components: string[];
  questions: string[];
}
export const DESIGN_SCENARIOS: readonly DesignScenario[] = [
  {
    id: 'dashboard',
    title: 'Enterprise dashboard',
    requirements: 'Role-based KPI cards, date filters, drill-down routes and export jobs.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'Metrics API with server aggregation and cursor-based detail endpoints.',
    state: 'Keep filters in URL query parameters; isolate each widget’s loading/error state.',
    cache:
      'Cache queries by tenant, role and date range; show freshness and invalidate on mutations.',
    errors:
      'A failed widget must not blank the entire dashboard. Limit parallel requests and defer below-the-fold charts.',
    tradeoffs: 'Cross-widget consistency versus independently refreshed cards.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
  {
    id: 'commerce',
    title: 'E-commerce application',
    requirements: 'Product discovery, filters, detail views, checkout and order tracking.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'GET /products?cursor&filters; POST /orders with an idempotency key.',
    state: 'URL stores discovery filters; server owns inventory, payment and final prices.',
    cache: 'Cache catalogue reads; revalidate inventory at checkout, never trust a client total.',
    errors: 'Preserve cart on recoverable errors; avoid duplicate orders on retries.',
    tradeoffs: 'Fast cached browsing versus accurate stock and pricing.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
  {
    id: 'cart',
    title: 'Shopping cart',
    requirements: 'Add/remove items, adjust quantities, show totals and apply promotions.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'GET /cart; PATCH /cart/items/:id with version; POST /checkout.',
    state: 'Signal-derived totals for display; backend validates prices, stock and permissions.',
    cache: 'Persist an anonymous cart locally; reconcile it explicitly after login.',
    errors: 'Optimistic quantity changes need rollback and a conflict resolution policy.',
    tradeoffs: 'Optimistic responsiveness versus concurrent stock changes.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
  {
    id: 'users',
    title: 'User management system',
    requirements: 'Search users, edit roles, bulk actions and audit history.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'GET /users?cursor; PATCH /users/:id with If-Match; GET /audit.',
    state: 'Feature-level store tracks selection IDs; form drafts remain local.',
    cache: 'Invalidate affected list/detail queries after mutations; partition by permissions.',
    errors: 'Handle partial bulk failures per row and protect destructive actions with review.',
    tradeoffs: 'Bulk convenience versus granular authorization and auditability.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
  {
    id: 'search',
    title: 'Search autocomplete',
    requirements: 'Query suggestions, keyboard selection, recent searches and empty results.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'GET /suggestions?q&locale; cap query length and server result count.',
    state: 'Local input signal -> debounce/distinct -> switchMap; cancel stale requests.',
    cache: 'Small TTL cache keyed by normalized query and locale, with a maximum size.',
    errors: 'Render escaped labels; preserve focus and announce result counts via a live region.',
    tradeoffs: 'Debounce latency versus server load; cache freshness versus repeated queries.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
  {
    id: 'table',
    title: 'Large data table',
    requirements: 'Server filtering, sorting, pagination, column configuration and selection.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'GET /records?cursor&sort&filters; server returns stable sort and count policy.',
    state: 'URL stores query state; selected IDs are distinct from rendered rows.',
    cache: 'Cache a bounded set of pages; invalidate when sort/filter changes.',
    errors: 'Use virtual scrolling for large rendered sets; offer accessible table semantics.',
    tradeoffs: 'Virtualized density versus screen-reader access and variable row heights.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
  {
    id: 'notifications',
    title: 'Real-time notification system',
    requirements: 'Receive events, mark read, reconnect and synchronize unread counts.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'SSE or WebSocket events with sequence IDs; GET /notifications?after=sequence.',
    state: 'A normalized service merges events by ID; derived unread counts avoid drift.',
    cache: 'Persist the last acknowledged cursor; deduplicate replayed messages.',
    errors: 'Exponential backoff with jitter; close streams on logout and show connection status.',
    tradeoffs: 'SSE simplicity versus bidirectional WebSocket requirements.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
  {
    id: 'design-system',
    title: 'Design system',
    requirements: 'Reusable tokens, components, accessible interactions and versioned releases.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'Published component package with typed inputs/outputs and migration notes.',
    state: 'Component state stays internal; consumers supply values through clear contracts.',
    cache: 'Distribute versioned assets and tokens; avoid global state hidden in widgets.',
    errors: 'Test focus behavior, keyboard interactions and visual themes in consumer apps.',
    tradeoffs:
      'Flexible primitives versus consistent defaults; breaking changes versus maintenance.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
  {
    id: 'upload',
    title: 'File upload application',
    requirements: 'Select files, validate sizes, show progress, cancel and retry uploads.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'POST /uploads/session; upload chunks to signed URLs; POST /uploads/:id/complete.',
    state: 'Per-file state machine: queued, uploading, failed, cancelled, complete.',
    cache: 'Persist resumable upload IDs; expire temporary server resources.',
    errors: 'Client checks improve UX; backend verifies MIME, size, access and scans content.',
    tradeoffs: 'Parallel chunks and throughput versus memory, network load and resumability.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
  {
    id: 'auth',
    title: 'Authentication system',
    requirements: 'Login, session expiry, logout, protected navigation and permission-aware UI.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'Server-set secure HttpOnly session cookies; CSRF protection for mutations.',
    state:
      'One session service owns identity; guards improve navigation but do not authorize APIs.',
    cache: 'Avoid caching private data across users; clear user-scoped state on logout.',
    errors: 'Handle 401 once, avoid refresh loops and preserve only a safe return URL.',
    tradeoffs:
      'Cookie-based sessions versus token architecture; frontend UX versus server enforcement.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
  {
    id: 'microfrontends',
    title: 'Microfrontend architecture',
    requirements:
      'Independent domain releases with shared authentication, navigation and design tokens.',
    nonFunctional:
      'Define latency and availability targets with the interviewer; measure on representative devices. Support keyboard access, predictable failure states and tenant isolation.',
    api: 'Shell contract defines route ownership, events and version compatibility.',
    state: 'Each domain owns its state; cross-domain events carry stable business IDs.',
    cache: 'Version remote assets; define a safe fallback when a remote cannot load.',
    errors: 'Prevent duplicate framework/runtime versions; enforce CSP and trusted remote origins.',
    tradeoffs: 'Independent release cycles versus runtime integration and dependency overhead.',
    security:
      'Treat all external content as untrusted. Enforce authorization and validation on the server. Avoid unsafe HTML and secrets in client storage. Recheck access on every mutation.',
    accessibility:
      'Use semantic landmarks, meaningful labels, visible focus and keyboard controls. Announce asynchronous changes without stealing focus. Test with a screen reader.',
    performance:
      'Measure bundle cost, interaction latency and memory before optimizing. Lazy-load feature routes, bound data/rendered nodes and remove subscriptions on destruction.',
    testing:
      'Unit-test derivations and error transitions; integration-test API contracts; E2E-test the critical workflow, keyboard navigation and recovery. Mock network boundaries rather than internal details.',
    components: [
      'Feature route / container',
      'Query or session facade',
      'Presentational views',
      'API adapter and persistence boundary',
    ],
    questions: [
      'Which state belongs in the URL, client and server?',
      'What happens when the network fails halfway through?',
      'How do you prevent stale or unauthorized data?',
      'What would you measure before changing this architecture?',
    ],
  },
];
