import { FRONT_MATTER_MARKDOWN } from '../data/frontMatter';
import { ALL_CHAPTERS } from '../data/allChapters';
import { APPENDIX_A_PAPERS } from '../data/appendixPapers';
import { APPENDIX_A_BEGINNER_GUIDE } from '../data/appendixABeginnerGuide';
import {
  APPENDIX_B_PYTHON_CODE,
  APPENDIX_B_WALKTHROUGH_STEPS,
  APPENDIX_B_SETUP_GUIDE,
} from '../data/appendixCode';
import { AMAZON_KDP_PUBLISHING_GUIDE } from '../data/appendixPublishing';
import { GLOSSARY_TERMS, MASTER_BIBLIOGRAPHY } from '../data/glossaryAndBib';

export function buildAllChaptersMarkdown(): string {
  const lines: string[] = [];

  for (const ch of ALL_CHAPTERS) {
    lines.push(`# ${ch.partLabel}`);
    lines.push('');
    lines.push(`## ${ch.title}`);
    lines.push('');
    lines.push(`*${ch.subtitle}*`);
    lines.push('');
    lines.push('### Chapter Learning Objectives');
    lines.push('');
    for (const obj of ch.learningObjectives) {
      lines.push(`* ${obj}`);
    }
    lines.push('');
    lines.push('### Everyday Analogy Introduction');
    lines.push('');
    lines.push(ch.analogyIntro);
    lines.push('');

    for (const sec of ch.sections) {
      lines.push(`### ${sec.heading}`);
      lines.push('');
      for (const sub of sec.subsections) {
        lines.push(`#### ${sub.heading}`);
        lines.push('');
        lines.push(sub.body);
        lines.push('');
      }
    }

    for (const fig of ch.graphics) {
      lines.push(`#### ${fig.caption}`);
      lines.push('');
      lines.push(`![${fig.caption}](${fig.imagePath})`);
      lines.push('');
      fig.walkthrough.forEach((step, idx) => lines.push(`${idx + 1}. ${step}`));
      lines.push('');
    }

    for (const diag of ch.diagrams) {
      lines.push(`#### ${diag.caption}`);
      lines.push('');
      lines.push('```mermaid');
      lines.push(diag.mermaid);
      lines.push('```');
      lines.push('');
      lines.push('```text');
      lines.push(diag.ascii);
      lines.push('```');
      lines.push('');
      diag.walkthrough.forEach((step, idx) => lines.push(`${idx + 1}. ${step}`));
      lines.push('');
    }

    if (ch.equations.length > 0) {
      lines.push('### Mathematical & Algorithmic Intuition');
      lines.push('');
      for (const eq of ch.equations) {
        lines.push(`#### ${eq.label}`);
        lines.push('');
        lines.push(`$$${eq.latex}$$`);
        lines.push('');
        lines.push(`**Plain-English Meaning:** ${eq.plainEnglish}`);
        lines.push('');
        eq.numericalExample.forEach((step, idx) => lines.push(`${idx + 1}. ${step}`));
        lines.push('');
      }
    }

    lines.push('### Summary of Key Research Papers');
    lines.push('');
    for (const p of ch.paperSummaries) {
      lines.push(`#### ${p.citation} — *${p.title}* (${p.venue})`);
      lines.push(`* **Problem:** ${p.problem}`);
      lines.push(`* **Method:** ${p.method}`);
      lines.push(`* **Results:** ${p.results}`);
      lines.push('');
    }

    lines.push(`### ${ch.caseStudy.title}`);
    lines.push('');
    lines.push(ch.caseStudy.narrative);
    lines.push('');

    lines.push('### Chapter Summary & Key Takeaways');
    lines.push('');
    for (const tk of ch.takeaways) {
      lines.push(`* ${tk}`);
    }
    lines.push('');

    lines.push('### Review Questions with Answers');
    lines.push('');
    for (const qa of ch.reviewQuestions) {
      lines.push(`#### Question ${qa.number}`);
      lines.push(qa.question);
      lines.push('');
      lines.push(`**Answer:** ${qa.answer}`);
      lines.push('');
    }

    lines.push(`### Chapter ${ch.chapterNumber} References`);
    lines.push('');
    ch.references.forEach((ref, idx) => lines.push(`${idx + 1}. ${ref}`));
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  return lines.join('\n');
}

export function buildBackMatterMarkdown(): string {
  const lines: string[] = [];

  lines.push('# Back Matter');
  lines.push('');
  lines.push('## Appendix A: Master Compendium of 54 Seminal Research Papers on Blockchain Anomaly Detection');
  lines.push('');
  lines.push(`### ${APPENDIX_A_BEGINNER_GUIDE.title}`);
  lines.push('');
  lines.push(APPENDIX_A_BEGINNER_GUIDE.intro);
  lines.push('');
  APPENDIX_A_BEGINNER_GUIDE.readingMethod.forEach((step, idx) => lines.push(`${idx + 1}. ${step}`));
  lines.push('');
  for (const wave of APPENDIX_A_BEGINNER_GUIDE.researchWaves) {
    lines.push(`* **${wave.wave}:** ${wave.summary}`);
  }
  lines.push('');
  lines.push('| # | Paper Title | Authors / Year | Venue | Blockchain Platform | AI / ML Technique Used | Dataset | Key Findings |');
  lines.push('| ---: | --- | --- | --- | --- | --- | --- | --- |');
  for (const p of APPENDIX_A_PAPERS) {
    lines.push(
      `| ${p.id} | ${p.title} | ${p.authorsYear} | ${p.venue} | ${p.platform} | ${p.technique} | ${p.dataset} | ${p.keyFindings} |`
    );
  }
  lines.push('');

  lines.push('## Appendix B: Beginner’s Step-by-Step Python Code Walkthrough for Detecting Anomalous Transactions on a Sample Blockchain Dataset');
  lines.push('');
  lines.push(`### ${APPENDIX_B_SETUP_GUIDE.title}`);
  lines.push('');
  for (const m of APPENDIX_B_SETUP_GUIDE.methods) {
    lines.push(`#### ${m.name}`);
    m.steps.forEach((s, idx) => lines.push(`${idx + 1}. ${s}`));
    lines.push('');
  }
  for (const step of APPENDIX_B_WALKTHROUGH_STEPS) {
    lines.push(`* **${step.step}:** ${step.explanation}`);
  }
  lines.push('');
  lines.push('```python');
  lines.push(APPENDIX_B_PYTHON_CODE);
  lines.push('```');
  lines.push('');
  lines.push('### Understanding Your Expected Terminal Output');
  lines.push('');
  lines.push(APPENDIX_B_SETUP_GUIDE.expectedOutputWalkthrough);
  lines.push('');
  lines.push('### Hands-On Student Practice Exercises');
  lines.push('');
  for (const ex of APPENDIX_B_SETUP_GUIDE.studentExercises) {
    lines.push(`* **${ex.exercise}:** ${ex.prompt}`);
  }
  lines.push('');

  lines.push(`## ${AMAZON_KDP_PUBLISHING_GUIDE.title}`);
  lines.push('');
  lines.push(`*${AMAZON_KDP_PUBLISHING_GUIDE.subtitle}*`);
  lines.push('');
  lines.push(AMAZON_KDP_PUBLISHING_GUIDE.overview);
  lines.push('');
  lines.push('| Item | Cost | Notes |');
  lines.push('| --- | --- | --- |');
  for (const row of AMAZON_KDP_PUBLISHING_GUIDE.whyZeroCostTable) {
    lines.push(`| ${row.item} | ${row.cost} | ${row.notes} |`);
  }
  lines.push('');
  for (const step of AMAZON_KDP_PUBLISHING_GUIDE.steps) {
    lines.push(`### Step ${step.stepNumber}: ${step.title} (${step.cost})`);
    lines.push('');
    lines.push(step.summary);
    lines.push('');
    for (const chk of step.checklist) {
      lines.push(`* ${chk}`);
    }
    lines.push('');
  }
  lines.push('### Amazon KDP 6" × 9" Print Specifications');
  lines.push('');
  for (const sp of AMAZON_KDP_PUBLISHING_GUIDE.kdpPrintSpecs) {
    lines.push(`* **${sp.spec}:** ${sp.value}`);
  }
  lines.push('');
  lines.push('### Ready-to-Use Amazon Listing Blurb');
  lines.push('');
  lines.push(AMAZON_KDP_PUBLISHING_GUIDE.amazonListingBlurb);
  lines.push('');
  lines.push('### Additional Zero-Cost Global Distribution Channels');
  lines.push('');
  for (const ch of AMAZON_KDP_PUBLISHING_GUIDE.additionalFreeChannels) {
    lines.push(`* **${ch.platform} (${ch.cost}):** ${ch.benefit}`);
  }
  lines.push('');

  lines.push('## Comprehensive Glossary of Terms (A to Z)');
  lines.push('');
  let currentLetter = '';
  for (const item of GLOSSARY_TERMS) {
    if (item.letter !== currentLetter) {
      currentLetter = item.letter;
      lines.push(`### ${currentLetter}`);
      lines.push('');
    }
    lines.push(`#### ${item.term}`);
    lines.push(item.definition);
    lines.push('');
  }

  lines.push('## Master Bibliography');
  lines.push('');
  MASTER_BIBLIOGRAPHY.forEach((entry, idx) => {
    lines.push(`${idx + 1}. ${entry}`);
  });
  lines.push('');

  return lines.join('\n');
}

export function buildFullManuscriptMarkdown(): string {
  return [
    FRONT_MATTER_MARKDOWN,
    '\n---\n',
    buildAllChaptersMarkdown(),
    buildBackMatterMarkdown(),
  ].join('\n');
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  triggerBlobDownload(filename, blob);
}

export function triggerBlobDownload(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
