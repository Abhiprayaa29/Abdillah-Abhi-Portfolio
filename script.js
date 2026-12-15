/**
 * ABHIPRAYA — DESIGNER × CODER & DIGITAL GARDEN
 * Art Direction: Adham Dannaway × Tania Rascia
 * Production Vanilla JavaScript Engine (Zero external dependencies)
 */

'use strict';

// =============================================================================
// 1. VERIFIED PORTFOLIO DATA ARCHITECTURE
// =============================================================================

const projectsData = {
  "lahanaman": {
    "title": "LahanAman GeoAnalytics DIY — Landslide Risk WebGIS & Decision Support System",
    "discipline": "combined",
    "role": "Full-Stack WebGIS Developer",
    "status": "Deployed WebGIS & SPK Platform",
    "problem": "Land development and site selection in Yogyakarta (DIY) require evaluating overlapping landslide susceptibility, slope steepness, soil type, geology, rainfall, and land-use constraints—data that is typically fragmented across static GIS layers.",
    "contribution": "Built the interactive WebGIS frontend with Leaflet & Leaflet-Geoman polygon drawing/upload, integrated multi-criteria SPK scoring modules, and developed the Python Flask + Shapely spatial analysis backend with STRtree indexing and Vercel serverless configuration.",
    "challenge": "Computing accurate polygon intersections, weighted Factor of Safety (FS) slope stability metrics, and land-use / sensitive-area reports in real time across multi-layer GeoJSON datasets without blocking the browser.",
    "engineering": "Python Flask API (/api/query, /api/analisis-segmen-kavling), Shapely spatial geometry repair and intersection caching, modular vanilla JS SPK engine with PDF report export, and automated Python & Node test suites.",
    "design": "Designed a clean split-pane WebGIS workspace with interactive layer toggles, synchronized spatial legend, mobile-responsive drawers, and clear multi-step SPK decision summaries.",
    "result": "Delivers real-time parcel segmentation, corridor dominance, Factor of Safety estimation, and downloadable PDF SPK reports for Yogyakarta land assessment.",
    "stack": ["Python", "Flask", "Shapely", "Leaflet", "JavaScript", "GeoJSON", "Vercel"],
    "github": "https://github.com/Abhiprayaa29/LahanAman-web",
    "image": "assets/projects/lahanaman/lahanaman-overview.webp",
    "gallery": [
      { "src": "assets/projects/lahanaman/lahanaman-overview.webp", "alt": "LahanAman GeoAnalytics DIY WebGIS map and SPK summary panel" },
      { "src": "assets/projects/lahanaman/lahanaman-criteria.webp", "alt": "LahanAman multi-criteria landslide susceptibility and slope scoring view" },
      { "src": "assets/projects/lahanaman/lahanaman-decision.webp", "alt": "LahanAman parcel decision recommendation and Factor of Safety breakdown" }
    ]
  },
  "ipguard": {
    "title": "IPGuard — Secure Digital Asset Protection Platform",
    "discipline": "combined",
    "role": "Lead Architect & Full-Stack Developer",
    "status": "Verified & Frozen (M0–M4)",
    "problem": "Traditional cloud storage exposes high-value intellectual property (CAD files, source code, media) to server compromise, phishing attacks on 2FA credentials, and trivial watermark removal.",
    "contribution": "Architected the end-to-end platform: React 19 frontend, asynchronous FastAPI backend, PostgreSQL schema, Android Keystore mobile authenticator, authenticated file vault with XChaCha20-Poly1305, and LSB cryptographic steganography with Ed25519 signatures.",
    "challenge": "Eliminating shared secrets while guaranteeing zero-knowledge file encryption and verifiable tamper detection on PNG master files. Solved by decoupling key storage into hardware TEE/StrongBox silicon and binding file transactions to an immutable audit hash chain.",
    "engineering": "209/209 backend Pytest assertions passing (100%), Playwright browser E2E test suites verified, HKDF-SHA256 session key derivation, 24-byte CSPRNG nonces, and zero-password biometric QR challenges.",
    "design": "Engineered high-density administrative console, responsive security status indicators, visual QR authentication modals, and comprehensive asset inspector with cryptographic verification cards.",
    "result": "Production-ready, frozen reference implementation with zero-password hardware authentication and mathematically verifiable asset attribution.",
    "stack": ["React 19", "FastAPI", "PostgreSQL", "Android Keystore", "XChaCha20", "Ed25519", "Docker"],
    "github": "https://github.com/Abhiprayaa29/IPGuard",
    "image": "assets/projects/ipguard/ipguard-vault.webp",
    "gallery": [
      { "src": "assets/projects/ipguard/ipguard-vault.webp", "alt": "IPGuard encrypted asset vault console showing active files and cryptographic status" },
      { "src": "assets/projects/ipguard/ipguard-verify-modal.webp", "alt": "IPGuard cryptographic verification modal validating Ed25519 signature" },
      { "src": "assets/projects/ipguard/ipguard-auth-request.webp", "alt": "IPGuard Android mobile authenticator showing biometric challenge prompt" }
    ]
  },
  "mlbb": {
    "title": "MLBB Draft Studio — Broadcast Overlays & Operator Panel",
    "discipline": "combined",
    "role": "Full-Stack Developer & UI Designer",
    "status": "Production-ready LAN tournament tool",
    "problem": "Esports tournament operators lack a single source of truth for match state, draft timers, hero pick/ban sequences, and multi-screen transparent broadcast overlays.",
    "contribution": "Engineered server-authoritative draft engine, dual-workstation operator control panel, and three transparent 1920×1080 OBS broadcast overlays synchronized in real time.",
    "challenge": "Ensuring sub-16ms live synchronization across multiple OBS workstations with zero reload flashes and crash-proof atomic state recovery.",
    "engineering": "166 backend assertions passed, 121 E2E assertions passed, 133 heroes validated with zero schema errors. Atomic POSIX file swaps prevent match rollback.",
    "design": "Designed professional esports dark broadcast aesthetic, high-contrast tournament typography, timer meters, and operator interface with instant keyboard shortcuts.",
    "result": "Deployed for competitive LAN tournament production with zero-latency synchronization between operators and live broadcast feeds.",
    "stack": ["Node.js", "Express", "Socket.IO", "OBS Studio", "TailwindCSS", "JavaScript"],
    "github": "https://github.com/Abhiprayaa29/mlbb-draft-studio",
    "image": "assets/projects/mlbb/control-panel-operator.webp",
    "gallery": [
      { "src": "assets/projects/mlbb/control-panel-operator.webp", "alt": "MLBB Draft Studio tournament dual-workstation operator console with live pick/ban selectors" },
      { "src": "assets/projects/mlbb/overlay-draft.webp", "alt": "MLBB Draft Studio transparent 1080p OBS broadcast stream overlay" },
      { "src": "assets/projects/mlbb/control-panel-grid.webp", "alt": "MLBB Draft Studio hero selection matrix and preset coordinator" }
    ]
  },
  "food-price-forecasting": {
    "title": "Food Commodity Price Analysis & Forecasting",
    "discipline": "development",
    "role": "Data Scientist & ML Pipeline Engineer",
    "status": "End-to-End CRISP-DM & Anti-Leakage Audited Pipeline",
    "problem": "National strategic food commodity prices fluctuate unevenly across provinces and retail channels (producer, traditional, modern). Forecasting price spikes reliably requires strict temporal integrity without look-ahead leakage across 925 parallel time series.",
    "contribution": "Engineered a 6-phase CRISP-DM pipeline on 1,354,641 raw PIHPS Bank Indonesia daily records (2022–2026) covering 10 commodities, 3 market channels, and 34 provinces — implementing R1–R3 data cleaning, time-aware boundary purging, provincial K-Means clustering, Random Forest early-warning spike classification, Ridge/OLS H+7 regression, and national ARIMA(2,1,2) forecasting.",
    "challenge": "Preventing target leakage across shifted lag/rolling features when splitting 925 panel series chronologically. Resolved by enforcing boundary purging (removing 6,475 boundary rows per split transition), fitting scalers/encoders strictly on the 914,436-row clean training split, and verifying with 5 automated anti-leakage assertions (T1–T5).",
    "engineering": "1,307,426 clean model-ready rows × 30 engineered features; K-Means (k=3, Silhouette 0.3523) provincial zoning; Random Forest H+7 ≥ +5% spike EWS (Recall 78.41%, ROC-AUC 0.7714 on N=199,855 test rows); OLS/Ridge H+7 regression (R² 0.9814); and 301-day fixed-origin ARIMA(2,1,2) national forecast (MAPE 5.40%, RMSE Rp 2,844.69).",
    "result": "Delivered a reproducible, end-to-end audited data science notebook and benchmark report linking provincial price volatility clusters to actionable early-warning thresholds.",
    "stack": ["Python", "Pandas", "scikit-learn", "Statsmodels ARIMA", "K-Means", "CRISP-DM"],
    "github": "https://github.com/Abhiprayaa29/1_IFB_RestuBapak",
    "image": "assets/projects/food-price-forecasting/food-arima-forecast.webp",
    "gallery": [
      { "src": "assets/projects/food-price-forecasting/food-arima-forecast.webp", "alt": "National food commodity index multi-step fixed-origin ARIMA(2,1,2) forecast vs actuals (MAPE 5.40%)" },
      { "src": "assets/projects/food-price-forecasting/food-regression-eval.webp", "alt": "H+7 continuous price regression predicted vs actual evaluation across test split" },
      { "src": "assets/projects/food-price-forecasting/food-volatility.webp", "alt": "Coefficient of variation (CV) price volatility ranking across 10 strategic food commodities" },
      { "src": "assets/projects/food-price-forecasting/food-clustering.webp", "alt": "K-Means provincial clustering Elbow and Silhouette optimization (k=3)" }
    ]
  },
  "bike-sharing": {
    "title": "Bike Sharing Analytics — Exploratory Data Analysis & Streamlit App",
    "discipline": "development",
    "role": "Data Scientist & Analytics Developer",
    "status": "Completed Dicoding Project & Live Streamlit App",
    "problem": "Urban bike-sharing systems struggle to optimize fleet distribution without empirical analysis of weather patterns, temperature curves, and rush-hour demand spikes.",
    "contribution": "Conducted end-to-end data analysis on Capital Bikeshare datasets (2011–2012): data gathering, cleaning, EDA, quantile binning demand segmentation, and built an interactive Streamlit web dashboard deployed on Streamlit Community Cloud.",
    "challenge": "Synthesizing non-linear demand spikes across rush hour commuter windows (08:00 and 17:00 on working days) versus smooth midday leisure curves on weekends.",
    "engineering": "Python, Pandas data wrangling, NumPy, Plotly interactive visualizations, Matplotlib/Seaborn statistical plots, Streamlit web deployment.",
    "design": "Designed clean data storytelling layouts with metric highlight cards, interactive filters for season and weather, and dual-axis correlation graphs.",
    "result": "Deployed live on Streamlit Community Cloud with verified statistical insights driving optimal fleet rebalancing recommendations.",
    "stack": ["Python", "Streamlit", "Pandas", "Plotly", "Data Analytics", "Seaborn"],
    "github": "https://github.com/Abhiprayaa29/bike-sharing-dashboard",
    "image": "assets/projects/bike-sharing/bike-sharing-plot-1.webp",
    "gallery": [
      { "src": "assets/projects/bike-sharing/bike-sharing-plot-1.webp", "alt": "Hourly rental demand curve: Working days peak at 08:00 & 17:00 vs weekend leisure plateau" },
      { "src": "assets/projects/bike-sharing/bike-sharing-plot-3.webp", "alt": "Correlation between ambient temperature and daily rental volume with weather condition clustering (r=0.63)" },
      { "src": "assets/projects/bike-sharing/bike-sharing-plot-5.webp", "alt": "Seasonal demand distribution and quantile binning segmentation" }
    ]
  },
  "happy-budgeting": {
    "title": "Financial Management System — Workflow Analysis & UX Prototype",
    "discipline": "design",
    "role": "System Analyst & Lead UI/UX Designer",
    "status": "Institutional Research (UPN Veteran Yogyakarta)",
    "problem": "Complex institutional budgeting and approval processes suffer from opaque paper trails, ambiguous departmental approval hierarchies, and disconnected audit documentation.",
    "contribution": "Led comprehensive requirements engineering, structured hierarchical Data Flow Diagrams (DFD Levels 0–3), modeled relational schemas, and designed a complete enterprise design system in Figma.",
    "challenge": "Translating intricate governmental financial regulations and multi-role authorization policies into intuitive, error-preventing user flows.",
    "engineering": "Authored exhaustive Software Requirements Specifications (SRS), contextual data flow architectures, entity relationship modeling, and role-permission matrices.",
    "design": "Crafted 40+ high-fidelity Figma screens, comprehensive design token library (typography, states, elevation), and interactive prototyping for multi-department approval pipelines.",
    "result": "Approved institutional blueprint and interactive prototype adopted for institutional financial platform development.",
    "stack": ["Figma", "DFD 0-3", "SRS", "Workflow Modeling", "Design Systems"],
    "github": "https://github.com/Abhiprayaa29",
    "image": "assets/projects/happy-budgeting/budgeting-dashboard.webp",
    "gallery": [
      { "src": "assets/projects/happy-budgeting/budgeting-dashboard.webp", "alt": "Institutional Financial Management System dashboard layout" },
      { "src": "assets/projects/happy-budgeting/budgeting-approval-list.webp", "alt": "Multi-tier approval verification queue and status tracker" },
      { "src": "assets/projects/happy-budgeting/budgeting-dfd-level2.webp", "alt": "Hierarchical Data Flow Diagram Level 2 verification architecture" }
    ]
  },
  "spada-bot": {
    "title": "SPADA Academic Assistant — Automated Notification Telegram Bot",
    "discipline": "development",
    "role": "Backend Developer & Automation Engineer",
    "status": "Active Automation Tool & Web Dashboard",
    "problem": "University students frequently miss assignment deadlines and lecture announcements scattered across complex learning management portals.",
    "contribution": "Built automated notification bot that monitors academic assignment queues, schedules daily deadline briefings, and delivers immediate alerts via Telegram with an accompanying web dashboard.",
    "challenge": "Handling asynchronous event webhooks and managing persistent student subscription states with high uptime.",
    "engineering": "FastAPI asynchronous service, python-telegram-bot framework, scheduled background workers, SQLite persistence.",
    "design": "Clean Telegram inline keyboard UX, markdown-formatted course briefs, and interactive snooze/acknowledgment commands.",
    "result": "Zero-maintenance personal academic notification pipeline with sub-second message delivery.",
    "stack": ["Python", "FastAPI", "Telegram Bot API", "Asyncio", "SQLite"],
    "github": "https://github.com/Abhiprayaa29/bot_spada",
    "image": "assets/projects/spada-bot/spada-bot-preview.webp",
    "gallery": [
      { "src": "assets/projects/spada-bot/spada-bot-preview.webp", "alt": "SPADA Telegram Bot automated academic notification card and system architecture" }
    ]
  },
  "simple-ar": {
    "title": "SimpleARPlacement — Augmented Reality Surface Placement Engine",
    "discipline": "combined",
    "role": "AR Developer & 3D Artist",
    "status": "Completed Mobile AR Prototype",
    "problem": "Educational mobile applications struggle to provide realistic, stable 3D object manipulation on consumer handheld devices without marker tracking.",
    "contribution": "Developed markerless AR Android application implementing real-time horizontal plane detection, raycasting hit tests, and interactive touch transformations.",
    "challenge": "Preventing mesh jitter and managing texture memory under constrained mobile GPU hardware.",
    "engineering": "Unity 3D engine, C# scripting, AR Foundation framework, Google ARCore runtime.",
    "design": "Modeled custom 3D assets in Blender, optimized polygon topology, and engineered intuitive gesture controls (rotate, pinch-scale, translate).",
    "result": "Reliable mobile AR experience with smooth 60fps tracking across diverse physical environments.",
    "stack": ["Unity", "C#", "AR Foundation", "ARCore", "Blender 3D"],
    "github": "https://github.com/Abhiprayaa29/simple-ar-placement",
    "image": "assets/projects/simple-ar/simple-ar-placement-ui.webp",
    "gallery": [
      { "src": "assets/projects/simple-ar/simple-ar-placement-ui.webp", "alt": "AR Foundation horizontal surface detection and interactive touch object placement on Android" }
    ]
  },
  "jogjalensa": {
    "title": "JogjaLensa — Camera & Lens Rental Marketplace",
    "discipline": "development",
    "role": "Full-Stack Web Developer",
    "status": "Completed Web Application",
    "problem": "Local photography rental stores in Yogyakarta rely on manual WhatsApp chat bookings, causing double-booking conflicts and inventory mismatch.",
    "contribution": "Built full-stack relational database marketplace with user authentication, catalog filtering, inventory date reservation, and rental history tracking.",
    "challenge": "Managing concurrent rental dates for limited physical lens inventory with transactional consistency.",
    "engineering": "PHP, MySQL relational schema, session-based authentication, SQL transaction safety, Apache web server.",
    "design": "Responsive interface, product specification grids, and reservation checkout forms.",
    "result": "Functional end-to-end rental management platform for photography enthusiasts in Yogyakarta.",
    "stack": ["PHP", "MySQL", "Bootstrap", "JavaScript", "HTML/CSS"],
    "github": "https://github.com/Abhiprayaa29/ProjectPemogramanWeb-Abdillah-Abhi",
    "image": "assets/jogjalensa-malioboro-small.webp",
    "gallery": [
      { "src": "assets/jogjalensa-malioboro-small.webp", "alt": "JogjaLensa photography catalog preview" }
    ]
  },
  "cerberus": {
    "title": "Cerberus — AI Orchestrator for Penetration Testing Workflow",
    "discipline": "development",
    "role": "AI Agent Engineer & Security Developer",
    "status": "Production Tool (OpenCode + oh-my-open-pentest)",
    "problem": "Traditional penetration testing requires heavy manual coordination between reconnaissance, vulnerability scanning, verification, and reporting, creating significant analyst fatigue.",
    "contribution": "Architected Cerberus, the autonomous AI orchestration agent inside oh-my-open-pentest (OpenCode framework) that plans engagements, delegates specialized tasks to sub-agents, verifies security findings, and drives the complete pentest lifecycle.",
    "challenge": "Ensuring sub-agent containment, deterministic task delegation, and eliminating false positives before reporting.",
    "engineering": "TypeScript, Bun runtime, OpenCode framework, autonomous multi-agent delegation patterns, structured Markdown report generation.",
    "design": "Interactive terminal orchestration UI, agent status visualizer, and structured audit logs.",
    "result": "Coordinated security testing teams with zero-babysitting autonomous task planning and verification.",
    "stack": ["TypeScript", "Bun", "OpenCode", "AI Agents", "Cybersecurity", "Automation"],
    "github": "https://github.com/Abhiprayaa29/Cerberus",
    "image": "assets/projects/cerberus/orchestrator-atlas.webp",
    "gallery": [
      { "src": "assets/projects/cerberus/orchestrator-atlas.webp", "alt": "Cerberus AI orchestrator spawning parallel engineer agents for task verification" },
      { "src": "assets/projects/cerberus/core-loop.webp", "alt": "Cerberus Plan-Delegate-Verify-Ship core execution loop" },
      { "src": "assets/projects/cerberus/ultrawork-flow.webp", "alt": "Cerberus Ultrawork parallel orchestration workflow" }
    ]
  },
  "ucd-comp": {
    "title": "UX Competition Best Video Case Study — Find IT! UGM",
    "discipline": "design",
    "role": "Lead UX Researcher & Product Designer (Team Aku Ada Ide)",
    "status": "Winner: Best Video Award & National Finalist (KMTETI FT UGM)",
    "problem": "Public transit commuters face severe cognitive friction when planning multi-modal trips across buses, commuter trains, and micro-transit under changing schedules.",
    "contribution": "Conducted user research interviews, constructed user personas, empathy maps, journey frameworks, low-fidelity wireframes, high-fidelity interactive Figma prototypes, and directed the award-winning concept demonstration video.",
    "challenge": "Designing an accessible interface for users of varying digital literacy levels while retaining rich live schedule data.",
    "engineering": "Heuristic evaluation (Nielsen 10), cognitive walkthroughs, System Usability Scale (SUS) benchmark testing.",
    "design": "High-contrast transit route maps, large accessible tap targets, unified timeline trip cards, and WCAG AA compliant color contrast.",
    "result": "Awarded Winner: Best Video Award and selected as National Finalist at Find IT! 2026 (KMTETI Fakultas Teknik UGM).",
    "stack": ["Figma", "User Research", "UCD", "Heuristic Evaluation", "Usability Testing"],
    "github": "https://github.com/Abhiprayaa29",
    "image": "assets/sertifikat/findit-2026-best-video.webp",
    "gallery": [
      { "src": "assets/sertifikat/findit-2026-best-video.webp", "alt": "Official Best Video Winner Certificate, UX Competition Find IT! 2026, KMTETI FT UGM" },
      { "src": "assets/sertifikat/preview/findit-2026-finalis-full.webp", "alt": "National Finalist Certificate, Future Innovation and Discovery IT! 2026" }
    ]
  },
  "wearable-3d": {
    "title": "Wearable Device — Interactive 3D Product Showcase",
    "discipline": "design",
    "categoryLabel": "3D Modeling & Product Visualization",
    "role": "3D Designer / 3D Modeler",
    "status": "Interactive 3D & Studio Render Showcase",
    "overview": "An interactive 3D product visualization showcasing the modeling, enclosure structure, component details, and overall form of a wearable device concept. The showcase combines a real-time web 3D model with studio PBR and clay renders to communicate exterior proportions, parting lines, and mechanical detailing from every angle.",
    "problem": "Static orthographic drawings and isolated screenshots rarely communicate how a compact wearable enclosure feels in three dimensions — especially around curved shells, strap lug transitions, recessed intake grilles, and sliding access mechanisms. A clear, inspectable 3D presentation was needed to review form continuity and component fit visually.",
    "designApproach": "Focused on industrial design clarity: clean chamfered transitions, balanced wrist-worn proportions, legible parting lines between upper and lower shells, and restrained matte material look-development so surface curvature and functional cutouts remain easy to read in both light and dark viewing environments.",
    "modelingProcess": "Built in Blender as a modular multi-part hard-surface assembly covering the outer shell, upper cover, sliding access lid, guide rails, tactile buttons, side intake grille, strap lugs, buckle hardware, and internal packaging proxies. Meshes were cleaned of microscopic bevel slivers, checked for manifold topology, centered at world origin, and exported to glTF/GLB for smooth real-time web rendering.",
    "productFeatures": "Rounded two-piece wearable enclosure with recessed side intake grille, top sliding access hatch on dual guide rails, precision nozzle outlet, dual side tactile buttons, rear service cover, and integrated 20 mm strap lug and buckle geometry.",
    "contribution": "My role was specifically 3D modeling and product visualization: constructing and refining the 3D enclosure geometry, organizing modular mechanical parts, setting up studio Cycles PBR and clay look-development renders, and optimizing the model for interactive web 3D exploration. I did not develop the underlying hardware, electronics, firmware, or the broader product concept.",
    "stack": ["Blender", "3D Product Modeling", "Cycles PBR", "Clay Look-Dev", "glTF / Web 3D"],
    "image": "assets/projects/wearable-3d/wearable-hero.webp",
    "model3d": {
      "src": "assets/projects/wearable-3d/wearable-device.glb",
      "poster": "assets/projects/wearable-3d/wearable-hero.webp",
      "alt": "Interactive 3D model of a wearable device product enclosure concept"
    },
    "gallery": [
      { "src": "assets/projects/wearable-3d/wearable-hero.webp", "alt": "Wearable device concept studio hero render showcasing rounded enclosure silhouette and PBR materials" },
      { "src": "assets/projects/wearable-3d/wearable-product-view.webp", "alt": "Wearable device three-quarter product view highlighting strap lugs, buckle hardware, and surface finish" },
      { "src": "assets/projects/wearable-3d/wearable-detail.webp", "alt": "Close-up detail render of wearable enclosure parting lines, side intake grille, and tactile buttons" },
      { "src": "assets/projects/wearable-3d/wearable-nozzle-closeup.webp", "alt": "Close-up render of the precision outlet port and sliding access lid mechanism" },
      { "src": "assets/projects/wearable-3d/wearable-clay-hero.webp", "alt": "Studio clay render verifying clean form language, bevel transitions, and surface continuity" }
    ]
  },
  "station-3d": {
    "title": "Coastal Railway Station — Interactive 3D Environment Showcase",
    "discipline": "design",
    "categoryLabel": "3D Environment & Architectural Visualization",
    "role": "3D Environment Artist / 3D Modeler",
    "status": "Interactive 3D Diorama & Cycles Render Showcase",
    "sectionLabels": {
      "overview": "Environment Overview",
      "features": "Architectural & Scene Elements",
      "gallery": "Environment Visualization Gallery"
    },
    "overview": "An interactive 3D architectural environment and web diorama of a coastal railway station platform at golden hour. The showcase pairs a real-time interactive glTF diorama with Cycles PBR renders to highlight structural clarity, material contrast, and atmospheric sunset storytelling.",
    "problem": "Early scene iterations suffered from visual clutter, intersecting geometry, protruding roof beams, floating wall panels, and heavy raw polygon counts (550k+ faces) that made the environment unsuitable for both portfolio presentation and real-time web viewing.",
    "designApproach": "Applied architectural discipline inspired by minimalist Japanese coastal stations: clean pitched steel canopy framing with flush purlins and rafters, crystal-clear windbreak glass panels, uniform grounded utility cabinets, warm timber-slat seating, full-length sea-edge safety railings, and cohesive golden-hour lighting.",
    "modelingProcess": "Refined and rebuilt key architectural assemblies in Blender with crisp beveled flat-normal shading, grounded masonry plinth detailing, and procedural PBR roughness variation. For web interactivity, the scene was cleanly bisected into a centered 15 × 20 m architectural diorama plinth, decimated to ~42k polygons, converted to glTF-native PBR materials, and exported as a 4.5 MB uncompressed GLB for strict-CSP real-time rendering.",
    "productFeatures": "Cantilevered steel-and-glass station shelter with warm linear canopy lighting, three aligned utility cabinets with flush doors and louvered vents, timber-slat waiting bench, grounded station signboard, masonry retaining wall with concrete footing, weathered railway ballast and sleepers, and continuous coastal safety railing.",
    "contribution": "Handled the complete 3D architectural cleanup, structural redesign of the shelter and platform furnishings, Cycles golden-hour look-development and rendering, and real-time diorama optimization for interactive web 3D exploration.",
    "stack": ["Blender", "3D Environment Design", "Cycles PBR", "Architectural Look-Dev", "glTF / Web 3D"],
    "image": "assets/projects/station-3d/station-hero.webp",
    "model3d": {
      "src": "assets/projects/station-3d/station-scene.glb",
      "poster": "assets/projects/station-3d/station-hero.webp",
      "alt": "Interactive 3D architectural diorama of a coastal railway station platform",
      "cameraOrbit": "42deg 72deg 105%",
      "fieldOfView": "34deg"
    },
    "gallery": [
      { "src": "assets/projects/station-3d/station-hero.webp", "alt": "Coastal railway station golden-hour hero render highlighting trackside leading lines, shelter silhouette, and sunset atmosphere" },
      { "src": "assets/projects/station-3d/station-shelter-detail.webp", "alt": "Close-up architectural detail of the steel shelter canopy, warm linear lighting, timber bench, utility cabinets, and station signboard" },
      { "src": "assets/projects/station-3d/station-overview.webp", "alt": "Elevated three-quarter architectural overview showing platform proportions, sea-edge safety railing, and railway ballast" }
    ]
  }
};

