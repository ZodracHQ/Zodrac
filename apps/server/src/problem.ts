/** An answer the caller can act on. Anything else becomes a plain 500. */
export class Problem extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

/** Used both for missing things and for things the caller may not see. */
export const notFound = () => new Problem(404, "not_found", "Not found.");
