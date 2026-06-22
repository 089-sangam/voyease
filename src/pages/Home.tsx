import SEO from '../components/SEO'
import Hero from '../components/home/Hero'
import About from '../components/home/About'
import Services from '../components/home/Services'
import BookPreview from '../components/home/BookPreview'
import Destinations from '../components/home/Destinations'
import Testimonials from '../components/home/Testimonials'
import Trust from '../components/home/Trust'
import FAQ from '../components/home/FAQ'
import Reviews from '../components/home/Reviews'
import CTA from '../components/shared/CTA'

export default function Home() {
  return (
    <>
      <SEO
        path="/"
        description="VOYEASE — AI-powered travel platform for guided city tours, custom itineraries, hotel & cab bookings, and virtual VR tours. Book your next adventure."
        keywords="AI travel planning, guided tours India, custom itineraries, hotel booking, virtual tours, VOYEASE"
      />
      <Hero />
      <About />
      <Services />
      <BookPreview />
      <Destinations />
      <Testimonials />
      <Trust />
      <FAQ />
      <Reviews />
      <CTA />
    </>
  )
}
