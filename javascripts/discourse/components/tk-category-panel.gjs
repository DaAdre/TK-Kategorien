import Component from "@glimmer/component";
import { action } from "@ember/object";
import didInsert from "@ember/render-modifiers/modifiers/did-insert";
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
  @service topicTrackingState;

  get title() {
    return settings.panel_title;
  }

  get subtitle() {
    return settings.panel_subtitle;
  }

  get showCount() {
    return settings.show_topic_count;
  }

  /**
   * Ungelesene / neue Themen einer Kategorie (inkl. Unterkategorien).
   * Signatur mit Options-Objekt ist seit Discourse 3.x stabil.
   */
  unreadFor(category) {
    const tts = this.topicTrackingState;
    if (!tts || !category) {
      return 0;
    }
    const opts = { categoryId: category.id };
    const unread = tts.countUnread?.(opts) || 0;
    const fresh = tts.countNew?.(opts) || 0;
    return unread + fresh;
  }

  get rows() {
    // messageCount als Tracking-Abhaengigkeit: neu berechnen, wenn der
    // TopicTrackingState per MessageBus aktualisiert wird.
    void this.topicTrackingState?.messageCount;

    return filterCategories(this.site.categories, {
      limit: parseInt(settings.max_categories, 10) || 8,
    }).map((category) => ({
      category,
      unread: this.unreadFor(category),
    }));
  }

  @action
  markHero(el) {
    el.closest(".tk-hero")?.classList.add("tk-has-aside");
  }

  <template>
    {{#if this.rows.length}}
      <aside class="tk-panel tk-panel--categories" {{didInsert this.markHero}}>
        <div class="tk-panel__head">
          <h2>{{this.title}}</h2>
          {{#if this.subtitle}}
            <p>{{this.subtitle}}</p>
          {{/if}}
        </div>

        <div class="tk-cat-list">
          {{#each this.rows as |row|}}
            <a
              class="tk-cat {{if row.unread 'tk-cat--unread'}}"
              href={{row.category.url}}
            >
              <TkCategoryIcon
                @category={{row.category}}
                class="tk-cat__icon"
              />
              <span class="tk-cat__label">{{row.category.name}}</span>
              {{#if row.unread}}
                <span
                  class="tk-cat__badge"
                  title="{{row.unread}} ungelesen"
                >{{row.unread}}</span>
              {{else if this.showCount}}
                <span class="tk-cat__count">{{row.category.topic_count}}</span>
              {{/if}}
            </a>
          {{/each}}
        </div>
      </aside>
    {{/if}}
  </template>
}
