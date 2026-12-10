/**
 * Gemeinsame Logik für "TK Kategorien":
 *  - eingebautes Line-Icon-Set (Fallback) + Zuordnung Kategorie -> Icon
 *  - Sprite-/Font-Awesome-Icons über Namen (assets/icons/tk-icons.svg)
 *  - Filtern / Sortieren von Kategorienlisten anhand der Einstellungen
 *
 *  WICHTIG: Icons hier sind JS-STRINGS. Eigene / Streamline-SVGs NICHT hier
 *  einfügen, sondern als <symbol> ins Theme-Sprite  assets/icons/tk-icons.svg.
 *
 *  Icon-Auswahl pro Kategorie -> Einstellung  category_icons  (Dropdown).
 */

export const ICONS = {
  server:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><circle cx="7" cy="7.5" r="1"/><circle cx="7" cy="16.5" r="1"/></svg>',
  storage:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
  network:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.4 6.6 16.6M12 7.4l5.4 9.2M7.6 19h8.8"/></svg>',
  edge:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20V9l6 4V9l6 4V6l6 3v11z"/><path d="M3 20h18"/></svg>',
  linux:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/></svg>',
  virt:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 8l9 5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
  automation:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.6L18.5 9.4 13.8 11.2 12 16l-1.8-4.8L5.5 9.4l4.7-1.8z"/><path d="M18 14.5l.9 2.2 2.1.8-2.1.8-.9 2.2-.9-2.2-2.1-.8 2.1-.8z"/></svg>',
  ops:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19a8 8 0 1 1 16 0"/><path d="M12 19l4.5-6.5"/><circle cx="12" cy="19" r="1.2"/></svg>',
  chip:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3"/></svg>',
  shield:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/></svg>',
  cloud:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4 4 0 0 1 0-8 6 6 0 0 1 11.5-2A4.5 4.5 0 0 1 18 18z"/></svg>',
  wrench:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6a4 4 0 0 0-5 5L4 17l3 3 6-6a4 4 0 0 0 5-5l-3 3-3-3z"/></svg>',
  book:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M5 16h13"/></svg>',
  chat:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H8l-4 4z"/></svg>',
  team:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  default:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h6v6H9z"/></svg>',
};

// Heuristik-Fallback: nur Slug + Name (NICHT die Beschreibung -> sonst matcht
// z. B. "Diskussion" auf "disk"). Kurze Tokens mit Wortgrenzen.
const HEURISTIC = [
  [/(server|hardware|\brack\b|blade|dell|hpe|supermicro|lenovo)/, "server"],
  [/(storage|\bsan\b|\bnas\b|zfs|ceph|\braid\b|\bdisks?\b|festplatt)/, "storage"],
  [/(netzwerk|network|\blan\b|vlan|\bwan\b|switch|router|firewall|\bbgp\b|\bdns\b|\bdhcp\b)/, "network"],
  [/(\bedge\b|industrie|industrial|iiot|\biot\b|scada|\bsps\b|\bplc\b)/, "edge"],
  [/(linux|unix|\bbsd\b|debian|ubuntu|rhel|suse|betriebssystem|kernel)/, "linux"],
  [/(virt|container|docker|kubernet|\bk8s\b|proxmox|vmware|hyper-?v|\blxc\b|\bkvm\b)/, "virt"],
  [/(automat|ansible|terraform|\biac\b|puppet|\bsalt\b|pipeline|scripting)/, "automation"],
  [/(betrieb|praxis|trouble|\bops\b|monitoring|incident|debugging|logging|alerting)/, "ops"],
  [/(security|sicherheit|hardening|\bcve\b|pentest|\biam\b)/, "shield"],
  [/(cloud|\baws\b|azure|\bgcp\b|hetzner|openstack)/, "cloud"],
  [/(\bcpu\b|\bgpu\b|\bchip\b|firmware|bios|uefi|nvme)/, "chip"],
  [/(wartung|migration|patching|lifecycle)/, "wrench"],
  [/(\bdoku\b|\bwiki\b|guide|tutorial|howto|handbuch|knowledge)/, "book"],
  [/(\bteam\b|redaktion|mitarbeit|kolleg|\bcrew\b|\bstaff\b|belegschaft|moderation)/, "team"],
  [/(allgemein|general|smalltalk|plauderei|community|willkommen|welcome|ankuend|announce|\bnews\b|aktuelles|\bmeta\b|feedback|offtopic|off-topic|vorstellung|lounge)/, "chat"],
];

const DIACRITICS = /[̀-ͯ]/g;

export function norm(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(DIACRITICS, "");
}

export function splitList(value) {
  const raw = Array.isArray(value) ? value.join("|") : String(value || "");
  return raw
    .split("|")
    .map((row) => row.trim())
    .filter(Boolean);
}

