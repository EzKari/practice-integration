import { Route, Routes } from 'react-router'
import './App.css'
import Layout from './components/layout/Layout'
import Home from './pages/page/Home'
import Product from './pages/page/Product'


function App() {

  return (
    <>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Product />} />
    </Routes>
      
    </>
  )
}

export default App
