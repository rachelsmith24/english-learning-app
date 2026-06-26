export type LessonItem = {
  english: string;
  pronunciation: string;
  meaning: string;
  usage: string;
};

export type SituationTopic = {
  id: string;
  title: string;
  description: string;
  lessons: LessonItem[];
};

export type GrammarExample = {
  english: string;
  vietnamese: string;
};

export type GrammarTopic = {
  id: string;
  title: string;
  explanation: string;
  formula: string[];
  examples: GrammarExample[];
  commonMistake?: string;
  dailyUse: string;
};
