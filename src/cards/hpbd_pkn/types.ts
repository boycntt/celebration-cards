export type ChapterProps = {
  next: () => void;
  notify: (s: string) => void;
  sound: (s: 'paper' | 'print' | 'wind' | 'bell' | 'cheer') => void;
};
