import { DataFrame, RandomVariableMeta } from '../type.ts';

export interface DataNormaliser {
  loadCrossSection(url: string, vars: readonly RandomVariableMeta[]): Promise<DataFrame>;
}