// Organized Shelves Data categorized into the 4 authentic digital garden shelves
const shelvesData = [
  // 01. FUNDAMENTALS
  {
    "id": "design-systems-enterprise",
    "shelf": "01. Fundamentals",
    "shelfKey": "fundamentals",
    "title": "Design Systems & Token Hierarchy in Figma for Complex Enterprise Workflows",
    "date": "Oct 2026",
    "tags": ["Design Systems", "Figma Variables", "Tokens", "Enterprise UI"],
    "summary": "Building scalable design token hierarchies across color semantics, typography scales, elevation, and component variants for high-density administrative software.",
    "content": "### The Challenge of High-Density Enterprise UI\nAdministrative platforms (such as university budgeting and institutional audit trackers) suffer when designers treat them like minimalist consumer apps. They require high data density, clear visual hierarchy, and unambiguous status communication.\n\n### Design Token Architecture\n1. **Primitive Tokens:** Raw values (`blue-500: #3b82f6`, `slate-900: #0f172a`).\n2. **Semantic Tokens:** Purpose-bound tokens (`color-action-primary: {blue-500}`, `color-surface-elevated: {slate-900}`).\n3. **Component Tokens:** Scoped parameters (`table-header-bg`, `status-pill-badge-text`).\n4. **Interactive Variants:** In Figma, states (Default, Hover, Active, Disabled, Focus) are coupled to keyboard navigation requirements, ensuring high-fidelity interactive prototypes match production frontend components 1:1."
  },
  {
    "id": "ucd-national-competition",
    "shelf": "01. Fundamentals",
    "shelfKey": "fundamentals",
    "title": "User-Centered Design & Usability Testing in High-Stakes National UX Competitions",
    "date": "Jul 2026",
    "tags": ["UCD", "Heuristic Evaluation", "SUS Testing", "User Research"],
    "summary": "Methodology for conducting rapid user interviews, affinity diagramming, heuristic audits, and System Usability Scale (SUS) benchmarks under competition constraints.",
    "content": "### The Rigor Behind Winning UX Design\nDesign competitions are not art contests; they evaluate whether a design solution solves real user pain points backed by empirical evidence.\n\n### Applied UCD Framework\n1. **Empathy Discovery:** Semi-structured user interviews uncovering behavioral workarounds and cognitive friction points.\n2. **Affinity Mapping:** Clustering qualitative feedback into primary problem themes.\n3. **Heuristic Evaluation:** Auditing interface wireframes against Nielsen's 10 Usability Heuristics before visual styling.\n4. **Quantitative Usability Testing:** Measuring task completion rates, error frequency, and System Usability Scale (SUS) scores across user test cohorts."
  },
  {
    "id": "data-science-foundations",
    "shelf": "01. Fundamentals",
    "shelfKey": "fundamentals",
    "title": "Data Science Foundations: Exploratory Data Analysis & Statistical Inference",
    "date": "Aug 2026",
    "tags": ["Data Science", "Python", "Pandas", "Statistical Inference"],
    "summary": "Key principles of cleaning tabular data, handling missing distributions, detecting outliers with IQR, and hypothesis testing.",
    "content": "### The Foundations of Empirical Analysis\nBefore applying predictive algorithms or machine learning classifiers, understanding the data distribution is paramount.\n\n### Core Analytical Phases\n1. **Data Wrangling:** Imputing missing values using median (for skewed distributions) or mode (for categorical factors), detecting duplicates, and normalizing scales.\n2. **Exploratory Data Analysis (EDA):** Visualizing feature covariance via heatmaps, box plots for IQR outlier detection, and kernel density estimates.\n3. **Statistical Validation:** Running t-tests or Chi-square independence tests to ensure observed differences represent true population signals rather than sampling variance."
  },

  // 02. DEEP DIVES
  {
    "id": "hw-bound-auth",
    "shelf": "02. Deep Dives",
    "shelfKey": "deep-dives",
    "title": "Hardware-Bound Authentication via Android Keystore & ECDSA P-256",
    "date": "Nov 2026",
    "tags": ["Android Keystore", "ECDSA P-256", "Hardware TEE", "Zero-Password"],
    "summary": "Architectural breakdown of eliminating shared secrets using non-exportable hardware keys inside Android TEE/StrongBox to sign cryptographic server challenges.",
    "content": "### Context & The Problem\nTraditional two-factor authentication (SMS OTP, email codes, authenticator apps) relies on shared secrets that can be phished via adversary-in-the-middle (AiTM) reverse proxies.\n\n### Cryptographic Architecture in IPGuard\n1. **Key Generation:** Keys are generated directly within the device's **Trusted Execution Environment (TEE)** or **StrongBox Keymaster** using the `NIST P-256` elliptic curve (secp256r1).\n2. **Challenge-Response Workflow:**\n   - Server issues a high-entropy CSPRNG nonce with a 60-second validity window.\n   - The Android client scans a dynamic QR code containing the session UUID and payload digest.\n   - The user authorizes via biometric prompt (Class 3 BiometricPrompt with CryptoObject).\n   - The private key signs `SHA256(nonce || timestamp || client_id)`.\n   - The server verifies the ECDSA signature using the registered public key stored in PostgreSQL.\n3. **Security Properties:**\n   - **Non-Exportability:** The private key never leaves hardware silicon, even under OS-level root compromise.\n   - **Replay Prevention:** Server invalidates the nonce upon first verification attempt.\n   - **Phishing Resistance:** The signed challenge includes origin-bound domain parameters."
  },
  {
    "id": "aead-vault-encryption",
    "shelf": "02. Deep Dives",
    "shelfKey": "deep-dives",
    "title": "Authenticated Zero-Knowledge Vault Encryption with XChaCha20-Poly1305 AEAD",
    "date": "Nov 2026",
    "tags": ["XChaCha20-Poly1305", "AEAD", "HKDF-SHA256", "CSPRNG"],
    "summary": "Implementing client-side authenticated file encryption with 24-byte CSPRNG nonces and HKDF per-session key derivation to protect assets at rest.",
    "content": "### Why XChaCha20-Poly1305?\nStandard AES-GCM uses a 96-bit (12-byte) nonce. If a nonce is ever reused with the same key, both confidentiality and authenticity are completely broken. With automated bulk operations, nonce collision probability under AES-GCM becomes a tangible risk.\n\n**XChaCha20-Poly1305** extends the nonce size to **192 bits (24 bytes)**:\n- Nonces can be generated safely using CSPRNG (`os.urandom(24)`) without tracking global counters.\n- Negligible collision probability over billions of encrypted blocks.\n- Exceptional performance on CPUs lacking hardware AES-NI instructions.\n\n### Cryptographic Pipeline in IPGuard\n1. Master secret derived via **HKDF-SHA256** with unique salt and domain separation info.\n2. Digital asset stream encrypted into chunks with individual Poly1305 MAC authentication tags.\n3. Decryption rejects the payload immediately if any bit in the ciphertext or tag is modified prior to plaintext recovery."
  },
  {
    "id": "realtime-socket-state",
    "shelf": "02. Deep Dives",
    "shelfKey": "deep-dives",
    "title": "Real-Time State Synchronization for Broadcast Overlays via Socket.IO",
    "date": "Oct 2026",
    "tags": ["Socket.IO", "OBS Browser Source", "Event-Driven", "Atomic State"],
    "summary": "Engineering a deterministic LAN state engine where tournament draft picks, countdown timers, and match scores sync to transparent OBS overlays with zero reload latency.",
    "content": "### Broadcast Engineering Requirements\nLive esports production demands zero visual glitching. If an operator updates a match score, drafts a hero, or triggers a pause, multiple 1080p OBS Browser Sources across production workstations must update concurrently within 16ms (1 frame at 60fps).\n\n### Architectural Implementation in MLBB Draft Studio\n1. **Server-Authoritative State Engine:** The browser UI never mutates state directly. All actions (pick, ban, timer tick, swap) dispatch action payloads to Express/Socket.IO backend.\n2. **Atomic Persistence:**\n   - Server writes state to a `.tmp` file and executes an atomic POSIX rename.\n   - Crash-proof state recovery prevents match rollback in power or network drops.\n3. **Decoupled Overlays:**\n   - Transparent OBS overlays (draft, scoreboard, Sponsor Edition) subscribe only to broadcast delta channels.\n   - Clean CSS transforms eliminate repaint flashes during live on-air transitions."
  },
  {
    "id": "dfd-enterprise-modeling",
    "shelf": "02. Deep Dives",
    "shelfKey": "deep-dives",
    "title": "Multi-Tier Workflow Modeling: DFD Levels 0–3 in Institutional Financial Systems",
    "date": "Oct 2026",
    "tags": ["DFD Levels 0-3", "System Analysis", "SRS", "Governance"],
    "summary": "Methodology for translating complex governmental budgeting regulations and multi-role approvals into rigorous Data Flow Diagrams and Software Requirements Specifications.",
    "content": "### Bridging Regulation and Engineering\nDuring research on financial management systems at UPN “Veteran” Yogyakarta, the core challenge was mapping hierarchical governance policies (PPK, Dean, Treasurer, Auditor) into unambiguous software contracts.\n\n### Hierarchical Data Flow Architecture\n- **Context Diagram (Level 0):** Defines external entities, system boundaries, and top-level document streams (budget proposals, disbursement receipts, accountability reports).\n- **DFD Level 1:** Deconstructs the system into core operational processes: (1.0) Proposal Ingestion, (2.0) Verification & Validation, (3.0) Multi-Tier Approval, (4.0) Disbursement, (5.0) Audit & Accountability.\n- **DFD Level 2 & 3:** Unpacks validation mechanics: boundary limits, account code verification, digital voucher generation, and rejection rollback branches.\n- **Outcome:** Comprehensive SRS that eliminates scope ambiguity before frontend prototype and backend schema development."
  },
  {
    "id": "cryptographic-steganography",
    "shelf": "02. Deep Dives",
    "shelfKey": "deep-dives",
    "title": "Invisible Cryptographic Watermarking: LSB Steganography & Ed25519 Signatures",
    "date": "Nov 2026",
    "tags": ["Steganography", "LSB", "Ed25519", "Audit Hash Chain"],
    "summary": "Embedding verifiable, tamper-evident authorship proofs directly into the pixel LSB channel of PNG master files backed by asymmetric digital signatures.",
    "content": "### Overcoming Visible Watermarking Flaws\nVisible watermarks ruin master artwork and are readily removed by AI inpainting. Metadata headers (EXIF) are routinely deleted by messaging apps and social media platforms.\n\n### The LSB Cryptographic Framing Pipeline\n1. **Binary Packet Framing:** Header `IPGW` (4 bytes) + Version (1 byte) + License ID (16 bytes UUID) + SHA-256 Digest of Original (32 bytes) + Ed25519 Signature (64 bytes).\n2. **Embedding:** The bitstream is written across the Least Significant Bits of the RGB channels in 24-bit PNG files. The perceptual visual change is zero (delta E < 0.1).\n3. **Audit Hash Chain:** Every embedding and verification event generates a SHA-256 hash linked to the previous transaction hash, creating an immutable internal audit ledger."
  },
  {
    "id": "sqli-exploitation-defense",
    "shelf": "02. Deep Dives",
    "shelfKey": "deep-dives",
    "title": "Time-Based Blind SQLi Exploitation Proof-of-Concept & PDO Parameterization",
    "date": "Apr 2026",
    "tags": ["SQLi", "Security Research", "PDO", "Defensive Engineering"],
    "summary": "Technical analysis of inferring database schema via sleep latency anomalies under zero-output conditions, and defensive mitigation via prepared statements.",
    "content": "### Exploitation Mechanics (Research Laboratory)\nUnder time-based blind SQL injection, the target application reveals no error messages and no database output in the HTTP response. Data extraction is achieved by evaluating boolean conditions paired with delay commands (`WAITFOR DELAY` / `SLEEP()`):\n- If `SUBSTRING(user(), 1, 1) = 'a'`, sleep 5 seconds; otherwise return immediately.\n- By sampling HTTP response latency across binary search iterations, full ASCII strings can be reconstructed bit by bit.\n\n### Comprehensive Defense\n1. **Prepared Statements (PDO):** Code and data must be strictly separated. Query plan compilation occurs before input substitution.\n2. **Principle of Least Privilege:** Database application user accounts must lack schema manipulation or table dump privileges.\n3. **Strict Type Casting:** Enforce strict integer parsing for numeric identifiers."
  },

  // 03. REBUILDING THE WHEEL
  {
    "id": "academic-automation-fastapi",
    "shelf": "03. Rebuilding the Wheel",
    "shelfKey": "rebuilding-the-wheel",
    "title": "Automating Academic Workflows: Event-Driven Telegram Bots with FastAPI",
    "date": "Sep 2026",
    "tags": ["FastAPI", "Telegram Bot API", "Cron Scheduling", "Webhooks"],
    "summary": "Designing a reliable notification and assignment sync service using asynchronous webhooks, cron scheduling, and Telegram Bot API.",
    "content": "### Workflow Motivation\nBalancing university coursework, research assistantships, and independent software development requires zero-friction task management. Relying on manually checking university portals (SPADA) leads to missed deadlines.\n\n### Technical Implementation\n1. **Asynchronous Gateway:** FastAPI handles incoming webhook requests from university alert feeds and user slash commands.\n2. **Scheduled Dispatch Engine:** Async background tasks query course API endpoints, compute pending assignment deltas, and format daily briefings.\n3. **Telegram Interface:** Interactive inline keyboards allow users to mark assignments complete, snooze reminders, or request syllabus outlines on demand."
  },
  {
    "id": "unity-ar-surface-tracking",
    "shelf": "03. Rebuilding the Wheel",
    "shelfKey": "rebuilding-the-wheel",
    "title": "Surface Plane Detection & Spatial Constraints in AR Foundation & ARCore",
    "date": "Oct 2026",
    "tags": ["Unity", "C#", "AR Foundation", "ARCore"],
    "summary": "Implementation details of surface plane classification, raycast hit testing, gesture manipulation, and spatial anchor stabilization on Android AR devices.",
    "content": "### Spatial Computing Mechanics\nAugmented reality requires mapping digital 3D meshes into real-world geometry with physical plausibility.\n\n### Implementation in SimpleARPlacement\n1. **AR Plane Manager:** Tracks feature points detected by the device camera and IMU sensors, classifying horizontal surfaces (floors, tabletops).\n2. **Raycasting Hit Testing:** When a screen tap occurs, `ARRaycastManager` fires a vector into the point cloud to find the nearest valid plane intersection.\n3. **Transform Constraints:** Custom C# scripts constrain rotation to the Y-axis (preventing unnatural tilting) and clamp scale factors within safe physical bounds."
  },
  {
    "id": "ai-agents-skillsbuild",
    "shelf": "03. Rebuilding the Wheel",
    "shelfKey": "rebuilding-the-wheel",
    "title": "Building Autonomous AI Agents: Architecture, Tool Calling & Structured Prompts",
    "date": "Oct 2026",
    "tags": ["AI Agents", "Tool Calling", "ReAct Framework", "IBM SkillsBuild"],
    "summary": "Architectural breakdown of autonomous agents: reasoning loops, deterministic tool invocation, structured JSON schemas, and safety boundaries.",
    "content": "### The Agentic Paradigm\nUnlike static single-turn prompt-response LLM usage, autonomous agents operate inside an iterative execution loop: **Reason → Plan → Act → Observe → Conclude**.\n\n### Key Architectural Pillars\n1. **Reasoning Engine (ReAct):** Breaking down high-level user intents into sequential sub-tasks.\n2. **Tool Definition via JSON Schema:** Declaring parameter schemas that the language model can invoke deterministically with validated arguments.\n3. **Observation Feedback:** Executing the tool locally, capturing the exact stdout/stderr or API return, and re-feeding it into the model context.\n4. **Safety Boundaries:** Enforcing timeout limits, maximum recursion loops, and strict sandboxed execution to prevent unbounded resource consumption."
  },

  // 04. CREATIVE PRACTICE
  {
    "id": "blender-3d-pipeline",
    "shelf": "04. Creative Practice",
    "shelfKey": "creative-practice",
    "title": "3D Asset Modeling & Spatial Pipeline in Blender for Interactive Real-Time Engines",
    "date": "May 2026",
    "tags": ["Blender 3D", "PBR Shading", "Mesh Topology", "Unity Pipeline"],
    "summary": "Low-poly mesh optimization, UV unwrapping, PBR material creation, and glTF/FBX export pipelines targeting mobile AR rendering.",
    "content": "### Balancing Fidelity and Mobile AR Performance\nMobile AR engines run under stringent thermal and battery limits. Models with excessive polygon density or uncompressed 4K textures trigger severe frame-rate drops.\n\n### Modeling Pipeline\n1. **Topology Optimization:** Modeling with clean quads, removing non-manifold vertices, and utilizing normal baking to capture high-resolution bevels onto lightweight meshes.\n2. **PBR Texturing:** Packaging Metallic, Roughness, and Ambient Occlusion into a single channel-packed texture map (ORM) to minimize draw calls.\n3. **Unity glTF/FBX Ingestion:** Rigorous origin pivot placement at ground contact point to ensure AR surface raycasts place objects seamlessly on physical planes."
  },
  {
    "id": "spatial-webgis-modeling",
    "shelf": "04. Creative Practice",
    "shelfKey": "creative-practice",
    "title": "Geospatial Modeling & Decision Support Systems for Landslide Susceptibility",
    "date": "Nov 2026",
    "tags": ["WebGIS", "Spatial Analysis", "DSS / SPK", "GeoJSON"],
    "summary": "Multi-criteria spatial analysis combining slope, lithology, rainfall data, and land cover into a WebGIS vulnerability decision support system.",
    "content": "### Problem Statement\nIn hilly regions such as Yogyakarta (Imogiri, Dlingo, Kulon Progo), landslide susceptibility assessment requires integrating heterogeneous geographic layers with varying spatial resolutions and physical scales.\n\n### Decision Support Framework in LahanAman\n1. **Layer Parameterization:**\n   - Slope gradient (DEM derived percentage categories).\n   - Soil thickness and lithological formation stability.\n   - Average monthly precipitation isohyets.\n   - Land cover classifications from multispectral satellite imagery.\n2. **Spatial Multi-Criteria Evaluation (AHP / Weighted Sum):**\n   - Normalized weight matrices assigned to each layer based on geotechnical literature.\n   - Spatial overlay calculations yielding categorized hazard indices (Low, Moderate, High, Critical).\n3. **WebGIS Interface:**\n   - Interactive GeoJSON polygon rendering with dynamic choropleth styling.\n   - Query inspector for localized coordinates with immediate mitigation guidelines."
  }
];

