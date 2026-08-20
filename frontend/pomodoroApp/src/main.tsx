import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import LandingPage from './pages/LandingPage.tsx'
import SignInPage from './pages/SignInPage.tsx'
import NotFound from './pages/NotFound.tsx'
import RegisterPage from './pages/RegisterPage.tsx'
import MainPomodoroTimer from './pages/MainPomodoroTimer.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
    errorElement: <NotFound />,
  },
  {
    path: "/Sign-In",
    element: <SignInPage />,
    errorElement: <NotFound />,
  },
  {
    path: "/Register",
    element: <RegisterPage />,
    errorElement: <NotFound />,
  },
  {
    path: "/Main",
    element: <MainPomodoroTimer/>,
    errorElement: <NotFound />,
  },
]);



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
