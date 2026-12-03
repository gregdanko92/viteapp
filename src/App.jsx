import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import Secret from './components/Secret'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/secret' element={<Secret />} />
        {/* Old routes from the previous version of the site */}
        <Route path='/about' element={<Navigate to='/#about' replace />} />
        <Route path='/work_experience' element={<Navigate to='/#experience' replace />} />
        <Route path='/resume' element={<Navigate to='/#experience' replace />} />
        <Route path='/pdf_resume' element={<Navigate to='/#experience' replace />} />
        <Route path='/contact' element={<Navigate to='/#contact' replace />} />
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
