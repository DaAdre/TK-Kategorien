# TK Kategorien

Theme-**Komponente** für das *TK Forum – IT-Infrastruktur Community* Theme.

Rendert das **Kategorien-Panel** im Hero der Startseite – dynamisch aus den
**echten Kategorien** des Forums, nicht aus einer statischen Liste. Neue
Kategorie im Admin anlegen → sie erscheint automatisch im Panel.

## Funktionsweise

Das TK Forum Theme stellt im Hero einen leeren Slot bereit:

```html
<div class="tk-hero-slot" data-tk-slot="aside"></div>
```

Diese Komponente füllt ihn nach jedem Seitenwechsel mit einer Liste der
sichtbaren Hauptkategorien. Jede Zeile bekommt automatisch ein Line-Icon
(Heuristik über Slug/Name, z. B. `netzwerk` → Netzwerk-Icon) und die
Kategoriefarbe als Akzent. Ist das Theme nicht aktiv, existiert der Slot nicht
und die Komponente tut nichts.

## Einstellungen

| Einstellung | Zweck |
| --- | --- |
| `panel_title` / `panel_subtitle` | Kopf des Panels |
| `only_top_level` | nur Hauptkategorien (Standard: an) |
| `max_categories` | max. Anzahl (Standard: 8) |
| `show_topic_count` | Themenzahl je Kategorie einblenden |
| `exclude_categories` | Slugs/IDs ausschließen (eine pro Zeile) |
| `icon_overrides` | Icon fest zuordnen: `slug,icon` pro Zeile |
| `order_by` | `position` (Admin-Reihenfolge) oder `activity` |

Verfügbare Icons: `server, storage, network, edge, linux, virt, automation,
ops, chip, shield, cloud, wrench, book, chat, default`.

## Installation

1. Ordner `TK-Kategorien/` zippen.
2. Admin → **Anpassen → Themes → Komponente installieren → Von deinem Gerät**.
3. Der Komponente das Theme **„TK Forum – IT-Infrastruktur Community"** als
   übergeordnetes Theme zuweisen.

## Voraussetzung

Discourse ≥ 3.4 und das TK Forum Theme (liefert Slot **und** Styling).