// Definition of the 4 authentic shelves for the digital garden
const shelfCategories = [
  {
    key: "fundamentals",
    number: "01",
    name: "Fundamentals",
    description: "Foundational knowledge and core principles across interface design, typography, layout, and software engineering."
  },
  {
    key: "deep-dives",
    number: "02",
    name: "Deep Dives",
    description: "Advanced explorations into systems architecture, cryptographic protocols, zero-knowledge storage, and real-time synchronization."
  },
  {
    key: "rebuilding-the-wheel",
    number: "03",
    name: "Rebuilding the Wheel",
    description: "Functional systems and prototypes built from scratch to understand how underlying engines and protocols operate."
  },
  {
    key: "creative-practice",
    number: "04",
    name: "Creative Practice",
    description: "Explorations at the intersection of visual communication, 3D modeling pipelines, spatial computing, and interactive prototypes."
  }
];

// =============================================================================
// 2. SIGNATURE ADHAM-INSPIRED ANIMATED CUTOUT PORTRAIT ENGINE
// =============================================================================

function initInteractiveSplitHero() {
  const portrait = document.getElementById('heroPortrait') || document.querySelector('.adham-portrait-container');
  const heroGrid = document.querySelector('.hero-editorial-grid');
  const designerCol = document.querySelector('.hero-col-designer');
  const coderCol = document.querySelector('.hero-col-coder');
  
  if (!portrait) return;

  let currentSplit = 50.0;
  let targetSplit = 50.0;
  let isHoveringColumn = false;
  let isPointerDown = false;
  let animFrameId = null;

  // Check prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Set CSS property for both the portrait clip-path AND the dynamic text reveal
  function updateDOMSplit(val) {
    portrait.style.setProperty('--split-percent', `${val.toFixed(2)}%`);

    if (!heroGrid) return;

    // Adham Dannaway dynamic text opacity and slide calculation:
    // val = 100 is Designer (left)
    // val = 0 is Coder (right)
    // val = 50 is center neutral resting state (text hidden, focus on portrait + titles)
    let dProgress = 0;
    let cProgress = 0;
    let dTitleOp = 0.85;
    let cTitleOp = 0.85;

    if (val > 51.0) {
      // Scales smoothly from 0 at 51% to 1.0 at 75%
      dProgress = Math.min(1, Math.max(0, (val - 51.0) / 24.0));
      dTitleOp = 0.85 + (0.15 * dProgress);
      cTitleOp = Math.max(0.25, 0.85 - (0.6 * dProgress));
    } else if (val < 49.0) {
      // Scales smoothly from 0 at 49% to 1.0 at 25%
      cProgress = Math.min(1, Math.max(0, (49.0 - val) / 24.0));
      cTitleOp = 0.85 + (0.15 * cProgress);
      dTitleOp = Math.max(0.25, 0.85 - (0.6 * cProgress));
    }

    heroGrid.style.setProperty('--designer-opacity', dProgress.toFixed(3));
    heroGrid.style.setProperty('--designer-transform-x', `${((1 - dProgress) * -18).toFixed(1)}px`);
    heroGrid.style.setProperty('--designer-pointer', dProgress > 0.4 ? 'auto' : 'none');
    heroGrid.style.setProperty('--designer-title-opacity', dTitleOp.toFixed(2));

    heroGrid.style.setProperty('--coder-opacity', cProgress.toFixed(3));
    heroGrid.style.setProperty('--coder-transform-x', `${((1 - cProgress) * 18).toFixed(1)}px`);
    heroGrid.style.setProperty('--coder-pointer', cProgress > 0.4 ? 'auto' : 'none');
    heroGrid.style.setProperty('--coder-title-opacity', cTitleOp.toFixed(2));
  }

  // Animation Loop with smooth lerp easing (Zeno's paradox)
  function animate() {
    if (prefersReducedMotion) {
      currentSplit = targetSplit;
      updateDOMSplit(currentSplit);
      animFrameId = null;
      return;
    }

    const diff = targetSplit - currentSplit;
    if (Math.abs(diff) > 0.05) {
      currentSplit += diff * 0.14;
      updateDOMSplit(currentSplit);
      animFrameId = requestAnimationFrame(animate);
    } else {
      currentSplit = targetSplit;
      updateDOMSplit(currentSplit);
      animFrameId = null;
    }
  }

  function setTarget(val) {
    targetSplit = Math.max(0, Math.min(100, val));
    if (!animFrameId) {
      animFrameId = requestAnimationFrame(animate);
    }
  }

  // 1. Column Hover States (Full Designer 100% vs Full Coder 0%)
  if (designerCol) {
    designerCol.addEventListener('mouseenter', () => {
      isHoveringColumn = true;
      setTarget(100.0); // Reveal full artistic designer portrait and text
    });
    designerCol.addEventListener('mouseleave', () => {
      isHoveringColumn = false;
      setTarget(50.0);  // Return to 50/50 balance
    });
    // Mobile tap support
    designerCol.addEventListener('click', () => {
      setTarget(100.0);
    });
  }

  if (coderCol) {
    coderCol.addEventListener('mouseenter', () => {
      isHoveringColumn = true;
      setTarget(0.0);   // Reveal full clean photographic coder portrait and text
    });
    coderCol.addEventListener('mouseleave', () => {
      isHoveringColumn = false;
      setTarget(50.0);  // Return to 50/50 balance
    });
    // Mobile tap support
    coderCol.addEventListener('click', () => {
      setTarget(0.0);
    });
  }

  // 2. Interactive Pointer Movement & Drag Across Hero
  if (heroGrid) {
    const handleMove = (clientX) => {
      const rect = heroGrid.getBoundingClientRect();
      const x = clientX - rect.left;
      // Invert percentage so left side = 100% Designer, right side = 0% Coder
      const pct = (1 - (x / rect.width)) * 100;
      setTarget(pct);
    };

    heroGrid.addEventListener('pointermove', (e) => {
      if (isHoveringColumn) return;
      handleMove(e.clientX);
    });

    heroGrid.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button, input')) return;
      isPointerDown = true;
      isHoveringColumn = false;
      handleMove(e.clientX);
    });

    window.addEventListener('pointerup', () => {
      isPointerDown = false;
    });

    heroGrid.addEventListener('pointerleave', () => {
      if (isPointerDown) return;
      isHoveringColumn = false;
      setTarget(50.0);
    });
  }

  // 3. Direct Tap on Portrait Toggles State on Mobile
  let toggleState = 0; // 0: 50/50, 1: Designer (100), 2: Coder (0)
  portrait.addEventListener('click', () => {
    toggleState = (toggleState + 1) % 3;
    if (toggleState === 1) setTarget(100.0);
    else if (toggleState === 2) setTarget(0.0);
    else setTarget(50.0);
  });

  // Initial render at 50%
  updateDOMSplit(50.0);
}

