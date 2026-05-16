export type QuizOption = { value: string; icon?: string };

export type QuizStepConfig = {
  key: string;
  layout: "grid" | "list";
  hasFact?: boolean;
  scale?: boolean;
  options: QuizOption[];
};

export const QUIZ_STEPS: QuizStepConfig[] = [
  {
    key: "gender",
    layout: "grid",
    options: [
      { value: "male", icon: "male" },
      { value: "female", icon: "female" },
    ],
  },
  {
    key: "age",
    layout: "grid",
    options: [
      { value: "a" },
      { value: "b" },
      { value: "c" },
      { value: "d" },
    ],
  },
  {
    key: "goal",
    layout: "list",
    hasFact: true,
    options: [
      { value: "basics", icon: "book" },
      { value: "features", icon: "face" },
      { value: "faceBody", icon: "body" },
      { value: "transformation", icon: "arrow" },
    ],
  },
  {
    key: "focus",
    layout: "list",
    options: [
      { value: "skin", icon: "skin" },
      { value: "face", icon: "face" },
      { value: "hair", icon: "hair" },
      { value: "body", icon: "body" },
    ],
  },
  {
    key: "skin",
    layout: "list",
    scale: true,
    options: [
      { value: "clear" },
      { value: "occasional" },
      { value: "acne" },
      { value: "oily" },
    ],
  },
  {
    key: "sleep",
    layout: "list",
    hasFact: true,
    scale: true,
    options: [
      { value: "a" },
      { value: "b" },
      { value: "c" },
      { value: "d" },
    ],
  },
  {
    key: "diet",
    layout: "list",
    hasFact: true,
    scale: true,
    options: [
      { value: "poor" },
      { value: "average" },
      { value: "good" },
      { value: "strict" },
    ],
  },
  {
    key: "activity",
    layout: "list",
    scale: true,
    options: [
      { value: "never" },
      { value: "light" },
      { value: "regular" },
      { value: "daily" },
    ],
  },
];

export const TOTAL_STEPS = QUIZ_STEPS.length;
