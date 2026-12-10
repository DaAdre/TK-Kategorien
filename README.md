# TK Kategorien

Theme-**Komponente** für das *TK Forum – IT-Infrastruktur Community* Theme.
Zwei Ansichten, beide dynamisch aus den **echten Kategorien** des Forums
(Ansatz analog [`discourse-minimal-category-boxes`](https://github.com/discourse/discourse-minimal-category-boxes)):

1. **Hero-Panel** – kompakte Kategorienliste im Hero der Startseite.
   `renderInOutlet("tk-hero-aside", …)` → Outlet aus dem TK Forum Theme,
   Quelle `site.categories`. Schrift immer weiß; Kategorien mit
   **ungelesenen / neuen** Themen werden nur durch fette Schrift + einen
   neutralen Zähler-Badge markiert – Signal via `service:topic-tracking-state`.
2. **Kategorienseite `/categories`** – als **Kachel-Grid** mit Icon,
   Beschreibung und optionaler „Typische Themen"-Zeile.
   `renderInOutlet("above-discovery-categories", …)`, Quelle
   `@outletArgs.categories` (rechte-gefiltert, vom Route geladen).
3. **Kategorie-Header** – Banner oben auf einer Kategorieseite `/c/<slug>`
   (Icon, Name, Beschreibung, Unterkategorien-Chips, Themenzahl).
   `renderInOutlet("below-site-header", …)`, Quelle `service:discovery`.
   Setting `show_category_header`.

Solange das Grid sichtbar ist, trägt `<html>` die Klasse
`tk-category-tiles-active`; darüber blendet das Theme die Standard-Liste aus.
Neue Kategorie im Admin → erscheint automatisch in allen Ansichten.

## Dateien

```
javascripts/discourse/
├── lib/tk-categories.js            # Icon-Set, iconFor(), filterCategories()
├── components/
│   ├── tk-category-icon.gjs        # Line-Icon einer Kategorie
│   ├── tk-category-panel.gjs       # Hero-Panel  (site.categories)
│   ├── tk-category-tiles.gjs       # /categories  (@outletArgs.categories)
│   └── tk-category-header.gjs      # /c/<slug>-Banner  (service:discovery)
└── api-initializers/tk-kategorien.js
```

## Einstellungen

**Icons:**

Reihenfolge, nach der das Icon einer Kategorie bestimmt wird: `category_icons`
→ `icon_overrides` → **natives Kategorie-Icon** (Kategorie bearbeiten → Style
→ Icon, wird automatisch übernommen, keine Einstellung nötig) → Heuristik/
`fallback_icon`.

- **`category_icons`** *(nur für Ausnahmen)* – pro Zeile eine Kategorie im
  Dropdown wählen + Icon-Namen eintragen. Vorrang vor allem anderen,
  insbesondere auch vor dem nativen Kategorie-Icon – nur nötig, wenn eine
  Kategorie ein *anderes* Icon zeigen soll als das in der Kategorie selbst
  hinterlegte.
- `icon_fallback` – für Kategorien ohne Eintrag: `heuristic` (aus Slug/Name
  raten) oder `fixed` (immer `fallback_icon`).
- `fallback_icon` – Icon für `icon_fallback = fixed`.
- `use_sprite_icons` – eingebaute Line-Icons durch die Sprite-Symbole
  `tk-<key>` ersetzen (durchgängige Streamline-Sprache).
- `icon_overrides` – alt, `slug,icon` pro Zeile (weiter unterstützt).

Icon-Namen: Sprite-Symbole aus `assets/icons/tk-icons.svg`
(`tk-server, tk-storage, tk-network, tk-edge, tk-linux, tk-virt, tk-automation,
tk-ops, tk-chip, tk-shield, tk-cloud, tk-wrench, tk-book, tk-chat, tk-default,
tk-support, tk-calendar, tk-team`) **oder** ein Font-Awesome-/Discourse-Icon
(`folder`, `users`, `calendar-days`, `fab-github` …). Jeder verwendete Name muss
in der Site-Einstellung **`svg_icon_subset`** stehen.

**Reihenfolge / Filter:** `order_by` (`position` | `activity`), `only_top_level`,
`exclude_categories` (Slugs/IDs), `hide_empty_categories` (blendet Kategorien
ohne Themen aus, Standard: an).

**Hero-Panel:** `panel_title`, `panel_subtitle`, `max_categories`,
`show_topic_count`.

**Kategorienseite:** `enable_categories_page`, `categories_page_title`,
`categories_page_intro`, `categories_page_columns` (2/3/4),
`description_max_length` (0 = nicht kürzen), `topics_label`,
`category_descriptions` (`slug,Text` – überschreibt die Kategorie-Beschreibung),
`category_topics` (`slug,Komma,getrennte,Schlagworte` – werden als Pills unten
auf der Kachel angezeigt; `topics_label` ist dabei nur noch ein unsichtbares
Label für Screenreader).

## Installation

Ordner `TK-Kategorien/` zippen → Admin → **Anpassen → Themes → Komponente
installieren → Von deinem Gerät** → dem Theme **„TK Forum – IT-Infrastruktur
Community"** als übergeordnetes Theme zuweisen.

**Voraussetzung:** Discourse ≥ 3.4 und das TK Forum Theme (Outlet `tk-hero-aside`
+ Styling; das Kachel-Grid selbst läuft auch ohne, dann ungestylt).