// =============================================================================
// 3. SELECTED WORK SECTION (FILTERS & CASE STUDY MODAL)
// =============================================================================

function initWorkSection() {
  const filterBtns = document.querySelectorAll('.work-filter-bar .filter-btn');
  const categoryGroups = document.querySelectorAll('.work-category-group');
  const projectDialog = document.getElementById('projectDialog');
  const dialogClose = document.getElementById('projectDialogClose');
  const dialogBody = document.getElementById('projectDialogBody');

  let activeWorkFilter = 'all';

  function applyWorkVisibility() {
    categoryGroups.forEach(group => {
      const cat = group.dataset.category;
      const matches = activeWorkFilter === 'all' || cat === activeWorkFilter;
      group.style.display = matches ? 'flex' : 'none';
    });
  }

  // Filter Projects by Category Group
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      activeWorkFilter = btn.dataset.filter || 'all';
      applyWorkVisibility();
    });
  });

  applyWorkVisibility();

  const DEFAULT_PAGE_TITLE = document.title;

  let activeProjectId = null;
  let modelViewerLoaded = false;

  function ensureModelViewerLoaded() {
    if (modelViewerLoaded || customElements.get('model-viewer')) {
      modelViewerLoaded = true;
      return;
    }
    modelViewerLoaded = true;
    const s = document.createElement('script');
    s.type = 'module';
    s.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
    document.head.appendChild(s);
  }

  function openProjectCaseStudy(projId, updateHash = true) {
    const data = projectsData[projId];
    if (!data || !projectDialog || !dialogBody) return;
    activeProjectId = projId;

    if (data.model3d) {
      ensureModelViewerLoaded();
    }

    const model3dHtml = data.model3d ? `
      <div class="model-viewer-card">
        <model-viewer
          id="caseStudyModelViewer"
          class="model-viewer-canvas"
          src="${data.model3d.src}"
          poster="${data.model3d.poster}"
          alt="${data.model3d.alt}"
          ${data.model3d.cameraOrbit ? `camera-orbit="${data.model3d.cameraOrbit}"` : ''}
          ${data.model3d.fieldOfView ? `field-of-view="${data.model3d.fieldOfView}"` : ''}
          camera-controls
          auto-rotate
          auto-rotate-delay="1200"
          rotation-per-second="18deg"
          interaction-prompt="none"
          touch-action="pan-y"
          shadow-intensity="0.7"
          exposure="1.05"
          environment-image="neutral"
        ></model-viewer>
        <div class="model-viewer-toolbar">
          <span class="model-viewer-hint">Interactive 3D &middot; Drag to orbit &middot; Scroll to zoom</span>
          <div class="model-viewer-controls">
            <button type="button" class="model-ctrl-btn is-active" id="modelAutoRotateBtn" aria-pressed="true">Auto-rotate</button>
            <button type="button" class="model-ctrl-btn" id="modelResetViewBtn">Reset view</button>
          </div>
        </div>
      </div>
    ` : '';

    const galleryHtml = (data.gallery || []).map(item => `
      <figure style="margin: 20px 0;">
        <img src="${item.src}" alt="${item.alt}" style="width: 100%; border: 1px solid var(--border-color); border-radius: 4px;" loading="lazy" decoding="async">
        <figcaption style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted); margin-top: 6px;">${item.alt}</figcaption>
      </figure>
    `).join('');

    const is3dShowcase = Boolean(data.overview);
    const labels = data.sectionLabels || {};

    const bodySectionsHtml = is3dShowcase
      ? `
          <h3>${labels.overview || 'Product Overview'}</h3>
          <p>${data.overview}</p>

          <h3>Problem Statement</h3>
          <p>${data.problem}</p>

          <h3>Design Approach</h3>
          <p>${data.designApproach}</p>

          <h3>3D Modeling Process</h3>
          <p>${data.modelingProcess}</p>

          <h3>${labels.features || 'Product Features'}</h3>
          <p>${data.productFeatures}</p>

          ${model3dHtml ? `<h3>Interactive 3D Exploration</h3>${model3dHtml}` : ''}

          ${galleryHtml ? `<h3>${labels.gallery || 'Product Visualization Gallery'}</h3>${galleryHtml}` : ''}

          <h3>My Contribution</h3>
          <p>${data.contribution}</p>

          <h3>Tools &amp; Technologies</h3>
          <div class="project-tech-stack" style="margin-top: 12px;">
            ${data.stack.map(s => `<span class="tech-tag">${s}</span>`).join('')}
          </div>
      `
      : `
          ${model3dHtml}

          <h3>Problem Statement</h3>
          <p>${data.problem}</p>

          <h3>Core Contribution</h3>
          <p>${data.contribution}</p>

          ${data.engineering ? `
            <h3>Engineering Architecture</h3>
            <p>${data.engineering}</p>
          ` : ''}

          ${data.design ? `
            <h3>Design & User Experience</h3>
            <p>${data.design}</p>
          ` : ''}

          <h3>Key Challenges & Breakthroughs</h3>
          <p>${data.challenge}</p>

          <h3>Outcome & Results</h3>
          <p>${data.result}</p>

          ${galleryHtml ? `<h3>Visual Artifacts</h3>${galleryHtml}` : ''}

          <h3>Technology Stack</h3>
          <div class="project-tech-stack" style="margin-top: 12px;">
            ${data.stack.map(s => `<span class="tech-tag">${s}</span>`).join('')}
          </div>
      `;

    dialogBody.innerHTML = `
      <article class="article-reader-container">
        <div class="project-meta-eyebrow" style="margin-bottom: 8px;">
          <span class="discipline-tag">${(data.categoryLabel || data.discipline).toUpperCase()}</span>
          <span>·</span>
          <span>${data.status}</span>
        </div>
        <h2 class="article-headline" id="projectDialogTitle">${data.title}</h2>
        <div class="article-metadata-strip">
          <span><strong>Role:</strong> ${data.role}</span>
        </div>

        <div class="article-content">
          ${bodySectionsHtml}

          ${data.github ? `
            <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid var(--border-color);">
              <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn-editorial-primary">
                View Repository on GitHub ↗
              </a>
            </div>
          ` : ''}
        </div>
      </article>
    `;

    if (data.model3d) {
      const mv = document.getElementById('caseStudyModelViewer');
      const rotateBtn = document.getElementById('modelAutoRotateBtn');
      const resetBtn = document.getElementById('modelResetViewBtn');
      if (mv && rotateBtn) {
        rotateBtn.addEventListener('click', () => {
          const active = mv.hasAttribute('auto-rotate');
          if (active) {
            mv.removeAttribute('auto-rotate');
          } else {
            mv.setAttribute('auto-rotate', '');
          }
          rotateBtn.classList.toggle('is-active', !active);
          rotateBtn.setAttribute('aria-pressed', String(!active));
        });
      }
      if (mv && resetBtn) {
        resetBtn.addEventListener('click', () => {
          mv.cameraOrbit = data.model3d.cameraOrbit || 'auto auto auto';
          mv.fieldOfView = data.model3d.fieldOfView || 'auto';
          if (typeof mv.jumpCameraToGoal === 'function') mv.jumpCameraToGoal();
        });
      }
    }

    dialogBody.scrollTop = 0;
    projectDialog.scrollTop = 0;
    document.title = `${data.title} | Abhipraya`;
    if (updateHash && window.location.hash !== `#project=${projId}`) {
      history.replaceState(null, '', `#project=${projId}`);
    }
    if (!projectDialog.open) projectDialog.showModal();
  }

  window.openProjectCaseStudy = openProjectCaseStudy;

  // Open Case Study Modal
  document.querySelectorAll('.btn-case-study').forEach(btn => {
    btn.addEventListener('click', () => {
      openProjectCaseStudy(btn.dataset.project, true);
    });
  });

  const projectShare = document.getElementById('projectDialogShare');
  if (projectShare) {
    projectShare.addEventListener('click', () => {
      if (!activeProjectId) return;
      const url = `${window.location.origin}${window.location.pathname}#project=${activeProjectId}`;
      copyShareLink(url, projectShare);
    });
  }

  if (dialogClose && projectDialog) {
    dialogClose.addEventListener('click', () => projectDialog.close());
    projectDialog.addEventListener('close', () => {
      activeProjectId = null;
      document.title = DEFAULT_PAGE_TITLE;
      if (window.location.hash.startsWith('#project=')) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });
    projectDialog.addEventListener('click', (e) => {
      const rect = projectDialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
        projectDialog.close();
      }
    });
  }
}

