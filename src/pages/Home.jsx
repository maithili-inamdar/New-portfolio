import Hero from '../components/home/Hero.jsx'
import SelectedWork from '../components/home/SelectedWork.jsx'
import PersonalGallery from '../components/home/PersonalGallery.jsx'

function Home() {
  return (
    <main className="page page-home">
      <Hero />
      <SelectedWork />
      <PersonalGallery />
      {/* TODO: About, Experience, Contact sections */}
    </main>
  )
}

export default Home
