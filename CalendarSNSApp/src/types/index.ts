export type Schedule = {
  date: string;
  title: string;
  time?: string; // 任意で時間
  priority?: '高' | '中' | '低'; // 任意で優先度
};