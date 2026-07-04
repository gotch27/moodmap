export type MoodMapUser = {
  id: string;
  workosUserId: string;
  email: string;
  displayName: string | null;
};

export type CheckInRecord = {
  id: string;
  localDate: string;
  mood: number;
  stress: number;
  sleep: number;
  school: number;
  socialConnection: number;
  botheredBy: string | null;
  note: string | null;
  createdAt: string;
  updatedAt: string;
};

export type JournalRecord = {
  id: string;
  localDate: string;
  prompt: string | null;
  body: string;
  createdAt: string;
  updatedAt: string;
};

export type WellnessTip = {
  category: "Stress" | "Sleep" | "School pressure" | "Friendships" | "Low mood" | "Self-confidence";
  title: string;
  body: string;
};

export type Insight = {
  title: string;
  body: string;
  tone: "supportive" | "notice" | "celebrate";
};

export type WeeklySummary = {
  startDate: string;
  endDate: string;
  averageMood: number | null;
  averageStress: number | null;
  mostStressfulDay: string | null;
  bestDay: string | null;
  sleepPattern: string;
  positiveMoments: string[];
  difficultMoments: string[];
  suggestedGoal: string;
};
