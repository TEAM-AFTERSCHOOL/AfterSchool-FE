import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { MainPage } from './page/MainPage'
import { SurveyPage } from './page/SurveyPage'
import { ROUTES } from './shared/router/routes'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.main} element={<MainPage />} />
        <Route path={ROUTES.survey} element={<SurveyPage />} />
        <Route path="*" element={<Navigate to={ROUTES.main} replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
