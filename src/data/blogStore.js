// Blog data client backed by Express + MySQL API (/api/*).
// Falls back to read-only starter posts if the MySQL API server is offline.

export const BLOG_CATEGORIES = [
  'Bottle Un-Scramblers',
  'Secondary Packaging',
  'Soap Billeting',
  'Vision & Conveyors',
  'Turnkey Lines',
  'Company News'
];

export const IMAGE_PRESETS = [
  { label: 'Golden Bottles Feed', src: '/assets/factory/golden-bottles-feed.jpg' },
  { label: 'Sachet Folding', src: '/assets/factory/fz-330-live.png' },
  { label: 'Soap Multi-Lane', src: '/assets/factory/sbm-real-lanes.png' },
  { label: 'Vision SOR-1', src: '/assets/factory/sor-1-live.png' },
  { label: 'Rotary Sorter', src: '/assets/factory/rotary-bottles-real.jpg' },
  { label: 'Bottles Conveyor', src: '/assets/factory/bottles-conveyor.jpg' },
  { label: 'Turnkey Line', src: '/assets/factory/turnkey-line.jpg' },
  { label: 'Jar Unscrambler', src: '/assets/factory/unj-300-real.jpg' }
];

export const VIDEO_PRESETS = [
  { label: 'None (Use Image / YouTube)', value: '' },
  { label: 'UNS-750 Compact Demo (Local MP4)', value: '/assets/video/uns-750-demo.mp4' },
  { label: 'UNS-1500 Heavy-Duty Demo (Local MP4)', value: '/assets/video/uns-1500-demo.mp4' },
  { label: 'FZ-240-1 String Folding (Local MP4)', value: '/assets/video/fz-240-demo.mp4' },
  { label: 'FZ-330-1 String Folding (Local MP4)', value: '/assets/video/fz-330-demo.mp4' },
  { label: 'FAGU Turnkey Showcase (Local MP4)', value: '/assets/video/fagu-showcase.mp4' }
];

export const MACHINE_REF_PRESETS = [
  { label: 'None', to: '' },
  { label: 'UNS-750 Specifications', to: '/machine/uns-750' },
  { label: 'UNS-1200 Specifications', to: '/machine/uns-1200' },
  { label: 'UNS-1500 Specifications', to: '/machine/uns-1500' },
  { label: 'UNJ-300 Specifications', to: '/machine/unj-300' },
  { label: 'FZ-240-1 Specifications', to: '/machine/fz-240-1' },
  { label: 'FZ-330-1 Specifications', to: '/machine/fz-330-1' },
  { label: 'SBM-4 Specifications', to: '/machine/sbm-4' },
  { label: 'SBM-6 Specifications', to: '/machine/sbm-6' },
  { label: 'SOR-1 Specifications', to: '/machine/sor-1' },
  { label: 'SOR-2 Specifications', to: '/machine/sor-2' },
  { label: 'Turnkey Line Overview', to: '/solutions/turnkey-solution' }
];

