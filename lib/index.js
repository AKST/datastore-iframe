/**
 * @import { Event } from './type.ts';
 */
import { Queue } from './common/queue.js';
import { CsvNormaliser } from './store/format/csv.js';
import { Store } from './store/store.js';

export async function main() {
  /** @type {Queue<Event>} */
  const queue = new Queue();
  const store = new Store({
    csv: new CsvNormaliser(),
  });

  globalThis.addEventListener('message', event => {
    queue.push(event.data);
  });

  for await (const m of queue.getMessages()) {
    try {
      switch (m.kind) {
        case 'set-data':
          console.log('loading data');
          await store.loadData(m.dataId, m.source, m.format, m.shape);
          break;

        default:
          console.warn('unknown message type', m);
          break;
      }
    } catch (e) {
      console.error(e);
    }
  }
}