// "slug,Freitext" pro Zeile -> Map(norm(slug) -> Freitext)
export function pairMap(value) {
  const map = new Map();
  splitList(value).forEach((row) => {
    const i = row.indexOf(",");
    if (i !== -1) {
      map.set(norm(row.slice(0, i)), row.slice(i + 1).trim());
    }
  });
  return map;
}

// Einstellung `category_icons` (type: objects) -> Map(categoryId -> iconName)
let _catIconMap;
function catIconMap() {
  if (!_catIconMap) {
    _catIconMap = new Map();
    const rows = Array.isArray(settings.category_icons)
      ? settings.category_icons
      : [];
    rows.forEach((row) => {
      const cat = row && row.category;
      const id = Array.isArray(cat) ? cat[0] : cat;
      const icon = row && row.icon ? String(row.icon).trim() : "";
      if (id != null && icon) {
        _catIconMap.set(Number(id), icon);
      }
    });
  }
  return _catIconMap;
}

// Legacy "slug,icon"
let _iconOverrideMap;
function iconOverrideMap() {
  if (!_iconOverrideMap) {
    _iconOverrideMap = new Map(
      splitList(settings.icon_overrides).map((row) => {
        const [slug, key] = row.split(",").map((p) => p.trim());
        return [norm(slug), key];
      })
    );
  }
  return _iconOverrideMap;
}

// Icon-Name aus dem Discourse-Sprite -> <svg><use href="#name">.
// Muss im Sprite (assets/icons/tk-icons.svg) und/oder in svg_icon_subset stehen.
function spriteIcon(name) {
  const id = String(name).replace(/[^a-z0-9-]/gi, "");
  return `<svg class="fa d-icon d-icon-${id} svg-icon svg-string" aria-hidden="true"><use href="#${id}"></use></svg>`;
}

// Eingebauter Key -> je nach Einstellung Inline-SVG oder Sprite-Symbol tk-<key>.
function builtin(key) {
  if (settings.use_sprite_icons) {
    return spriteIcon(`tk-${key}`);
  }
  return ICONS[key] || ICONS.default;
}

// Beliebiger Name: eingebauter Key -> builtin(); sonst Sprite-/FA-Name.
function resolveIcon(name) {
  return ICONS[name] ? builtin(name) : spriteIcon(name);
}

function fallbackIcon(category) {
  if (settings.icon_fallback === "fixed") {
    return resolveIcon(String(settings.fallback_icon || "tk-default").trim());
  }
  if (category) {
    const haystack = `${norm(category.slug)} ${norm(category.name)}`;
    for (const [pattern, key] of HEURISTIC) {
      if (pattern.test(haystack)) {
        return builtin(key);
      }
    }
  }
  return builtin("default");
}

export function iconFor(category) {
  if (!category) {
    return fallbackIcon(null);
  }

  // 1. explizite Zuordnung (Einstellung category_icons)
  const explicit = catIconMap().get(Number(category.id));
  if (explicit) {
    return resolveIcon(explicit);
  }

  // 2. Legacy icon_overrides (slug,icon)
  const override = iconOverrideMap().get(norm(category.slug));
  if (override) {
    return resolveIcon(override);
  }

  // 3. Natives Discourse-Kategorie-Icon (Kategorie bearbeiten -> Style ->
  // Icon). Wird automatisch übernommen, ohne dass man es hier nochmal
  // pflegen muss - category_icons/icon_overrides bleiben als bewusste
  // Übersteuerung weiterhin möglich (siehe oben).
  if (category.style_type === "icon" && category.icon) {
    return resolveIcon(String(category.icon).trim());
  }

  // 4. Heuristik / fester Fallback
  return fallbackIcon(category);
}

let _excluded;
function excludedSet() {
  if (!_excluded) {
    _excluded = new Set(
      splitList(settings.exclude_categories).map((v) => v.toLowerCase())
    );
  }
  return _excluded;
}

/**
 * @param {Array}  list     Kategorien (site.categories oder @outletArgs.categories)
 * @param {Object} options  { limit?: number }
 */
export function filterCategories(list, { limit } = {}) {
  let result = Array.from(list || []);
  const exclude = excludedSet();

  if (settings.only_top_level) {
    result = result.filter((c) => !c.parent_category_id);
  }

  result = result.filter((c) => {
    if (c.isUncategorizedCategory || norm(c.slug) === "uncategorized") {
      return false;
    }
    if (exclude.has(String(c.id)) || exclude.has(norm(c.slug))) {
      return false;
    }
    if (settings.hide_empty_categories && !(c.topic_count > 0)) {
      return false;
    }
    return true;
  });

  if (settings.order_by === "activity") {
    result.sort(
      (a, b) =>
        (b.latest_post_created_at ? Date.parse(b.latest_post_created_at) : 0) -
        (a.latest_post_created_at ? Date.parse(a.latest_post_created_at) : 0)
    );
  } else {
    result.sort((a, b) => (a.position ?? 999) - (b.position ?? 999));
  }

  if (limit && limit > 0) {
    result = result.slice(0, limit);
  }
  return result;
}