// Verified UMT videos mapped 1-to-1 with each machine guide (read-only fallback)
export const DEFAULT_POSTS = [
  {
    id: 'linear-bottle-unscrambler-efficiency-guide',
    title: 'Linear Bottle Un-Scrambler Guide',
    category: 'Bottle Un-Scramblers',
    author: 'UMT Engineering Team',
    date: '2026-12-22',
    readTime: '3 min read',
    status: 'published',
    coverImage: '/assets/factory/golden-bottles-feed.jpg',
    videoSrc: null,
    youtubeId: 'QBIxYt_8vhE', // Verified: UNS-1200 | BOTTLE UN-SCRAMBLER MACHINE | HIGH SPEED | FACTORY VIDEO
    relatedMachine: { label: 'UNS-1200 Specifications', to: '/machine/uns-1200' },
    excerpt:
      'How linear unscramblers orient bottles up to 350 BPM and how to pick the right model.',
    content: `## Why Automate Bottle Feeding?
Manual feeding slows fillers, scuffs glossy bottles, and increases shift labour. A linear unscrambler delivers upright bottles in one steady stream directly to your filling line.

## How It Works
Bulk bottles enter the storage hopper and move along speed-controlled conveyors. Pneumatic and mechanical guides orient each container upright with minimal contact.

## Key Benefits
- Higher speed: Up to 350 BPM continuous feeding.
- Lower labour: Operators only refill the bulk hopper.
- Scratch-free handling: Protects glossy and embossed containers.
- Steady flow: Reduces downstream micro-stops and jams.

## Model Selection Guide
| Requirement | Suitable Option |
| Low volume, compact footprint | UNS-750 |
| Low–medium volume, high speed | UNS-1200 |
| Medium–high volume (up to 5L) | UNS-1500 |
| Wide-mouth jars (dia > height) | UNJ-300 |

### Quick Checks Before Ordering
- Share bottle dimensions and sample photos for trial verification.
- Confirm target output (BPM) and downstream conveyor height.
- Check if dry ionized airjet cleaning is needed before filling.`
  },
  {
    id: 'sachet-string-folding-machines-pouch-packaging',
    title: 'Sachet String Folding',
    category: 'Secondary Packaging',
    author: 'FAGU Automation Team',
    date: '2026-12-18',
    readTime: '3 min read',
    status: 'published',
    coverImage: '/assets/factory/fz-330-live.png',
    videoSrc: '/assets/video/fz-330-demo.mp4', // Verified: UMT Z-Fold + Collation 330 PPM
    youtubeId: null,
    relatedMachine: { label: 'FZ-330-1 Specifications', to: '/machine/fz-330-1' },
    excerpt:
      'Automated Z-folding and collation behind high-speed VFFS lines up to 330 PPM.',
    content: `## Why Automate Sachet Folding?
Multi-lane VFFS lines produce perforated sachet strips faster than manual teams can count and fold. Automated Z-folding removes that bottleneck immediately after sealing.

## How the FZ Series Works
Tension-controlled rollers guide continuous strips into servo-driven folding arms, stacking neat bundles ready for carton packing.

## Key Advantages
- High output: Steady folding up to 330 PPM.
- Uniform stacks: Accurate count for easier cartoning.
- Recipe control: Fast HMI switching between strip lengths.
- Minimal handling: Cleaner, audit-ready secondary packing.

## Choosing Your Model
| Line Speed Requirement | Recommended Setup |
| Mid-speed lines (up to 240 PPM) | FZ-240-1 |
| High-speed lines (up to 330 PPM) | FZ-330-1 |

### Quick Checks Before Ordering
- Confirm sachet width, strip count per fold, and sealing pitch.
- Verify discharge height matching your carton table or flow wrapper.`
  },
  {
    id: 'soap-billeting-machines-2-3-4-6-lane-options',
    title: 'Soap Billeting: 2–6 Lanes',
    category: 'Soap Billeting',
    author: 'UMT Process Desk',
    date: '2026-12-14',
    readTime: '3 min read',
    status: 'published',
    coverImage: '/assets/factory/sbm-real-lanes.png',
    videoSrc: null,
    youtubeId: '42oIoBKFWQ8', // Verified: SBM-4 | TRANSPARENT SOAP BILLETING MACHINE | 350 TPM | FAGU
    relatedMachine: { label: 'SBM-4 Specifications', to: '/machine/sbm-4' },
    excerpt:
      'Servo flying shear cutting for glycerine soaps from 170 to 510 TPM.',
    content: `## Why Precision Billeting Matters
Transparent and glycerine soap bars chip or smear easily under uneven pressure. Servo flying shear cutting delivers crisp 90° edges with uniform tablet thickness.

## How the SBM Series Works
Extruded soap bars travel on parallel timing belts where a synchronized servo shear cuts exact billets while interlocked with the inline stamping machine.

## Key Advantages
- Tight tolerance: ±0.3 mm thickness accuracy across lanes.
- Zero air cost: No compressed air required for cutting.
- Smart protection: No-soap, no-cut sensor logic avoids waste.
- Hygienic build: Compact S.S. 304 frame construction.

## Lane Options at a Glance
| Parallel Lanes | Recommended Model |
| 2 Lanes | SBM-2 |
| 3 Lanes | SBM-3 |
| 4 Lanes | SBM-4 |
| 6 Lanes | SBM-6 |

### Quick Checks Before Ordering
- Confirm soap shape (round, oval, rectangular) and bar dimensions.
- Share required TPM target and downstream stamper speed.`
  },
  {
    id: 'vision-based-orientation-systems-when-needed',
    title: 'Vision Orientation Systems',
    category: 'Vision & Conveyors',
    author: 'UMT Vision Team',
    date: '2026-12-10',
    readTime: '3 min read',
    status: 'published',
    coverImage: '/assets/factory/sor-1-live.png',
    videoSrc: null,
    youtubeId: 'oKRBLTARVGI', // Verified: VISION BASED BOTTLE ORIENTATION || SOR-1 || 250BPM
    relatedMachine: { label: 'SOR-1 Specifications', to: '/machine/sor-1' },
    excerpt:
      'Camera-guided 180° alignment for off-centre neck bottles up to 250 BPM.',
    content: `## Why Upright Isn’t Always Oriented
Bottle unscramblers stand bottles upright, but asymmetrical packs — angled-neck cleaners, trigger sprays, or handled oil jugs — still arrive facing randomly forward or backward.

## How FAGU SOR Works
Installed right after the unscrambler, the camera inspects each passing bottle silhouette. Correctly facing bottles pass straight through; inverted ones rotate 180° mid-flow via servo drive.

## Key Advantages
- High speed: Up to 250+ BPM inspection and rotation.
- Zero scuffing: Optical checks preserve glossy finishes and labels.
- Wide container range: Handles compact packs up to 5L jugs.
- Auto-rejection: Removes fallen or misoriented units automatically.

## When Your Line Needs SOR
| Container Scenario | Recommended Setup |
| Angled-neck surface cleaners | UNS-1200 + SOR-1 |
| Handled 500 ml–5 L oil cans | UNS-1500 + SOR-2 |
| Standard round bottles | Unscrambler only (no SOR) |

### Quick Checks Before Ordering
- Does your bottle neck or handle sit off-centre?
- Do downstream fillers, cappers, or labellers need fixed facing?`
  },
  {
    id: '5-signs-time-to-automate-bottle-feeding',
    title: '5 Signs to Automate Feeding',
    category: 'Bottle Un-Scramblers',
    author: 'UMT Engineering Team',
    date: '2026-12-06',
    readTime: '3 min read',
    status: 'published',
    coverImage: '/assets/factory/rotary-bottles-real.jpg',
    videoSrc: '/assets/video/uns-750-demo.mp4', // Verified: UNS-750 compact bottle unscrambler demo
    youtubeId: null,
    relatedMachine: { label: 'UNS-750 Specifications', to: '/machine/uns-750' },
    excerpt:
      'Key bottlenecks — from starved fillers to scuffs — signaling automation.',
    content: `## When Manual Feeding Holds You Back
Hand-feeding bottles works at launch volumes, but hidden losses pile up fast as shifts, SKUs, and filler speeds increase.

## 5 Clear Signs to Automate
- Starved fillers: Machines pause waiting for operators to keep pace.
- Surface scuffs: Scratches or dust affect glossy personal care packs.
- Shift fatigue: Output dips across long shifts and handoffs.
- Slow changeovers: Switching bottle sizes takes too much setup time.
- Hygiene gaps: Higher touchpoints increase audit friction.

## Quick Upgrade Path
| Current Plant Pain | Best Starting Machine |
| Compact line, low volume | UNS-750 |
| High-speed 15ml–1L bottles | UNS-1200 |
| Squat cosmetic jars & cups | UNJ-300 |

### Quick Checks Before Upgrading
- Record actual filler utilization vs. rated BPM for one week.
- Count scrap or scuffed bottles per shift caused by manual handling.`
  },
  {
    id: 'bottle-unscrambler-vs-manual-feeding-cost-comparison',
    title: 'Un-Scrambler vs. Manual Cost',
    category: 'Bottle Un-Scramblers',
    author: 'FAGU Projects Desk',
    date: '2026-12-02',
    readTime: '3 min read',
    status: 'published',
    coverImage: '/assets/factory/bottles-conveyor.jpg',
    videoSrc: '/assets/video/uns-1500-demo.mp4', // Verified: UNS-1500 heavy-duty unscrambler demo
    youtubeId: null,
    relatedMachine: { label: 'UNS-1500 Specifications', to: '/machine/uns-1500' },
    excerpt:
      'Compare staffing, uptime, scrap, and payback against hand-fed lines.',
    content: `## Looking Beyond Upfront Price
Comparing a machine purely on capital cost misses the daily operating expenses of manual feeding across multi-shift production.

## Where Automation Saves Every Shift
- Labour focus: Reassign manual loaders to higher-value checks.
- Higher utilization: Fillers run steadily closer to rated speed.
- Lower scrap: Fewer dropped, dented, or scratched containers.
- Predictable output: Consistent shift pacing during peak demand.

## Simple Comparison
| Cost Factor | Automated Line |
| Shift staffing | Hopper refill only |
| Feed consistency | Continuous, PLC-controlled |
| Surface quality | Scratch-free guided transfer |

### Quick Checks for Payback Planning
- Share shift count, bottle range, and target BPM with our desk.
- Request layout options sized for your existing floor space.`
  },
  {
    id: 'turnkey-bottling-lines-and-conveyor-sync',
    title: 'Turnkey Bottling & Conveyors',
    category: 'Turnkey Lines',
    author: 'FAGU Projects Desk',
    date: '2026-11-24',
    readTime: '3 min read',
    status: 'published',
    coverImage: '/assets/factory/turnkey-line.jpg',
    videoSrc: '/assets/video/fagu-showcase.mp4', // Verified: FAGU Packaging full-line showcase
    youtubeId: null,
    relatedMachine: { label: 'Turnkey Line Overview', to: '/solutions/turnkey-solution' },
    excerpt:
      'Synchronize unscramblers, filling, capping, and conveyors cleanly.',
    content: `## Why Line Sync Matters
Even fast individual machines lose output if conveyor transitions cause bottlenecks or micro-stops. Synchronized transfer keeps every zone balanced.

## Conveyor Selection by Zone
- Air Conveyor: Collar-guided transfer for lightweight PET bottles.
- Vacuum Conveyor: Stable grip for thin-wall or unstable containers.
- Slat Conveyor: Rugged inline support through filling and capping.
- Roller & Belt: Smooth carton, crate, and end-of-line flow.

## Recommended Integration
| Line Stage | UMT / FAGU Solution |
| Bottle Feeding | UNS-1200 |
| Secondary Alignment | SOR-1 |
| Heavy Jerry Cans | UNS-1500 |

### Quick Checks Before Planning
- Share room dimensions, product viscosity, and target BPM.
- Align electrical interlocks early for smooth FAT & commissioning.`
  }
];

