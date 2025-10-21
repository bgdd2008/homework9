import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Hobby from './pages/Hobby'
import Header from './components/Header'
import UserDetail from './pages/UserDetail'

function App() {

  return (
   <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/hobby' element={<Hobby />} />
        <Route path='/hobby/:id' element={<UserDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
