import Component from "@glimmer/component";
import { action } from "@ember/object";
import didInsert from "@ember/render-modifiers/modifiers/did-insert";
import willDestroy from "@ember/render-modifiers/modifiers/will-destroy";
import { htmlSafe } from "@ember/template";
import { filterCategories, norm, pairMap } from "../lib/tk-categories";
import TkCategoryIcon from "./tk-category-icon";

/**
 * Kategorienseite (/categories) als Kachel-Grid.
 * Wird via renderInOutlet("above-discovery-categories", …) eingehängt und
 * bekommt über @outletArgs.categories die vom Route geladenen (rechte-
 * gefilterten) Kategorien – analog discourse-minimal-category-boxes.
 *
 * Solange die Kacheln sichtbar sind, trägt <html> die Klasse
 * `tk-category-tiles-active`; darüber blendet das Theme die Standard-Liste aus.
 */
export default class TkCategoryTiles extends Component {
  descriptionOverrides = pairMap(settings.category_descriptions);
  topicsHints = pairMap(settings.category_topics);

  @action
  activate() {
    document.documentElement.classList.add("tk-category-tiles-active");
  }

  @action
  deactivate() {
    document.documentElement.classList.remove("tk-category-tiles-active");
  }

  get enabled() {
    return settings.enable_categories_page;
  }

  get title() {
    return settings.categories_page_title;
  }

  get intro() {
    return settings.categories_page_intro;
  }

  get gridStyle() {
    const value = String(settings.categories_page_columns || "3");
    const cols = ["2", "3", "4"].includes(value) ? value : "3";
    return htmlSafe(`--tk-cols:${cols}`);
  }

  get rows() {
    return filterCategories(this.args.outletArgs?.categories).map((category) => ({
      category,
      name: category.name,
      url: category.url,
      description: this.#descriptionFor(category),
      tags: this.#tagsFor(category),
    }));
  }

  #tagsFor(category) {
    const raw = this.topicsHints.get(norm(category.slug)) || "";
    return raw
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  #descriptionFor(category) {
    const override = this.descriptionOverrides.get(norm(category.slug));
    if (override != null) {
      if (!override) {
        return null;
      }
      const max = parseInt(settings.description_max_length, 10) || 0;
      if (max > 0 && override.length > max) {
        return `${override.slice(0, max).replace(/\s+\S*$/, "")}…`;
      }
      return override;
    }
    const excerpt = category.description_excerpt;
    return excerpt ? htmlSafe(excerpt) : null;
  }

  <template>
    {{#if this.enabled}}
      <div
        class="tk-categories-page"
        {{didInsert this.activate}}
        {{willDestroy this.deactivate}}
      >
        <h1 class="tk-categories-page__title">{{this.title}}</h1>
        {{#if this.intro}}
          <p class="tk-categories-page__intro">{{this.intro}}</p>
        {{/if}}

        <div class="tk-cat-tiles" style={{this.gridStyle}}>
          {{#each this.rows as |row|}}
            <a class="tk-cat-tile" href={{row.url}}>
              <TkCategoryIcon
                @category={{row.category}}
                class="tk-cat-tile__icon"
              />
              <span class="tk-cat-tile__body">
                <span class="tk-cat-tile__name">{{row.name}}</span>
                {{#if row.description}}
                  <span class="tk-cat-tile__desc">{{row.description}}</span>
                {{/if}}
              </span>
              {{#if row.tags.length}}
                <span class="tk-cat-tile__tags">
                  <span class="tk-cat-tile__tags-label">{{settings.topics_label}}</span>
                  {{#each row.tags as |tag|}}
                    <span class="tk-cat-tile__tag">{{tag}}</span>
                  {{/each}}
                </span>
              {{/if}}
            </a>
          {{/each}}
        </div>
      </div>
    {{/if}}
  </template>
}
