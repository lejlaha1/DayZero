import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Progress from './pages/Progress.jsx'
import Cravings from './pages/Cravings.jsx'
import ExperienceRoom from './pages/ExperienceRoom.jsx'
import Support from './pages/Support.jsx'
import QuietRoom from './pages/QuietRoom.jsx'
import Account from './pages/Account.jsx'
import Community from './pages/Community.jsx'
import CommunityPost from './pages/CommunityPost.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import NotFound from './pages/NotFound.jsx'
import { useAuth } from './auth/useAuth.js'

// App is the main layout: the Navbar and Footer are always visible,
// and the middle part changes depending on the current URL.
function App() {
  // The home page has a full-width photo with the menu floating on top of it.
  const isHome = useLocation().pathname === '/'
  // When logging in or out replaces the saved data, pages start fresh and re-read it.
  const { dataVersion } = useAuth()

  return (
    <div className="app">
      <Navbar overlay={isHome} />

      <main className={isHome ? 'content content--full' : 'content'}>
        <Routes key={dataVersion}>
          <Route path="/" element={<Home />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/cravings" element={<Cravings />} />
          <Route path="/experience-room" element={<ExperienceRoom />} />
          <Route path="/quiet-room" element={<QuietRoom />} />
          <Route path="/support" element={<Support />} />
          <Route path="/community" element={<Community />} />
          <Route path="/community/:postId" element={<CommunityPost />} />
          <Route path="/account" element={<Account />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
