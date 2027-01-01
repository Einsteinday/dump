/**
 * Capacitor-safe subtle haptic feedback adapter.
 * Falls back cleanly to a silent no-op where vibration is unsupported.
 */
export function triggerDetentTick(): void {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(8)
    }
  } catch {
    // No-op on unsupported environments
  }
}
