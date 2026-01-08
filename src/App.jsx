import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProductPage from './product/ProductPage'
import Home from './Home'
import ScrollToTop from './ScrollToTop'

function App() {

  return (
      <BrowserRouter>
      <ScrollToTop/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/productpage' element={<ProductPage/>}/>
            <Route path='*' element={<h1>NOT FOUND</h1>}/>
        </Routes>
      </BrowserRouter>
  )
}

export default App
