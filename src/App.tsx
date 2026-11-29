import Navigation from './components/utils/Navigation'
import Footer from './components/utils/Footer'
import ScrollManager from './components/utils/ScrollManager'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <>
      <ScrollManager />
      <Navigation />
      <AppRoutes />
      <Footer />
    </>
  )
}

export default App
