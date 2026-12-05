import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Splash from './components/Splash'
import Home from './pages/Home'
import QuizService from './pages/QuizService'
import OmOss from './pages/OmOss'
import Kontakt from './pages/Kontakt'
import Integritetspolicy from './pages/Integritetspolicy'

const CategorySelect = lazy(() => import('./pages/CategorySelect'))
const GameLauncher = lazy(() => import('./pages/GameLauncher'))

function App() {
  return (
    <>
      <Splash />
      <Navbar />
      <Suspense fallback={<main className="page-loading" />}>
        <Routes>
          <Route path="/"                          element={<Home />} />
          <Route path="/eget"                      element={<QuizService />} />
          <Route path="/quiz/:category"            element={<CategorySelect />} />
          <Route path="/quiz/:category/:packId"    element={<GameLauncher />} />
          <Route path="/om-oss"                    element={<OmOss />} />
          <Route path="/kontakt"                   element={<Kontakt />} />
          <Route path="/integritetspolicy"         element={<Integritetspolicy />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
