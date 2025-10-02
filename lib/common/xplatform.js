/**
 * @import { MessageOut } from '../type.ts';
 */

/**
 * @returns {'worker' | 'window'}
 */
export function remoteKind() {
  // @ts-ignore - because
  if (typeof importScripts === 'function') {
    return 'worker';
  } else {
    return 'window';
  }
}

/**
 * @param {(message: MessageEvent) => void} onMessage
 */
export function addMessageListener(onMessage) {
  if (remoteKind() === 'worker') {
    self.addEventListener('message', onMessage);
  } else {
    globalThis.addEventListener('message', onMessage);
  }
}


/**
 * @param {MessageOut} message
 * @param {...any} other
 */
export function postMessage(message, ...other) {
  if (remoteKind() === 'worker') {
    self.postMessage(message, ...other);
  } else {
    const parent = globalThis.parent;
    if (parent == null) throw new Error('running out of iframe');
    parent.postMessage(message, ...other);
  }
}
