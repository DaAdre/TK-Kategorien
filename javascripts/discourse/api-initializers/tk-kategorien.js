import { apiInitializer } from "discourse/lib/api";
import TkCategoryHeader from "../components/tk-category-header";
import TkCategoryPanel from "../components/tk-category-panel";
import TkCategoryTiles from "../components/tk-category-tiles";

/**
 * TK Kategorien
 *   tk-hero-aside               -> <TkCategoryPanel>   (Panel im Hero, aus site.categories)
 *   above-discovery-categories  -> <TkCategoryTiles>   (/categories als Kachel-Grid)
 *   below-site-header           -> <TkCategoryHeader>  (Banner auf einer Kategorieseite)
 *
 * Der Outlet `tk-hero-aside` stammt aus dem TK Forum Theme; ohne das Theme
 * greift nur das Kachel-Grid + der Kategorie-Header.
 */
export default apiInitializer((api) => {
  api.renderInOutlet("tk-hero-aside", TkCategoryPanel);
  api.renderInOutlet("above-discovery-categories", TkCategoryTiles);
  api.renderInOutlet("below-site-header", TkCategoryHeader);
});
