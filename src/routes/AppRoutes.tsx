import { Component } from 'react'
import type { ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Army from '../pages/Army'
import Structures from '../pages/Structures'
import Guides from '../pages/Guides'
import About from '../pages/About'
import Credits from '../pages/Credits'
import ErrorPage from '../components/utils/ErrorPage'

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <ErrorPage code={500} /> : this.props.children
  }
}

export default function AppRoutes() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/army" element={<Army />} />
        <Route path="/structures" element={<Structures />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/about" element={<About />} />
        <Route path="/credits" element={<Credits />} />
        

      
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/explore" element={<Navigate to="/army" replace />} />
        <Route path="/terms" element={<Navigate to="/about#terms" replace />} />
        <Route path="/privacy" element={<Navigate to="/about#privacy" replace />} />

        <Route path="/403" element={<ErrorPage code={403} />} />
        <Route path="/500" element={<ErrorPage code={500} />} />
        <Route path="/503" element={<ErrorPage code={503} />} />
        <Route path="*" element={<ErrorPage code={404} />} />
      </Routes>
    </ErrorBoundary>
  )
}