// =============================================================================
// 4. SHELVES: A REAL DIGITAL GARDEN (Tania Rascia Categorized Library)
// =============================================================================

function renderShelvesCatalog(searchQuery = '') {
  const container = document.getElementById('shelvesCatalog');
  if (!container) return;

  const query = searchQuery.toLowerCase().trim();

  // Filter notes
  const filteredNotes = shelvesData.filter(note => {
    if (!query) return true;
    const matchTitle = note.title.toLowerCase().includes(query);
    const matchTags = note.tags.some(t => t.toLowerCase().includes(query));
    const matchSummary = note.summary.toLowerCase().includes(query);
    const matchCategory = note.shelf.toLowerCase().includes(query);
    return matchTitle || matchTags || matchSummary || matchCategory;
  });

  let html = '';

  shelfCategories.forEach(cat => {
    const notesInShelf = filteredNotes.filter(n => n.shelfKey === cat.key);
    
    // Per instructions: Empty categories are hidden until real content is available
    if (notesInShelf.length === 0) return;

    html += `
      <section class="shelf-category-block" id="shelf-${cat.key}">
        <div class="shelf-category-header">
          <div class="shelf-category-title-group">
            <span class="shelf-num">${cat.number}</span>
            <h3 class="shelf-category-name">${cat.name}</h3>
          </div>
          <span class="shelf-count-badge">${notesInShelf.length} ${notesInShelf.length === 1 ? 'entry' : 'entries'}</span>
        </div>
        <p class="shelf-category-desc">${cat.description}</p>
        
        <ul class="shelf-entries-list">
          ${notesInShelf.map(note => `
            <li class="shelf-entry-item">
              <button class="shelf-entry-link" data-id="${note.id}" type="button">
                <span class="shelf-entry-title">${note.title}</span>
                <span class="shelf-entry-date">${note.date}</span>
                <span class="shelf-entry-tags">
                  ${note.tags.slice(0, 2).map(t => `<span class="shelf-tag">${t}</span>`).join('')}
                </span>
              </button>
            </li>
          `).join('')}
        </ul>
      </section>
    `;
  });

  if (!html) {
    html = `
      <div style="padding: 48px 0; text-align: center; color: var(--text-muted); font-family: var(--font-mono); font-size: 0.875rem;">
        No shelf notes found matching "${searchQuery}".
      </div>
    `;
  }

  container.innerHTML = html;

  // Re-bind article clicks
  container.querySelectorAll('.shelf-entry-link').forEach(btn => {
    btn.addEventListener('click', () => {
      openArticleReader(btn.dataset.id);
    });
  });
}

