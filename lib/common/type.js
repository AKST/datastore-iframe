export class Unreachable extends Error {
  /** @param {never} value */
  constructor(value) { super(value) }
}
