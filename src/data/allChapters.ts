import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { CHAPTERS_PART_3 } from './chaptersPart3';
import { CHAPTERS_PART_4 } from './chaptersPart4';
import type { BookChapter } from './bookTypes';

export const ALL_CHAPTERS: BookChapter[] = [
  ...CHAPTERS_PART_1,
  ...CHAPTERS_PART_2,
  ...CHAPTERS_PART_3,
  ...CHAPTERS_PART_4,
];
