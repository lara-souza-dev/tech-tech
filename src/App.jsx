import './App.css'
import Header from './Header'
import Footer from './Footer'

function App() {

  return (
    <>
      <Header/>
      <main style={{backgroundColor:'white', height: '500px'}}>
        <div id='hero'>
        </div>
        <div id='about'></div>
        <div id='benefits'></div>
        <div id='clients'></div>
        <div id='finalCall'></div>
      </main>
      <Footer/>
    </>
  )
}

export default App
