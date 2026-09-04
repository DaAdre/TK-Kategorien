import Component from "@glimmer/component";
import { service } from "@ember/service";
import { filterCategories } from "../lib/tk-categories";
import TkCategoryIcon from "./tk-category-icon";

/**
 * Kompaktes Kategorien-Panel im Hero.
 * Wird via renderInOutlet("tk-hero-aside", …) eingehängt – der Outlet stammt
 * aus dem TK Forum Theme (<TkHeroBody>).
 */
export default class TkCategoryPanel extends Component {
  @service site;

  get title() {
    return settings.panel_title;
  }

  get subtitle() {
    return settings.panel_subtitle;
  }

  get categories() {
    return filterCategories(this.site.categories, {
      limit: parseInt(settings.max_categories, 10) || 8,
    });
  }

  get showCount() {
    return settings.show_topic_count;
  }

  <template>
    {{#if this.categories.length}}
      <aside class="tk-panel tk-panel--categories">
        <div class="tk-panel__head">
          <h2>{{this.title}}</h2>
          {{#if this.subtitle}}
            <p>{{this.subtitle}}</p>
          {{/if}}
        </div>

        <div class="tk-cat-list">
          {{#each this.categories as |category|}}
            <a class="tk-cat" href={{category.url}}>
              <TkCategoryIcon @category={{category}} @class="tk-cat__icon" />
              <span class="tk-cat__label">{{category.name}}</span>
              {{#if this.showCount}}
                <span class="tk-cat__count">{{category.topic_count}}</span>
              {{/if}}
            </a>
          {{/each}}
        </div>
      </aside>
    {{/if}}
  </template>
}
