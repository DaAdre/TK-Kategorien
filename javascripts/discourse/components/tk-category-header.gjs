import Component from "@glimmer/component";
import { service } from "@ember/service";
import { htmlSafe } from "@ember/template";
import TkCategoryIcon from "./tk-category-icon";

/**
 * Kategorie-Header: schöner Banner oben auf einer Kategorieseite (/c/…).
 * Wird via renderInOutlet("below-site-header", …) eingehängt und zeigt sich
 * nur auf `discovery.category*`-Routen, wenn eine Kategorie aktiv ist.
 */
export default class TkCategoryHeader extends Component {
  @service router;
  @service discovery;

  get enabled() {
    return settings.show_category_header;
  }

  get category() {
    const route = this.router.currentRouteName || "";
    if (!route.startsWith("discovery.category")) {
      return null;
    }
    return this.discovery?.category || null;
  }

  get description() {
    const c = this.category;
    if (!c) {
      return null;
    }
    const html = c.description_excerpt || c.description;
    return html ? htmlSafe(html) : null;
  }

  get accentStyle() {
    const color = this.category && this.category.color;
    return color ? htmlSafe(`--tk-cat-accent:#${color}`) : null;
  }

  get topicCount() {
    const c = this.category;
    if (!c || !settings.category_header_show_count) {
      return null;
    }
    return c.topic_count ?? c.topics_count ?? null;
  }

  get countLabel() {
    return settings.category_header_topics_label || "Themen";
  }

  get subcategories() {
    const subs = this.category && this.category.subcategories;
    return Array.isArray(subs) ? subs.slice(0, 14) : [];
  }

  <template>
    {{#if this.enabled}}
      {{#if this.category}}
        <div class="tk-cat-header" style={{this.accentStyle}}>
          <div class="tk-cat-header__inner">
            <TkCategoryIcon
              @category={{this.category}}
              class="tk-cat-header__icon"
            />

            <h1 class="tk-cat-header__title">{{this.category.name}}</h1>

            {{#if this.description}}
              <div class="tk-cat-header__desc">{{this.description}}</div>
            {{/if}}

            {{#if this.subcategories.length}}
              <div class="tk-cat-header__subs">
                {{#each this.subcategories as |sub|}}
                  <a class="tk-cat-header__sub" href={{sub.url}}>{{sub.name}}</a>
                {{/each}}
              </div>
            {{/if}}

            {{#if this.topicCount}}
              <div class="tk-cat-header__count">
                <span class="tk-cat-header__count-n">{{this.topicCount}}</span>
                {{this.countLabel}}
              </div>
            {{/if}}
          </div>
        </div>
      {{/if}}
    {{/if}}
  </template>
}
