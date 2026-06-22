import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import BookTrip from './pages/BookTrip'
import Packages from './pages/Packages'
import BookByCall from './pages/BookByCall'
import Blogs from './pages/Blogs'
import Contact from './pages/Contact'
import Explore from './pages/Explore'
import AskAITourGuide from './pages/AskAITourGuide'
import VirtualAITour from './pages/VirtualAITour'
import PrivacyPolicy from './pages/legal/PrivacyPolicy'
import CustomersTerms from './pages/legal/CustomersTerms'
import TourGuidesTerms from './pages/legal/TourGuidesTerms'
import TourBuddiesTerms from './pages/legal/TourBuddiesTerms'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="book-trip" element={<BookTrip />} />
        <Route path="packages" element={<Packages />} />
        <Route path="book-by-call" element={<BookByCall />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="contact" element={<Contact />} />
        <Route path="explore" element={<Explore />} />
        <Route path="ask-ai-tour-guide" element={<AskAITourGuide />} />
        <Route path="virtual-ai-tour" element={<VirtualAITour />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="customers-terms" element={<CustomersTerms />} />
        <Route path="tour-guides-terms" element={<TourGuidesTerms />} />
        <Route path="tour-buddies-terms" element={<TourBuddiesTerms />} />
      </Route>
    </Routes>
  )
}
