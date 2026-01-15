export type HealingEvent = {
  testName?: string;
  failedSelector: string;
  healedSelector: string;
  strategy: "OPENAI" | "LOCAL";
  timestamp: string;
};

export const healingEvents: HealingEvent[] = [];
