import LegalPage from '../LegalPage'

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      sections={[
        { heading: 'Information We Collect', content: 'We collect information you provide when booking trips, contacting us, or using our website — including name, phone number, travel preferences, and payment-related details when applicable.' },
        { heading: 'How We Use Your Data', content: 'Your data is used to process bookings, communicate itineraries, improve our AI-powered recommendations, and provide customer support. We do not sell personal data to third parties.' },
        { heading: 'Data Security', content: 'We implement industry-standard security measures to protect your information. However, no method of transmission over the internet is 100% secure.' },
        { heading: 'Contact', content: 'For privacy-related questions, contact us at hello@voyease.com.' },
      ]}
    />
  )
}
