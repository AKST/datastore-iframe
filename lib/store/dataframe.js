/**
 * @import { Calculation, DataFrame } from './type.ts';
 */
import { Unreachable } from '../common/type.js';
import * as Series from './series.js';

/**
 * @param {DataFrame} df
 * @param {Calculation} calc
 */
export function calc(df, calc) {
  switch (calc.kind) {
    case 'var-stat': {
      const series = df.colValue[calc.colId];
      return Series.calcVarStat(series, calc.stat);
    }

    default:
      throw new Unreachable(calc.kind);
  }
}
