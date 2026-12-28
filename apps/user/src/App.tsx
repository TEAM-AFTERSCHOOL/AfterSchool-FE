import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { MainPage } from './page/MainPage'
import { SurveyPage } from './page/SurveyPage'
import { ROUTES } from './shared/router/routes'

const router = createBrowserRouter([
  { path: ROUTES.main, element: <MainPage /> },
  { path: ROUTES.survey, element: <SurveyPage /> },
  { path: '*', element: <Navigate to={ROUTES.main} replace /> },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
