import { DataFormat, DataShape } from './store/type.ts';

export type Event =
  | { kind: 'set-data',
      dataId: string,
      source: string,
      format: DataFormat,
      shape: DataShape };

