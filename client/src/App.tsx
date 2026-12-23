import { Hero } from './components/home/Hero.tsx'
import { HowItWorks } from './components/home/HowItWorks.tsx'
import { TrustIndicators } from './components/home/TrustIndicators.tsx'

/** Homepage. Sections are added here as they are built. */
function App() {
  return (
    <main>
      <Hero />
      <TrustIndicators />
      <HowItWorks />
    </main>
  )
}

export default App