let activeArticleId = null;

function openArticleReader(noteId, updateHash = true) {
  const note = shelvesData.find(n => n.id === noteId);
  const dialog = document.getElementById('shelfDialog');
  const body = document.getElementById('shelfDialogBody');
  const breadcrumb = document.getElementById('shelfDialogBreadcrumb');

  if (!note || !dialog || !body) return;
  activeArticleId = noteId;

  if (breadcrumb) {
    breadcrumb.innerHTML = `<span>Shelves</span> <span>/</span> <span>${note.shelf}</span>`;
  }

  // Simple Markdown to HTML parser
  function parseMarkdown(md) {
    let out = md
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/^\s*-\s+(.*$)/gim, '<li>$1</li>');
    
    // Wrap consecutive lis in ul
    out = out.replace(/(<li>[\s\S]*?<\/li>)/gm, '<ul>$1</ul>');
    // Fix nested double uls
    out = out.replace(/<\/ul>\s*<ul>/g, '');
    
    // Wrap paragraphs
    const blocks = out.split(/\n\n+/);
    return blocks.map(b => {
      b = b.trim();
      if (!b) return '';
      if (b.startsWith('<h') || b.startsWith('<ul') || b.startsWith('<pre')) return b;
      return `<p>${b}</p>`;
    }).join('\n');
  }

  // Find previous and next articles in the same shelf
  const shelfNotes = shelvesData.filter(n => n.shelfKey === note.shelfKey);
  const currentIndex = shelfNotes.findIndex(n => n.id === noteId);
  const prevNote = currentIndex > 0 ? shelfNotes[currentIndex - 1] : null;
  const nextNote = currentIndex < shelfNotes.length - 1 ? shelfNotes[currentIndex + 1] : null;

  body.innerHTML = `
    <article class="article-reader-container">
      <h1 class="article-headline" id="shelfDialogTitle">${note.title}</h1>
      <div class="article-metadata-strip">
        <span>Published ${note.date}</span>
        <span>·</span>
        <span>${note.shelf}</span>
        <span>·</span>
        <span>Tags: ${note.tags.join(', ')}</span>
      </div>

      <div class="article-content">
        ${parseMarkdown(note.content)}
      </div>

      <div class="article-footer-nav">
        <div>
          ${prevNote ? `
            <button type="button" class="article-nav-btn" data-article-id="${prevNote.id}">
              ← Previous: ${prevNote.title.slice(0, 32)}...
            </button>
          ` : ''}
        </div>
        <div>
          ${nextNote ? `
            <button type="button" class="article-nav-btn" data-article-id="${nextNote.id}">
              Next: ${nextNote.title.slice(0, 32)}... →
            </button>
          ` : ''}
        </div>
      </div>
    </article>
  `;

  body.scrollTop = 0;
  dialog.scrollTop = 0;
  if (updateHash && window.location.hash !== `#article=${noteId}`) {
    history.replaceState(null, '', `#article=${noteId}`);
  }
  if (!dialog.open) dialog.showModal();
}

