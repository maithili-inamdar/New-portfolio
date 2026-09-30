import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import PageTransition from './components/PageTransition.jsx'
import GridBackground from './components/GridBackground.jsx'
import ScrollBlur from './components/ScrollBlur.jsx'
import ContextualCursor from './components/ContextualCursor.jsx'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Resume from './pages/Resume.jsx'
import DesignSystemPreview from './design-system/DesignSystemPreview.jsx'
import Envera from './projects/ProjectOne.jsx'
import ClubCore from './projects/ProjectTwo.jsx'
import VirtualTryOn from './projects/ProjectThree.jsx'
import ValetLoop from './projects/ValetLoop.jsx'

function App() {
  return (
    <BrowserRouter>
      <GridBackground />
      <ContextualCursor />
      <Routes>
        {/* Internal-only: component-library review, not linked from the site nav */}
        <Route path="/design-system" element={<DesignSystemPreview />} />
        <Route
          path="*"
          element={
            <>
              <ScrollBlur />
              <Navbar />
              <PageTransition>
                {(location) => (
                  <Routes location={location}>
                    <Route path="/" element={<Home />} />
                    <Route path="/work" element={<Work />} />
                    <Route path="/work/envera" element={<Envera />} />
                    <Route path="/work/clubcore" element={<ClubCore />} />
                    <Route path="/work/virtual-try-on" element={<VirtualTryOn />} />
                    <Route path="/work/valet-loop" element={<ValetLoop />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/resume" element={<Resume />} />
                  </Routes>
                )}
              </PageTransition>
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
