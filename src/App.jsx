import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import QuizPage from './pages/QuizPage'
import QuizResult from './components/quiz/QuizResult'
import NotFound from './pages/NotFound'
import PageLoader from './components/ui/PageLoader'

// These pages load on demand, so the home page and quizzes stay small and fast on phones
const AdviceList = lazy(() => import('./pages/AdviceList'))
const Article = lazy(() => import('./pages/Article'))
const DateIdeas = lazy(() => import('./pages/DateIdeas'))
const Links = lazy(() => import('./pages/Links'))
import { quizzes } from './data/quizzes'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />

          {/* Every quiz in src/data/quizzes gets its own page + shareable result page */}
          {quizzes.map((quiz) => [
            <Route key={quiz.id} path={quiz.path} element={<QuizPage key={quiz.id} quiz={quiz} />} />,
            <Route key={`${quiz.id}-result`} path={`${quiz.path}/result/:resultKey`} element={<QuizResult key={`${quiz.id}-result`} quiz={quiz} />} />,
          ])}

          <Route path="/date-ideas" element={<DateIdeas />} />
          <Route path="/advice" element={<AdviceList />} />
          <Route path="/advice/:slug" element={<Article />} />

          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Link-in-bio page: no header/footer */}
        <Route path="/links" element={<Suspense fallback={<PageLoader />}><Links /></Suspense>} />
      </Routes>
    </BrowserRouter>
  )
}
