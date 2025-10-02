import { Calculation, DataFormat, DataShape } from './store/type.ts';

export type MessageIn =
  | { kind: 'load-data',
      dataId: string,
      source: string,
      format: DataFormat,
      shape: DataShape }
  | { kind: 'run-calc',
      taskId: string,
      dataId: string,
      calc: Calculation };

export type MessageOut =
  | { kind: 'load-data:succ' }
  | { kind: 'run-calc:succ',
      taskId: string,
      result: number };

