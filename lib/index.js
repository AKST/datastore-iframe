/**
 * @import { DataFrame } from './store/type.ts';
 * @import { Calculation, MessageOut, MessageIn } from './type.ts';
 */
import { Unreachable } from './common/type.js';
import { postMessage, addMessageListener } from './common/xplatform.js';
import { Queue } from './common/queue.js';
import { CsvNormaliser } from './store/format/csv.js';
import * as Data from './store/dataframe.js';
import { Store } from './store/store.js';

export async function main() {
  /** @type {Queue<MessageIn>} */
  const queue = new Queue();
  const store = new Store({
    csv: new CsvNormaliser(),
  });

  addMessageListener(event => {
    queue.push(event.data);
  });

  for await (const m of queue.getMessages()) {
    console.info('data store received', m);
    try {
      switch (m.kind) {
        case 'load-data':
          await store.loadData(m.dataId, m.source, m.format, m.shape);
          postMessage({ kind: 'load-data:succ' });
          break;

        case 'run-calc': {
          const df = store.getDataFrame(m.dataId);

          if (df == null) throw new Error('unknown dataset');

          postMessage({
            kind: 'run-calc:succ',
            taskId: m.taskId,
            result: Data.calc(df, m.calc),
          });
          break;
        }

        default:
          console.warn('unknown message type', m);
          throw new Unreachable(m);
      }
    } catch (e) {
      console.error(e);
    }
  }
}
