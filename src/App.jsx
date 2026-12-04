import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar.jsx'
import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import JoystickCursor from './components/JoystickCursor/JoystickCursor.jsx'
import Manifesto from './components/Sections/Manifesto.jsx'
import Aisles from './components/Sections/Aisles.jsx'
import Picks from './components/Sections/Picks.jsx'
import Spotlight from './components/Sections/Spotlight.jsx'
import Perks from './components/Sections/Perks.jsx'
import Offer from './components/Sections/Offer.jsx'
import Testimonials from './components/Sections/Testimonials.jsx'
import Footer from './components/Footer/Footer.jsx'

export default function App() {
  return (
    <>
      <JoystickCursor />

      {/* First screen: announcement, header, then the hero (copy, ring, category row) */}
      <div className="first-screen">
        <AnnouncementBar />
        <Header />
        <Hero />
      </div>

      <Manifesto />
      <Aisles />
      <Picks />
      <Spotlight />
      <Offer />
      <Perks />
      <Testimonials />
      <Footer />
    </>
  )
}
