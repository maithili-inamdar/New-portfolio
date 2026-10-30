import Hero from '../components/home/Hero.jsx'
import SelectedWork from '../components/home/SelectedWork.jsx'
import Experience from '../components/home/Experience.jsx'
import Approach from '../components/home/Approach.jsx'
import PersonalGallery from '../components/home/PersonalGallery.jsx'
import Footer from '../components/Footer.jsx'

function Home() {
  return (
    <>
      <main className="page page-home">
        <Hero />
        <SelectedWork />
        <Experience />
        <Approach />
        <PersonalGallery />
      </main>
      {/* The footer (about blurb + contact) lives on the home page only. */}
      <Footer />
    </>
  )
}

export default Home
