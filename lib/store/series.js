/**
 * @import { VarStat, ObservationType, Series } from './type.ts';
 */
import { Unreachable } from '../common/type.js';

/**
 * @param {number} count
 * @param {ObservationType} type
 * @returns {Series}
 */
export function create(count, type) {
  if (typeof type === 'string') switch (type) {
    case 'float64':
      return {
        kind: 'float64',
        data: new Float64Array(count),
      };
    case 'string':
      return {
        kind: 'string',
        data: Array(count).fill(''),
      };
    default:
      throw new Unreachable(type);
  }
  else switch (type[0]) {
    case 'cat':
      return {
        kind: 'cat',
        data: new Int8Array(count),
        cats: type[1],
      };
    default:
      throw new Unreachable(type[0]);
  }
}

/**
 * @param {Series} series
 * @param {number} index
 * @param {any} value
 */
export function set(series, index, value) {
  switch (series.kind) {
    case 'float64':
    case 'string':
      series.data[index] = value;
      break;

    case 'cat':
      series.data[index] = series.cats.indexOf(value)
      break;
    default:
      throw new Unreachable(series);
  }
}

/**
 * @param {Series} series
 * @param {VarStat} stat
 * @returns {number}
 */
export function calcVarStat(series, stat) {
  switch (stat.kind) {
    case 'mean':
      return varStat.mean(series);

    default:
      throw new Unreachable(stat.kind);
  }
}

export const varStat = {
  /**
   * @param {Series} series
   * @returns {number}
   */
  mean (series) {
    switch (series.kind) {
      case 'cat':
      case 'string':
        throw new Error('invalid type');

      case 'float64': {
        let sum = 0;
        for (let i = 0; i < series.data.length; i++) {
          sum += series.data[i];
        }
        return sum / series.data.length;
      }

      default:
        throw new Unreachable(series);
    }
  },
};
