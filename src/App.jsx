import './App.css'
import Header from './header/Header'
import HeroSection from './hero/HeroSection'
import AboutSection from './about/AboutSection'
import Footer from './footer/Footer'

function App() {

  return (
    <>
      <Header/>
      <main>
        <HeroSection/>
        <AboutSection/>
        <div style={{backgroundColor:'white' , height:'300px'}}></div>
        <div id='benefits'></div>
        <div id='clients'></div>
        <div id='finalCall'></div>
      </main>
      <Footer/>
    </>
  )
}

export default App
