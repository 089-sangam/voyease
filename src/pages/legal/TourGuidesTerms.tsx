import LegalPage from '../LegalPage'

export default function TourGuidesTerms() {
  return (
    <LegalPage
      title="Tour Guides Terms and Conditions"
      path="/tour-guides-terms"
      sections={[
        { heading: 'Guide Registration', content: 'Tour guides partnering with VoyEase must provide valid credentials, language proficiency proof, and undergo our quality verification process.' },
        { heading: 'Conduct & Standards', content: 'Guides must maintain professional conduct, punctuality, and accurate information delivery. VoyEase reserves the right to suspend guides who violate quality standards.' },
        { heading: 'Payments', content: 'Guide payments are processed as per agreed commission structure after successful tour completion and customer feedback review.' },
        { heading: 'Contact', content: 'For guide partnership inquiries, contact hello@voyease.com.' },
      ]}
    />
  )
}
