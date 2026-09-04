import Component from "@glimmer/component";
import { htmlSafe } from "@ember/template";
import { iconFor } from "../lib/tk-categories";

/**
 * Line-Icon einer Kategorie. Klasse per ...attributes vom Aufrufer:
 *   <TkCategoryIcon @category={{cat}} class="tk-cat__icon" />
 */
export default class TkCategoryIcon extends Component {
  get svg() {
    return htmlSafe(iconFor(this.args.category));
  }

  <template>
    <span class="tk-cat-icon" ...attributes>{{this.svg}}</span>
  </template>
}
