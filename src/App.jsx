import Contact from "./components/Contact"
import Detail from "./components/Detail"
import Footer from "./components/Footer"
import Home from "./components/Home"
import MadeInINDIA from "./components/MadeInINDIA"
import MidSection from "./components/MidSection"
import Navbar from "./components/Navbar"
import ProductSection from "./components/ProductSection"

function App() {

  return (
          <>
            <div className="fixed top-0 w-full z-50">
              <Navbar />
            </div>
            <div className="pt-16">
              <Home />
              <MidSection />
              <ProductSection />
              <Detail />
              <MadeInINDIA />
              <Contact />
              <Footer />
            </div>
          </>
        )
      }

export default App
