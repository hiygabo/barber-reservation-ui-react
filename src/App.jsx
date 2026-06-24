import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WelcomePage from './pages/user/WelcomePage'
import ServicesPage from './pages/user/ServicesPage'
import ReservationForm from './pages/user/ReservationForm'
import ListReservations from './pages/admin/ListReservations'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="reserve" element={<ReservationForm />} />
        <Route path="listReservations" element={<ListReservations />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
