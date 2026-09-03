import { apiInitializer } from "discourse/lib/api";
import { schedule } from "@ember/runloop";

/**
 * TK Kategorien – füllt den Hero-Slot  data-tk-slot="aside"  des TK Forum
 * Themes mit einer Live-Liste der echten Foren-Kategorien.
 * Ohne das TK Forum Theme existiert der Slot nicht -> die Komponente bleibt
 * wirkungslos (kein Fehler).
 */

const ICONS = {
  server:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><circle cx="7" cy="7.5" r="1"/><circle cx="7" cy="16.5" r="1"/></svg>',
  storage:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
  network:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.4 6.6 16.6M12 7.4l5.4 9.2M7.6 19h8.8"/></svg>',
  edge:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20V9l6 4V9l6 4V6l6 3v11z"/><path d="M3 20h18"/></svg>',
  linux:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/></svg>',
  virt:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 8l9 5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
  automation:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.6L18.5 9.4 13.8 11.2 12 16l-1.8-4.8L5.5 9.4l4.7-1.8z"/><path d="M18 14.5l.9 2.2 2.1.8-2.1.8-.9 2.2-.9-2.2-2.1-.8 2.1-.8z"/></svg>',
  ops:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19a8 8 0 1 1 16 0"/><path d="M12 19l4.5-6.5"/><circle cx="12" cy="19" r="1.2"/></svg>',
  chip:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3"/></svg>',
  shield:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/></svg>',
  cloud:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4 4 0 0 1 0-8 6 6 0 0 1 11.5-2A4.5 4.5 0 0 1 18 18z"/></svg>',
  wrench:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6a4 4 0 0 0-5 5L4 17l3 3 6-6a4 4 0 0 0 5-5l-3 3-3-3z"/></svg>',
  book:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M5 16h13"/></svg>',
  chat:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H8l-4 4z"/></svg>',
  default:
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h6v6H9z"/></svg>',
};

// Keyword -> Icon (erste Übereinstimmung gewinnt)
const HEURISTIC = [
  [/(server|hardware|rack|blade|dell|hpe|supermicro|lenovo)/, "server"],
  [/(storage|san|nas|zfs|ceph|raid|disk|festplatt)/, "storage"],
  [/(netzwerk|network|lan|vlan|wan|switch|router|firewall|bgp|dns|dhcp)/, "network"],
  [/(edge|industrie|industrial|iiot|iot|scada|sps|plc)/, "edge"],
  [/(linux|unix|bsd|debian|ubuntu|rhel|suse|betriebssystem|kernel)/, "linux"],
  [/(virt|container|docker|kubernet|k8s|proxmox|vmware|hyperv|lxc|kvm)/, "virt"],
  [/(automat|ansible|terraform|iac|puppet|salt|pipeline)/, "automation"],
  [/(betrieb|praxis|trouble|ops|monitoring|incident|debug|logging|alerting)/, "ops"],
  [/(security|sicherheit|hardening|cve|pentest|iam)/, "shield"],
  [/(cloud|aws|azure|gcp|hetzner|openstack)/, "cloud"],
  [/(cpu|gpu|chip|firmware|bios|uefi|nvme)/, "chip"],
  [/(wartung|migration|update|patch|lifecycle)/, "wrench"],
  [/(doku|wiki|guide|tutorial|howto|handbuch)/, "book"],
  [/(ankuend|announce|news|aktuelles|meta|feedback|offtopic|vorstellung|lounge)/, "chat"],
];

const DIACRITICS = /[̀-ͯ]/g;

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function norm(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(DIACRITICS, "");
}

function splitList(value) {
  const raw = Array.isArray(value) ? value.join("|") : String(value || "");
  return raw
    .split("|")
    .map((row) => row.trim())
    .filter(Boolean);
}

export default apiInitializer("1.14.0", (api) => {
  const s = settings;
  const site = api.container.lookup("service:site");

  const excluded = new Set(
    splitList(s.exclude_categories).map((v) => v.toLowerCase())
  );

  const overrides = new Map(
    splitList(s.icon_overrides).map((row) => {
      const [slug, icon] = row.split(",").map((p) => p.trim());
      return [norm(slug), icon];
    })
  );

  function iconFor(category) {
    const bySlug = overrides.get(norm(category.slug));
    if (bySlug && ICONS[bySlug]) {
      return ICONS[bySlug];
    }
    const haystack = `${norm(category.slug)} ${norm(category.name)} ${norm(
      category.description_text
    )}`;
    for (const [pattern, key] of HEURISTIC) {
      if (pattern.test(haystack)) {
        return ICONS[key];
      }
    }
    return ICONS.default;
  }

  function pickCategories() {
    let list = (site?.categories || []).slice();

    if (s.only_top_level) {
      list = list.filter((c) => !c.parent_category_id);
    }

    const uncategorizedId = site?.uncategorized_category_id;
    list = list.filter((c) => {
      if (c.id === uncategorizedId || c.isUncategorizedCategory) {
        return false;
      }
      if (excluded.has(String(c.id)) || excluded.has(norm(c.slug))) {
        return false;
      }
      return true;
    });

    if (s.order_by === "activity") {
      list.sort(
        (a, b) =>
          (b.latest_post_created_at ? Date.parse(b.latest_post_created_at) : 0) -
          (a.latest_post_created_at ? Date.parse(a.latest_post_created_at) : 0)
      );
    } else {
      list.sort((a, b) => (a.position ?? 999) - (b.position ?? 999));
    }

    const max = Math.max(1, parseInt(s.max_categories, 10) || 8);
    return list.slice(0, max);
  }

  function rowHtml(category) {
    const url = category.url || `/c/${category.slug}/${category.id}`;
    const color = category.color ? `#${category.color}` : "var(--tk-orange)";
    const count = s.show_topic_count
      ? `<span class="tk-cat__count">${category.topic_count ?? 0}</span>`
      : "";
    return `<a class="tk-cat" href="${esc(url)}" style="--tk-cat-color:${esc(
      color
    )}">
        <span class="tk-cat__icon">${iconFor(category)}</span>
        <span class="tk-cat__label">${esc(category.name)}</span>
        ${count}
      </a>`;
  }

  function fillSlot() {
    const slot = document.querySelector('.tk-hero-slot[data-tk-slot="aside"]');
    if (!slot) {
      return false;
    }
    if (slot.dataset.tkFilled === "1") {
      return true;
    }

    const categories = pickCategories();
    if (!categories.length) {
      return true;
    }

    slot.innerHTML = `<aside class="tk-panel tk-panel--categories">
        <div class="tk-panel__head">
          <h2>${esc(s.panel_title)}</h2>
          ${s.panel_subtitle ? `<p>${esc(s.panel_subtitle)}</p>` : ""}
        </div>
        <div class="tk-cat-list">${categories.map(rowHtml).join("")}</div>
      </aside>`;
    slot.dataset.tkFilled = "1";
    slot.closest(".tk-hero-root")?.classList.add("tk-has-aside");
    return true;
  }

  function apply() {
    schedule("afterRender", () => {
      let tries = 0;
      const tick = () => {
        try {
          if (fillSlot() || tries++ > 30) {
            return;
          }
        } catch (error) {
          // eslint-disable-next-line no-console
          console.warn("[tk-kategorien] error", error);
          return;
        }
        window.setTimeout(tick, 50);
      };
      tick();
    });
  }

  api.onPageChange(apply);
  apply();
});
