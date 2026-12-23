// Puts Russian in place of the Latin slot at build time. Source files in the repo stay unchanged.
import { appendFileSync, existsSync } from 'node:fs';

function patch(file, imports, code) {
  if (!existsSync(file)) throw new Error('Нет файла: ' + file);
  for (const [, from] of imports) {
    const dep = 'src/i18n/' + from;
    if (!existsSync(dep)) throw new Error('Не загружен файл: ' + dep);
  }
  const head = imports.map(([names, from]) => `import { ${names} } from '${file.startsWith('src/content') ? '../i18n/' : './'}${from}';`);
  appendFileSync(file, '\n' + [...head, ...code].join('\n') + '\n');
}

patch('src/i18n/lang.ts', [], [`(LANG_NATIVE as any).la = 'Русский';`]);
patch('src/i18n/index.ts', [['ru', 'ru.ts']], [`(MESSAGES as any).la = ru;`]);
patch('src/i18n/interface.ts', [], [`for (const v of Object.values(text) as any[]) v[4] = v[5] ?? v[4];`]);
patch('src/i18n/tour.ts', [['TOUR_RU', 'tourRu.ts']], [`(TOUR_TEXT as any).la = TOUR_RU;`]);
patch('src/i18n/quiz.ts', [['QUIZ_HINTS_RU', 'quizRu.ts']], [`(QUIZ_HINTS as any).la = QUIZ_HINTS_RU;`]);
patch('src/i18n/study.ts', [['STUDY_TEXT_RU, SINUS_NOTE_RU', 'studyRu.ts']], [`(STUDY_TEXT as any).la = STUDY_TEXT_RU;`, `(SINUS_NOTE as any).la = SINUS_NOTE_RU;`]);
patch('src/i18n/exploration.ts', [['EXPLORATION_RU', 'explorationRu.ts']], [`for (const [k, v] of Object.entries(EXPLORATION_RU)) (text as any)[k][4] = v;`]);
patch('src/i18n/feedback.ts', [['FEEDBACK_TEXT_RU', 'feedbackRu.ts']], [`(FEEDBACK_TEXT as any).la = FEEDBACK_TEXT_RU;`]);
patch('src/i18n/development.ts', [['DEVELOPMENT_TEXT_RU', 'developmentRu.ts']], [`(DEVELOPMENT_TEXT as any).la = DEVELOPMENT_TEXT_RU;`]);
patch('src/i18n/contact.ts', [['CONTACT_TEXT_RU', 'contactRu.ts']], [`(CONTACT_TEXT as any).la = CONTACT_TEXT_RU;`]);
patch('src/i18n/anatomy.ts',
  [['TYPE_NAMES_RU, TYPE_PLURALS_RU, PART_NAMES_RU, PART_SHORT_RU, SIDE_WORD_RU, EXACT_RU, SIDED_RU', 'anatomyRu.ts'], ['FEEDBACK_NAMES_RU', 'feedbackNamesRu.ts']],
  [
    `(TYPE_NAMES as any).la = TYPE_NAMES_RU;`,
    `(TYPE_PLURALS as any).la = TYPE_PLURALS_RU;`,
    `(PART_NAMES as any).la = PART_NAMES_RU;`,
    `(PART_SHORT as any).la = PART_SHORT_RU;`,
    `Object.assign(LA_ARCH, { maxillary: 'верхний', mandibular: 'нижний' });`,
    `Object.assign(LA_SIDE, { right: 'правый', left: 'левый' });`,
    `(SIDE_WORD as any).right.la = SIDE_WORD_RU.right;`,
    `(SIDE_WORD as any).left.la = SIDE_WORD_RU.left;`,
    `for (const [k, v] of Object.entries(EXACT_RU)) if ((EXACT as any)[k]) (EXACT as any)[k].la = v;`,
    `for (const [k, v] of Object.entries({ ...SIDED_RU, ...FEEDBACK_NAMES_RU })) if ((SIDED as any)[k]) (SIDED as any)[k].la = v;`,
  ]);
patch('src/content/content.ts', [], [
  `(CONTENT as any).la = CONTENT.en;`,
  `(FACT_LABELS as any).la = { roots: 'Типичное число корней', canals: 'Типичное число каналов', eruption: 'Типичные сроки прорезывания' };`,
]);
console.log('Русский язык подключён');
