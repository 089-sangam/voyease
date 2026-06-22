import SEO from '../components/SEO'
import ComingSoon from '../components/shared/ComingSoon'

export default function AskAITourGuide() {
  return (
    <>
      <SEO
        title="Ask AI Tour Guide"
        path="/ask-ai-tour-guide"
        description="VOYEASE AI Tour Guide — coming soon. Get AI-powered trip planning, place suggestions, shop recommendations, and personalized experiences."
      />
      <ComingSoon
        icon="🤖"
        title="Ask AI Tour Guide"
        description="Your personal AI assistant for trip planning — suggests places, shops, and unique experiences tailored to your interests."
        features={[
          'Chat with an AI travel expert 24/7',
          'Get personalized place and shop recommendations',
          'Discover hidden gems and local experiences',
          'Plan entire itineraries through conversation',
        ]}
      />
    </>
  )
}
