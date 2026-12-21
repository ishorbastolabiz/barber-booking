import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import BookingsProvider from './context/BookingsProvider.jsx'
import AdminPage from './pages/AdminPage.jsx'
import BookingPage from './pages/BookingPage.jsx'

function App() {
  // Fake login: kept here so the owner stays logged in when moving between pages.
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <BrowserRouter>
      <BookingsProvider>
        <Header />
        <main className="container">
          <Routes>
            <Route path="/" element={<BookingPage />} />
            <Route
              path="/admin"
              element={
                <AdminPage
                  isLoggedIn={isLoggedIn}
                  onLogin={() => setIsLoggedIn(true)}
                  onLogout={() => setIsLoggedIn(false)}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </BookingsProvider>
    </BrowserRouter>
  )
}

export default App
