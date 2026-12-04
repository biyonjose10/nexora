import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar.jsx'
import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import JoystickCursor from './components/JoystickCursor/JoystickCursor.jsx'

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

      {/* Later sections go below, one component each. */}
    </>
  )
}
