import LegalPage from '../LegalPage'

export default function CustomersTerms() {
  return (
    <LegalPage
      title="Customers Terms and Conditions"
      path="/customers-terms"
      sections={[
        { heading: 'Bookings & Payments', content: 'All bookings are subject to availability and confirmation by VoyEase travel planners. Prices shown are estimates and may vary based on season, group size, and custom requirements.' },
        { heading: 'Cancellations & Refunds', content: 'Cancellation policies vary by package. Please refer to your confirmed itinerary for specific refund terms.' },
        { heading: 'Customer Responsibilities', content: 'Customers must provide accurate information, carry valid ID, and follow guide instructions during tours.' },
        { heading: 'Contact', content: 'For questions, contact hello@voyease.com or call +91 98765 43210.' },
      ]}
    />
  )
}