const API_BASE = '/api';

export const slugify = (text = '') =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80) || `post-${Date.now()}`;

export const estimateReadTime = (content = '') => {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 180));
  return `${mins} min read`;
};

export const formatBlogDate = (iso = '') => {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const formatBlogMonth = (iso = '') => {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
};

const parseJsonSafe = async (res) => {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return { error: text || `HTTP ${res.status}` };
  }
};

// Public API (read-only) with graceful fallback to built-in verified guides
export const fetchPublishedPosts = async () => {
  try {
    const res = await fetch(`${API_BASE}/posts`, {
      credentials: 'include',
      signal: AbortSignal.timeout(12000)
    });
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('Bad response');
    return { posts: data, source: 'mysql' };
  } catch {
    return { posts: DEFAULT_POSTS, source: 'fallback' };
  }
};

export const fetchPostById = async (id) => {
  try {
    const res = await fetch(`${API_BASE}/posts/${encodeURIComponent(id)}`, {
      credentials: 'include',
      signal: AbortSignal.timeout(12000)
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error('API unavailable');
    return await res.json();
  } catch {
    return DEFAULT_POSTS.find((p) => p.id === id) || null;
  }
};

// Owner-only Admin API (MySQL + HttpOnly session cookie)
export const checkApiHealth = async () => {
  try {
    const res = await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(25000) });
    const data = await parseJsonSafe(res);
    return { ok: res.ok && data.ok, database: data.database || 'disconnected', error: data.error };
  } catch {
    return { ok: false, database: 'offline', error: 'Server is waking up. Please retry in a few seconds.' };
  }
};

