/** Thrown when an adapter needs credentials that are not configured; callers skip rather than fail. */
export class MissingCredentialsError extends Error {
  constructor(
    readonly adapter: string,
    message: string,
  ) {
    super(message);
    this.name = "MissingCredentialsError";
  }
}

/**
 * Thrown when an adapter can reach an artifact but cannot check its facts (text burned into an
 * image); audit lists it as skipped with this reason instead of guessing.
 */
export class NotAuditableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotAuditableError";
  }
}

export const isNotAuditable = (e: unknown): e is NotAuditableError => e instanceof NotAuditableError;

export const isMissingCredentials = (e: unknown): e is MissingCredentialsError => e instanceof MissingCredentialsError;

/** Error text for any thrown value. */
export const errorMessage = (e: unknown): string => (e instanceof Error ? e.message : String(e));
