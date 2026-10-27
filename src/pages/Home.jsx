import Hero from '../components/home/Hero.jsx'
import SelectedWork from '../components/home/SelectedWork.jsx'
import Experience from '../components/home/Experience.jsx'
import Process from '../components/home/Process.jsx'
import PersonalGallery from '../components/home/PersonalGallery.jsx'

function Home() {
  return (
    <main className="page page-home">
      <Hero />
      <SelectedWork />
      <Experience />
      <Process />
      <PersonalGallery />
      {/* TODO: About, Contact sections */}
    </main>
  )
}

export default Home
