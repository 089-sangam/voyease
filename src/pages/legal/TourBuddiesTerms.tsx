import LegalPage from '../LegalPage'

export default function TourBuddiesTerms() {
  return (
    <LegalPage
      title="Tour Buddies Terms and Conditions"
      path="/tour-buddies-terms"
      sections={[
        { heading: 'Tour Buddy Program', content: 'Tour Buddies are local companions who assist travelers with navigation, cultural insights, and on-ground support during VoyEase tours.' },
        { heading: 'Eligibility', content: 'Applicants must be 18+, familiar with local areas, and pass VoyEase background verification. Active buddies must maintain minimum rating standards.' },
        { heading: 'Compensation', content: 'Tour Buddy earnings depend on tour type, duration, and customer ratings. Payment schedules are communicated upon onboarding.' },
        { heading: 'Contact', content: 'For Tour Buddy program inquiries, contact hello@voyease.com.' },
      ]}
    />
  )
}
