import SEO from '../components/SEO'
import ComingSoon from '../components/shared/ComingSoon'

export default function VirtualAITour() {
  return (
    <>
      <SEO
        title="Virtual Guided AI Tour"
        path="/virtual-ai-tour"
        description="VOYEASE Virtual AI Tour — coming soon. Explore destinations in 360° with interactive AI-guided tours from home."
      />
      <ComingSoon
        icon="🥽"
        title="Virtual Guided AI Tour"
        description="Explore the world from home with immersive 360° video tours and an interactive AI guide that answers your questions in real time."
        features={[
          '360° video-based city explorations',
          'Interactive AI guide with Q&A support',
          'Animated, immersive travel experiences',
          'Preview destinations before you book',
        ]}
      />
    </>
  )
}
