/**
 * @import { DataNormaliser } from './type.ts';
 * @import { DataFrame, RandomVariableMeta } from '../type.ts';
 */
import * as Series from '../series.js';

const COL_NAME = /^(")?([^"]+)(")?$/

/**
 * @implements {DataNormaliser}
 */
export class CsvNormaliser {
  /**
   * @param {string} url
   * @param {readonly RandomVariableMeta[]} varMeta
   * @returns {Promise<DataFrame>}
   */
  async loadCrossSection(url, varMeta) {
    const resp = await fetch(url);
    const text = await resp.text();
    const lines = text.trim().split('\n');

    const colNames = (lines.shift()?.trim().split(',') ?? [])
      .map(n => n.match(COL_NAME)?.[2] ?? n);
    const colMeta = Object.fromEntries(varMeta.map(m => [m.name, m]));

    /** @type {any} */
    const colData = {}
    const size = lines.length;

    for (const colName of colNames) {
      const meta = colMeta[colName];
      colData[colName] = Series.create(size, meta.type);
    }

    for (let i = 0; i < lines.length; i++) {
      const row = lines[i].split(',');
      for (let j = 0; j < colNames.length; j++) {
        Series.set(colData[colNames[j]], i, row[j]);
      }
    }

    return {
      colOrder: colNames,
      colValue: colData,
    };
  }
}
