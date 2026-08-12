/** Result returned by the (simulated) waitlist join operation. */
export interface WaitlistResult {
  /** Whether the join was accepted. */
  success: boolean;
  /** Human-readable message for UI display. */
  message: string;
}

/** Lifecycle state for the waitlist form, driven by the service call. */
export type WaitlistStatus = 'idle' | 'loading' | 'success' | 'error';