// Make openArticleReader available globally
window.openArticleReader = openArticleReader;

function initShelves() {
  renderShelvesCatalog('');

  const searchInput = document.getElementById('shelvesSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderShelvesCatalog(e.target.value);
    });
  }

  const shelfDialog = document.getElementById('shelfDialog');
  const shelfBody = document.getElementById('shelfDialogBody');
  const shelfClose = document.getElementById('shelfDialogClose');
  const shelfShare = document.getElementById('shelfDialogShare');

  if (shelfBody) {
    shelfBody.addEventListener('click', (e) => {
      const navBtn = e.target.closest('button[data-article-id]');
      if (navBtn) openArticleReader(navBtn.dataset.articleId, true);
    });
  }

  document.querySelectorAll('.note-link-action[data-article-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openArticleReader(btn.dataset.articleId, true);
    });
  });

  if (shelfShare) {
    shelfShare.addEventListener('click', () => {
      if (!activeArticleId) return;
      const url = `${window.location.origin}${window.location.pathname}#article=${activeArticleId}`;
      copyShareLink(url, shelfShare);
    });
  }

  if (shelfClose && shelfDialog) {
    shelfClose.addEventListener('click', () => shelfDialog.close());
    shelfDialog.addEventListener('close', () => {
      activeArticleId = null;
      if (window.location.hash.startsWith('#article=')) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });
    shelfDialog.addEventListener('click', (e) => {
      const rect = shelfDialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
        shelfDialog.close();
      }
    });
  }
}

