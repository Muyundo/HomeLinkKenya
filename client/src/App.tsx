import { CleanerRecruitment } from './components/home/CleanerRecruitment.tsx'
import { Hero } from './components/home/Hero.tsx'
import { HowItWorks } from './components/home/HowItWorks.tsx'
import { TrustIndicators } from './components/home/TrustIndicators.tsx'
import { Footer } from './components/layout/Footer.tsx'

/** Homepage. Sections are added here as they are built. */
function App() {
  return (
    <>
      <main>
        <Hero />
        <TrustIndicators />
        <HowItWorks />
        <CleanerRecruitment />
      </main>
      {/* Outside <main> so it is exposed as the page's footer landmark. */}
      <Footer />
    </>
  )
}

export default App
