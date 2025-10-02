/**
 * @import { DataNormaliser } from './format/type.ts';
 * @import * as t from './type.ts';
 */
import { Unreachable } from '../common/type.js';

export class Store {
  /** @type {Map<string, t.DataFrame>} */
  #datasets = new Map();

  /**
   * @param {Record<string, DataNormaliser>} normalisers
   */
  constructor(
    normalisers,
  ) {
    this.normalisers = normalisers;
  }


  /**
   * @param {string} id
   * @returns {t.DataFrame | undefined}
   */
  getDataFrame(id) {
    return this.#datasets.get(id);
  }

  /**
   * @param {string} id
   * @param {string} url
   * @param {t.DataFormat} format
   * @param {t.DataShape} shape
   */
  async loadData(id, url, format, shape) {
    const normaliser = this.normalisers[format.kind];
    if (normaliser == null) {
      console.error(`${id}: unknown format`, format);
      throw new Error();
    }

    /** @type {t.DataFrame} */
    let dataframe;
    switch (shape.kind) {
      case 'cross-sectional':
        dataframe = await normaliser.loadCrossSection(url, shape.vars);
        break;

      default:
        throw new Unreachable(shape.kind);
    }

    this.#datasets.set(id, dataframe);
  }
}
