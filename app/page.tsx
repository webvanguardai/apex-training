import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Method from './components/Method'
import Services from './components/Services'
import Results from './components/Results'
import Book from './components/Book'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <Ticker />
      <Method />
      <Services />
      <Results />
      <Book />
      <Footer />
    </main>
  )
}
