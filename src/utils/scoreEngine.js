// INTEGRITY RISK SCORE ENGINE - VERIHIRE AI

export const VIOLATION_RULES = {
  FOCUS_LOSS: {
    key: 'FOCUS_LOSS',
    uiLabel: 'Environment Focus Degradation',
    technicalTerm: 'Focus Loss Event',
    baseWeight: 5,
    description: 'User navigated away from the active browser tab or window.'
  },
  FULLSCREEN_EXIT: {
    key: 'FULLSCREEN_EXIT',
    uiLabel: 'Sandbox Boundary Departure',
    technicalTerm: 'Fullscreen Exit Violation',
    baseWeight: 6,
    description: 'Secure fullscreen browser environment was closed.'
  },
  PHONE_DETECTED: {
    key: 'PHONE_DETECTED',
    uiLabel: 'Suspicious Object Detected (Unauthorized Device Visibility)',
    technicalTerm: 'Mobile Device Visibility Alert',
    baseWeight: 8,
    description: 'Mobile phone or communications handset identified in workspace.'
  },
  SCREEN_DETECTED: {
    key: 'SCREEN_DETECTED',
    uiLabel: 'Unauthorized Secondary Screen Visibility',
    technicalTerm: 'Additional Display Area Alert',
    baseWeight: 8,
    description: 'Secondary display, TV, or laptop screen visible in review workspace.'
  },
  BOOK_DETECTED: {
    key: 'BOOK_DETECTED',
    uiLabel: 'Suspicious Object Detected (Reference Material Visibility)',
    technicalTerm: 'Text Reference Material Alert',
    baseWeight: 6,
    description: 'Book, notebook, or paper notes visible in proximity.'
  },
  ADDITIONAL_PERSON: {
    key: 'ADDITIONAL_PERSON',
    uiLabel: 'Additional Person Presence (Multiple Individuals Detected)',
    technicalTerm: 'Multiple Individuals Present',
    baseWeight: 15,
    description: 'More than one face or human silhouette identified in webcam frame.'
  }
};

export class IntegrityScoreTracker {
  constructor() {
    this.events = [];
    this.score = 0;
    this.repeatCounts = {
      FOCUS_LOSS: 0,
      FULLSCREEN_EXIT: 0,
      PHONE_DETECTED: 0,
      SCREEN_DETECTED: 0,
      BOOK_DETECTED: 0,
      ADDITIONAL_PERSON: 0
    };
  }

  /**
   * Log an integrity event and recalculate the score
   * @param {string} ruleKey Key from VIOLATION_RULES
   * @param {string} customDetail Custom contextual note
   * @returns {object} The logged event and updated score
   */
  logEvent(ruleKey, customDetail = '') {
    const rule = VIOLATION_RULES[ruleKey];
    if (!rule) return null;

    this.repeatCounts[ruleKey]++;
    const occurrenceIndex = this.repeatCounts[ruleKey];

    // Compound penalty: +2% for repeated violations of the same type
    const escalationPenalty = occurrenceIndex > 1 ? (occurrenceIndex - 1) * 2 : 0;
    const finalImpact = rule.baseWeight + escalationPenalty;

    const timestamp = new Date();
    const formattedTime = timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const newEvent = {
      id: `${ruleKey}_${timestamp.getTime()}`,
      timestamp,
      formattedTime,
      ruleKey,
      category: rule.uiLabel,
      type: rule.technicalTerm,
      impact: finalImpact,
      occurrenceIndex,
      description: rule.description,
      detail: customDetail || `${rule.technicalTerm} (Instance #${occurrenceIndex})`
    };

    this.events.unshift(newEvent); // Add to beginning of log
    this.calculateScore();

    return newEvent;
  }

  calculateScore() {
    // Total raw additions
    let rawScore = this.events.reduce((total, ev) => total + ev.impact, 0);
    // Cap risk score strictly at 100%
    this.score = Math.min(rawScore, 100);
  }

  getScore() {
    return this.score;
  }

  getEvents() {
    return this.events;
  }

  getSummary() {
    return {
      riskScore: this.score,
      totalEvents: this.events.length,
      repeatedPenalties: Object.values(this.repeatCounts).reduce((acc, count) => acc + (count > 1 ? count - 1 : 0), 0),
      byCategory: { ...this.repeatCounts }
    };
  }
}
