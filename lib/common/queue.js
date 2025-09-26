
/**
 * @template A
 */
export class Queue {
  #running = true;

  /** @type {A[]} */
  #events = [];

  /**
   * @param {A} message
   */
  push(message) {
    this.#events.push(message);
  }

  stop() {
    this.#running = false;
  }

  /**
   * @returns {AsyncGenerator<A>}
   */
  async * getMessages() {
    while (this.#running) {
      const event = this.#events.pop();
      if (event) yield event;
      else await this.#wait(200);
    }
  }

  /**
   * @param {number} n
   * @returns {Promise<void>}
   */
  #wait(n) {
    const { promise, resolve } = Promise.withResolvers();
    setTimeout(() => resolve(undefined), n);
    return promise;
  }
}
