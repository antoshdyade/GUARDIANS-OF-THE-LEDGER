import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { CHAPTERS_PART_3 } from './chaptersPart3';
import { CHAPTERS_PART_4 } from './chaptersPart4';
import { DEEP_DIVES_PART_1 } from './chapterDeepDivesPart1';
import { DEEP_DIVES_PART_2 } from './chapterDeepDivesPart2';
import { EXPANSION_PART_1 } from './chapterExpansionPart1';
import { EXPANSION_PART_2 } from './chapterExpansionPart2';
import { WORKBOOK_PART_1 } from './chapterWorkbookPart1';
import { WORKBOOK_PART_2 } from './chapterWorkbookPart2';
import { EXTENDED_GUIDES_PART_1 } from './chapterExtendedGuidesPart1';
import { EXTENDED_GUIDES_PART_2 } from './chapterExtendedGuidesPart2';
import { DEEP_LABS_PART_1 } from './chapterDeepLabsPart1';
import { DEEP_LABS_PART_2 } from './chapterDeepLabsPart2';
import { CHAPTER_BRIDGE_MODULES } from './chapterBridgeModules';
import { EXTENDED_CASES_PART } from './chapterExtendedCases';
import { EXTRA_REVIEW_QUESTIONS } from './chapterReviewExtras';
import type { BookChapter } from './bookTypes';

const ALL_BASE_CHAPTERS: BookChapter[] = [
  ...CHAPTERS_PART_1,
  ...CHAPTERS_PART_2,
  ...CHAPTERS_PART_3,
  ...CHAPTERS_PART_4,
];

export const ALL_CHAPTERS: BookChapter[] = ALL_BASE_CHAPTERS.map((ch) => {
  const extraSections = [
    ...(DEEP_DIVES_PART_1[ch.chapterNumber] ?? []),
    ...(DEEP_DIVES_PART_2[ch.chapterNumber] ?? []),
    ...(EXPANSION_PART_1[ch.chapterNumber] ?? []),
    ...(EXPANSION_PART_2[ch.chapterNumber] ?? []),
    ...(WORKBOOK_PART_1[ch.chapterNumber] ?? []),
    ...(WORKBOOK_PART_2[ch.chapterNumber] ?? []),
    ...(EXTENDED_GUIDES_PART_1[ch.chapterNumber] ?? []),
    ...(EXTENDED_GUIDES_PART_2[ch.chapterNumber] ?? []),
    ...(DEEP_LABS_PART_1[ch.chapterNumber] ?? []),
    ...(DEEP_LABS_PART_2[ch.chapterNumber] ?? []),
    ...(CHAPTER_BRIDGE_MODULES[ch.chapterNumber] ?? []),
    ...(EXTENDED_CASES_PART[ch.chapterNumber] ?? []),
  ];
  const extraQuestions = EXTRA_REVIEW_QUESTIONS[ch.chapterNumber] ?? [];
  return {
    ...ch,
    sections: [...ch.sections, ...extraSections],
    reviewQuestions: [...ch.reviewQuestions, ...extraQuestions],
  };
});