// =============================================================================
// 5. THEME TOGGLE (LIGHT PRIMARY / DARK SECONDARY)
// =============================================================================

function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  const root = document.documentElement;

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('abhipraya_theme');
  } catch (_) {}

  const initialTheme =
    savedTheme === 'dark' || savedTheme === 'light'
      ? savedTheme
      : root.getAttribute('data-theme') ||
        (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  root.setAttribute('data-theme', initialTheme);
  updateThemeIcon(initialTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('abhipraya_theme', next);
      } catch (_) {}
      updateThemeIcon(next);
    });
  }

  function updateThemeIcon(theme) {
    if (!toggleBtn) return;
    if (theme === 'dark') {
      toggleBtn.innerHTML = `
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
      toggleBtn.setAttribute('aria-label', 'Switch to light mode');
    } else {
      toggleBtn.innerHTML = `
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
      toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
    }
  }
}

function initMobileNavigation() {
  const toggle = document.getElementById('mobileMenuToggle');
  const nav = document.getElementById('primaryNav');
  if (!toggle || !nav) return;

  const setOpen = (open, restoreFocus = false) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a[href^="#"]')) setOpen(false, true);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false, true);
    }
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 640) setOpen(false);
  });
}

// =============================================================================
// 6. CONTACT COPY & VISITOR ANALYTICS
// =============================================================================

function copyShareLink(url, buttonEl) {
  const originalLabel = buttonEl.textContent;
  const finish = (label) => {
    buttonEl.textContent = label;
    buttonEl.classList.add('is-copied');
    setTimeout(() => {
      buttonEl.textContent = originalLabel;
      buttonEl.classList.remove('is-copied');
    }, 1800);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(url)
      .then(() => finish('Copied!'))
      .catch(() => finish('Copy failed'));
  } else {
    finish('Unavailable');
  }
}

function getOrCreateVisitorId() {
  const KEY = 'abhi_vid';
  const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  let id = '';
  try {
    id = localStorage.getItem(KEY) || '';
  } catch (_) {}

  if (!UUID_RE.test(id)) {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      id = window.crypto.randomUUID();
    } else {
      id = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    }
    try {
      localStorage.setItem(KEY, id);
    } catch (_) {}
  }
  return id;
}

function renderVisitorStats(data) {
  const statsEl = document.getElementById('visitorStats');
  if (!statsEl || !data || data.ok !== true || typeof data.totalVisits !== 'number') return;
  const visits = data.totalVisits.toLocaleString();
  const unique = typeof data.uniqueVisitors === 'number' ? data.uniqueVisitors.toLocaleString() : null;
  statsEl.textContent = unique ? `${visits} visits · ${unique} unique` : `${visits} visits`;
  if (unique) {
    statsEl.title = `${visits} total visits from ${unique} unique visitors`;
  }
}

function initContactAndAnalytics() {
  // Copy Email Button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'abdillahabhi12@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = `
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Email Copied!</span>
        `;
        copyBtn.style.borderColor = 'var(--accent-primary)';
        setTimeout(() => {
          copyBtn.innerHTML = originalText;
          copyBtn.style.borderColor = '';
        }, 2200);
      } catch (err) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // First-party anonymous visitor count (matches functions/api/visit.js)
  try {
    const visitorId = getOrCreateVisitorId();
    fetch('/api/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitorId }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.ok === true) {
          renderVisitorStats(data);
        } else {
          return fetch('/api/stats')
            .then((res) => (res.ok ? res.json() : null))
            .then((stats) => renderVisitorStats(stats));
        }
      })
      .catch(() => {});
  } catch (_) {}
}

// =============================================================================
// 7. VIDEO GALLERY, SCROLL-SPY, BACK-TO-TOP & DEEP LINKS
// =============================================================================

function initVideoGallery() {
  const videos = Array.from(document.querySelectorAll('.gallery-video'));
  if (videos.length < 2) return;
  videos.forEach((video) => {
    video.addEventListener('play', () => {
      videos.forEach((other) => {
        if (other !== video && !other.paused) other.pause();
      });
    });
  });
}

function initScrollSpyAndBackToTop() {
  const navLinks = Array.from(document.querySelectorAll('#primaryNav .nav-link[href^="#"]'));
  const sectionMap = navLinks
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      const section = document.getElementById(id);
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  if (sectionMap.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          sectionMap.forEach(({ link, section }) => {
            const isActive = section === entry.target;
            link.classList.toggle('active', isActive);
            if (isActive) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: 0 }
    );
    sectionMap.forEach(({ section }) => observer.observe(section));
  }

  const backToTopBtn = document.getElementById('backToTopBtn');
  const progressBar = document.getElementById('readingProgress');

  const onScrollUpdate = () => {
    if (backToTopBtn) {
      const visible = window.scrollY > 520;
      backToTopBtn.hidden = !visible;
      backToTopBtn.classList.toggle('is-visible', visible);
    }
    if (progressBar) {
      const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollMax > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollMax) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }
  };

  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  window.addEventListener('resize', onScrollUpdate, { passive: true });
  onScrollUpdate();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }
}

function initCertificatesSection() {
  const filterBtns = document.querySelectorAll('.cert-filter-bar .filter-btn');
  const cards = document.querySelectorAll('#certificateGrid .certificate-card');
  const toggleBtn = document.getElementById('toggleMoreCerts');
  const toggleRow = toggleBtn ? toggleBtn.closest('.section-expand-row') : null;
  if (!cards.length) return;

  const INITIAL_CERTS_VISIBLE = 6;
  let activeCat = 'all';
  let expanded = false;

  function applyCertVisibility() {
    let shown = 0;
    let totalMatching = 0;
    cards.forEach((card) => {
      const matches = activeCat === 'all' || card.dataset.certCat === activeCat;
      if (!matches) {
        card.style.display = 'none';
        return;
      }
      totalMatching += 1;
      const shouldShow = activeCat !== 'all' || expanded || shown < INITIAL_CERTS_VISIBLE;
      if (shouldShow) {
        card.style.display = '';
        shown += 1;
      } else {
        card.style.display = 'none';
      }
    });

    if (toggleBtn && toggleRow) {
      const needsToggle = activeCat === 'all' && totalMatching > INITIAL_CERTS_VISIBLE;
      toggleRow.hidden = !needsToggle;
      toggleBtn.setAttribute('aria-expanded', String(expanded));
      toggleBtn.textContent = expanded
        ? 'Show fewer certificates'
        : `Show all ${totalMatching} certificates`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      activeCat = btn.dataset.certFilter || 'all';
      applyCertVisibility();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      expanded = !expanded;
      applyCertVisibility();
    });
  }

  applyCertVisibility();
}

function initImageLightbox() {
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  if (!lightbox || !lightboxImg) return;

  const openLightbox = (img) => {
    const src = img.currentSrc || img.src;
    if (!src) return;
    lightboxImg.src = src;
    lightboxImg.alt = img.alt || '';
    if (lightboxCaption) lightboxCaption.textContent = img.alt || '';
    if (!lightbox.open) lightbox.showModal();
  };

  document.addEventListener('click', (e) => {
    const img = e.target.closest('.project-img, #projectDialogBody figure img');
    if (img) openLightbox(img);
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => lightbox.close());
  }

  lightbox.addEventListener('click', (e) => {
    const rect = lightbox.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
      lightbox.close();
    }
  });
}

function initScrollReveal() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  const sections = document.querySelectorAll('main > section:not(#top)');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -32px 0px' }
  );

  sections.forEach((section) => {
    section.classList.add('reveal-ready');
    observer.observe(section);
  });
}

function initDeepLinks() {
  const openFromHash = () => {
    const hash = window.location.hash || '';
    if (hash.startsWith('#project=')) {
      const projId = decodeURIComponent(hash.slice('#project='.length));
      if (projectsData[projId] && typeof window.openProjectCaseStudy === 'function') {
        window.openProjectCaseStudy(projId, false);
      }
    } else if (hash.startsWith('#article=')) {
      const noteId = decodeURIComponent(hash.slice('#article='.length));
      if (shelvesData.some((n) => n.id === noteId)) {
        openArticleReader(noteId, false);
      }
    }
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
}

// =============================================================================
// DOM INITIALIZATION
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNavigation();
  initInteractiveSplitHero();
  initWorkSection();
  initCertificatesSection();
  initShelves();
  initVideoGallery();
  initImageLightbox();
  initScrollSpyAndBackToTop();
  initScrollReveal();
  initContactAndAnalytics();
  initDeepLinks();
});
