import { MotionConfig } from 'motion/react'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Philosophy } from './components/Philosophy'
import { SignatureMenu } from './components/SignatureMenu'
import { SpaceBetweenSips } from './components/SpaceBetweenSips'
import { VisitUs } from './components/VisitUs'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-cream text-espresso">
        <Navbar />
        <main>
          <Hero />
          <Philosophy />
          <SignatureMenu />
          <SpaceBetweenSips />
          <VisitUs />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
