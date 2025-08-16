import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import {BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import LandingPage from './pages/LandingPage.tsx'
import SignInPage from './pages/SignInPage.tsx'
import MainPomodoroTimer from './pages/MainPomodoroTimer.tsx'

function App() {

  return (
    <>
      <Router>
      </Router>
      <LandingPage />
      <SignInPage />
      <MainPomodoroTimer />
    </>
  );
}

export default App
