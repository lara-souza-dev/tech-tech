import './App.css'
import Header from './header/Header'
import HeroSection from './hero/HeroSection'
import AboutSection from './about/AboutSection'
import BenefitsSection from './benefits/BenefitsSection'
import ClientsSection from './clients/ClientsSection'
import FinalCall from './final-call/FinalCall'
import Footer from './footer/Footer'

function App() {

  return (
    <>
      <Header/>
      <main>
        <HeroSection/>
        <AboutSection/>
        <BenefitsSection/>
        <ClientsSection/>
        <FinalCall/>
      </main>
      <Footer/>
    </>
  )
}

export default App
