import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { OrganizationsPage } from '@/pages/OrganizationsPage'
import { OrganizationDetailPage } from '@/pages/OrganizationDetailPage'
import { BookingPage } from '@/pages/BookingPage'
import { TrackingPage } from '@/pages/TrackingPage'
import { MyQueuePage } from '@/pages/MyQueuePage'
import { HowItWorksPage } from '@/pages/HowItWorksPage'
import { HelpPage } from '@/pages/HelpPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/organizations" element={<OrganizationsPage />} />
          <Route path="/organizations/:slug" element={<OrganizationDetailPage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/track/:token" element={<TrackingPage />} />
          <Route path="/my-queue" element={<MyQueuePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