export const checkOwnerSession = async () => {
  const res = await fetch(`${API_BASE}/auth/me`, { credentials: 'include' });
  if (!res.ok) return null;
  const data = await parseJsonSafe(res);
  return data.authenticated ? data.admin : null;
};

export const loginOwner = async (email, password) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password })
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) throw new Error(data.error || 'Login failed.');
  return data.admin;
};

export const logoutOwner = async () => {
  await fetch(`${API_BASE}/auth/logout`, {
    method: 'POST',
    credentials: 'include'
  });
};

export const fetchAdminPosts = async () => {
  const res = await fetch(`${API_BASE}/posts?includeDrafts=1`, { credentials: 'include' });
  const data = await parseJsonSafe(res);
  if (!res.ok) throw new Error(data.error || 'Failed to load posts.');
  return data;
};

export const apiCreatePost = async (draft) => {
  const res = await fetch(`${API_BASE}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(draft)
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) throw new Error(data.error || 'Failed to create post.');
  return data;
};

export const apiUpdatePost = async (id, draft) => {
  const res = await fetch(`${API_BASE}/posts/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(draft)
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) throw new Error(data.error || 'Failed to update post.');
  return data;
};

export const apiTogglePostStatus = async (id, nextStatus) => {
  const res = await fetch(`${API_BASE}/posts/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ status: nextStatus })
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) throw new Error(data.error || 'Failed to update post status.');
  return data;
};

export const apiDeletePost = async (id) => {
  const res = await fetch(`${API_BASE}/posts/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    credentials: 'include'
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) throw new Error(data.error || 'Failed to delete post.');
  return data;
};
