import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProductPage from './product/ProductPage'
import Home from './Home'

function App() {

  return (
      <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/productpage' element={<ProductPage/>}/>
            <Route path='*' element={<h1>NOT FOUND</h1>}/>
        </Routes>
      </BrowserRouter>
  )
}

export default App
