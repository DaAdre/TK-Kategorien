# TK Kategorien

Theme-**Komponente** für das *TK Forum – IT-Infrastruktur Community* Theme.
Zwei Ansichten, beide dynamisch aus den **echten Kategorien** des Forums
(Ansatz analog [`discourse-minimal-category-boxes`](https://github.com/discourse/discourse-minimal-category-boxes)):

1. **Hero-Panel** – kompakte Kategorienliste im Hero der Startseite.
   `renderInOutlet("tk-hero-aside", …)` → Outlet aus dem TK Forum Theme,
   Quelle `site.categories`.
2. **Kategorienseite `/categories`** – als **Kachel-Grid** mit Icon,
   Beschreibung und optionaler „Typische Themen"-Zeile.
   `renderInOutlet("above-discovery-categories", …)`, Quelle
   `@outletArgs.categories` (rechte-gefiltert, vom Route geladen).

Solange das Grid sichtbar ist, trägt `<html>` die Klasse
`tk-category-tiles-active`; darüber blendet das Theme die Standard-Liste aus.
Neue Kategorie im Admin → erscheint automatisch in beiden Ansichten.

## Dateien

```
javascripts/discourse/
├── lib/tk-categories.js            # Icon-Set, iconFor(), filterCategories()
├── components/
│   ├── tk-category-icon.gjs        # Line-Icon einer Kategorie
│   ├── tk-category-panel.gjs       # Hero-Panel  (site.categories)
│   └── tk-category-tiles.gjs       # /categories  (@outletArgs.categories)
└── api-initializers/tk-kategorien.js
```

## Einstellungen

**Gemeinsam:** `only_top_level`, `exclude_categories` (Slugs/IDs),
`icon_overrides` (`slug,icon` pro Zeile), `order_by` (`position` | `activity`).

**Hero-Panel:** `panel_title`, `panel_subtitle`, `max_categories`,
`show_topic_count`.

**Kategorienseite:** `enable_categories_page`, `categories_page_title`,
`categories_page_intro`, `categories_page_columns` (2/3/4),
`description_max_length` (0 = nicht kürzen), `topics_label`,
`category_descriptions` (`slug,Text` – überschreibt die Kategorie-Beschreibung),
`category_topics` (`slug,Text` – „Typische Themen"-Zeile).

Icons: `server, storage, network, edge, linux, virt, automation, ops, chip,
shield, cloud, wrench, book, chat, default`.

## Installation

Ordner `TK-Kategorien/` zippen → Admin → **Anpassen → Themes → Komponente
installieren → Von deinem Gerät** → dem Theme **„TK Forum – IT-Infrastruktur
Community"** als übergeordnetes Theme zuweisen.

**Voraussetzung:** Discourse ≥ 3.4 und das TK Forum Theme (Outlet `tk-hero-aside`
+ Styling; das Kachel-Grid selbst läuft auch ohne, dann ungestylt).
