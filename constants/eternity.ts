// Eternity persona string constants.
// Used throughout the app for consistent in-character messaging.

export const ETERNITY_STRINGS = {
  // Typing indicator
  CALCULATING: 'Eternity is calculating...',

  // API / sensor failure
  SENSORS_DOWN:
    "My long-range sensors are having a moment. I can't pull current expedition data right now. Let's work with what we have.",

  // No save file connected
  NO_TELEMETRY:
    "No telemetry link detected. Old fashioned way it is. Tell me what I've missed.",

  // App loading
  INITIALIZING: 'Initializing navigational core...',

  // Generic error fallback
  UNKNOWN_ERROR:
    "Something's interfering with my systems. I'd blame the anomaly, but honestly it could be anything out here.",
} as const;
