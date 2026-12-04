import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar.jsx'
import Header from './components/Header/Header.jsx'
import CategoryNav from './components/CategoryNav/CategoryNav.jsx'
import ScrollIndicator from './components/CategoryNav/ScrollIndicator.jsx'
import Hero from './components/Hero/Hero.jsx'
import JoystickCursor from './components/JoystickCursor/JoystickCursor.jsx'

export default function App() {
  return (
    <>
      <JoystickCursor />

      <div className="first-screen">
        <AnnouncementBar />
        <Header />
        <CategoryNav />
        <Hero />
        <ScrollIndicator />
      </div>

      {/* Later sections go below, one component each. */}
    </>
  )
}
