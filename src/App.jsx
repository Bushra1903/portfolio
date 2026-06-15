import { BrowserRouter } from "react-router-dom";
import {
  Navbar, Hero, About, Tech,
  Experience, Works, Feedbacks, Contact,
} from "./components/sections";
import { StarsCanvas } from "./components/canvas";

const App = () => (
  <BrowserRouter>
    <div className="relative z-0">
      {/* Hero */}
      <div>
        <Navbar />
        <Hero />
      </div>

      {/* Main sections */}
      <div>
        <About />
        <Works />
        <Experience />
        <Tech />
        <Feedbacks />
      </div>

      {/* Contact + stars */}
      <div className="relative z-0">
        <Contact />
        <StarsCanvas />
      </div>
    </div>
  </BrowserRouter>
);

export default App;