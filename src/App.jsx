import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Footer from './Components/Footer/Footer'
import Nav from './Components/Nav/Nav'
import Index from './Pages/Index'
import About from './Pages/About'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import BlogDetail from './Pages/BlogDetail'

function App() {

  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path='/' element={<Index />} />
          <Route path='/About' element={<About />} />
          <Route path='/Blog' element={<Blog />} />
          <Route path='/Blog/:id' element={<BlogDetail />} />
          <Route path='/Contact' element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
