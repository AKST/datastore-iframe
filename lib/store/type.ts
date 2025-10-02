export type DataFrame = {
  colOrder: string[],
  colValue: Record<string, Series>,
};

export type Series =
  | { kind: 'float64', data: Float64Array }
  | { kind: 'cat', data: Int8Array, cats: string[] }
  | { kind: 'string', data: string[] }

export type ObservationType =
  | 'float64'
  | 'string'
  | ['cat', string[]]

export type RandomVariableMeta = {
  name: 'string',
  type: ObservationType,
};

export type DataFormat =
  | { kind: 'csv' }

export type DataShape =
  | { kind: 'cross-sectional',
      vars: RandomVariableMeta[] }

export type Calculation =
  | { kind: 'var-stat', colId: string, stat: VarStat }

export type VarStat =
  | { kind: 'mean' }
