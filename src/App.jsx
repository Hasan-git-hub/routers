import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ErorPage from './pages/ErorPage'
import './App.css'

const App = () => {
  return (
    <div className='app-shell'>
      <Header />
      <Navbar />
      <main className='page-wrapper'>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='*' element={<ErorPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
