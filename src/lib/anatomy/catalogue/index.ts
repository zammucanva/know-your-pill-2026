import { buildCatalogue, type CatalogueAtlas } from "./build";
import { SKULL_CATALOGUE } from "./skull";
import type { Catalogue } from "./types";

const skullByAtlas = new WeakMap<object, Catalogue>();

/** The skull catalogue for an atlas, built once per atlas object. */
export function getSkullCatalogue(atlas: CatalogueAtlas): Catalogue {
  let cat = skullByAtlas.get(atlas);
  if (!cat) {
    cat = buildCatalogue(atlas, SKULL_CATALOGUE);
    skullByAtlas.set(atlas, cat);
  }
  return cat;
}
