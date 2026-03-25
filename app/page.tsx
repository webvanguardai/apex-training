import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Services from './components/Services'
import Transformations from './components/Transformations'
import Locations from './components/Locations'
import Booking from './components/Booking'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Transformations />
      <Locations />
      <Booking />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
