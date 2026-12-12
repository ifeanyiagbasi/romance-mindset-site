// ─────────────────────────────────────────────────────────────
//  QUIZ REGISTRY
//  To add a new quiz: copy an existing quiz file, edit it, then import it and add
//  it to the list below. The site creates its pages automatically:
//    <path>                 → the quiz
//    <path>/result/<key>    → a shareable result page
// ─────────────────────────────────────────────────────────────
import loveLanguage from './loveLanguage.js'
import textingTooMuch from './textingTooMuch.js'

export const quizzes = [loveLanguage, textingTooMuch]

export const getQuiz = (id) => quizzes.find((q) => q.id === id)
