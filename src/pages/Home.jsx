import Hero from '../components/home/Hero.jsx'
import SelectedWork from '../components/home/SelectedWork.jsx'
import Experience from '../components/home/Experience.jsx'
import Process from '../components/home/Process.jsx'
import PersonalGallery from '../components/home/PersonalGallery.jsx'
import AboutMe from '../components/home/AboutMe.jsx'
import Footer from '../components/Footer.jsx'

function Home() {
  return (
    <>
      <main className="page page-home">
        <Hero />
        <SelectedWork />
        <Experience />
        <Process />
        <PersonalGallery />
        <AboutMe />
      </main>
      {/* The footer lives on the home page only. */}
      <Footer />
    </>
  )
}

export default Home
