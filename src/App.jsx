import Navbar from './components/Navbar'
import ApiData from './components/Api'
import Cart from './components/Cart'
import { Routes, Route } from 'react-router-dom'
import ApiDetail from './components/ApiDetail'
import Profile from './components/Profile'


function App() {


  
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<ApiData />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ApiDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      
      
      
    </>
  )
}

export default App
