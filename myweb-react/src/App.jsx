import HeaderComponent from './components/HeaderComponent'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import ContactPage from './pages/ContactPage'
import './App.css'

function App() {
  return (
    <>
      <HeaderComponent />
      <main>
        <HomePage />
        <AboutPage />
        <ProjectsPage />
        <ContactPage />
      </main>
      <footer className="site-footer">
        <a className="footer-brand" href="#home">c<span>.</span></a>
        <p>Diseñado y construido con curiosidad.</p>
        <a href="#home" className="back-to-top">Volver arriba ↑</a>
      </footer>
    </>
  )
}

export default App
