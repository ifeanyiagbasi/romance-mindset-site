import Seo from '../components/Seo'
import QuizEngine from '../components/quiz/QuizEngine'

export default function QuizPage({ quiz }) {
  return (
    <>
      <Seo title={quiz.seo.title} description={quiz.seo.description} />
      <QuizEngine quiz={quiz} />
    </>
  )
}
