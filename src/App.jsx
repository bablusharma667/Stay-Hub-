import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import ExplorePage from './pages/ExplorePage.jsx'
import HourlyStaysPage from './pages/HourlyStaysPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/hotels" element={<ExplorePage presetType="Hotels" />} />
      <Route path="/private-rooms" element={<ExplorePage presetType="Private Rooms" />} />
      <Route path="/monthly-rentals" element={<ExplorePage presetStay="Monthly" />} />
      <Route path="/pg" element={<ExplorePage presetType="PG / Hostels" />} />
      <Route path="/luxury-stays" element={<ExplorePage presetType="Resorts" />} />
      <Route path="/hourly-stays" element={<HourlyStaysPage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
