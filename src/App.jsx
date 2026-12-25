import { BrowserRouter } from "react-router-dom";

import { About, Contact, Experience, Hero, Navbar, Tech, Works, StarsCanvas } from "./components";
import AvatarCanvas from "./components/canvas/avatar";
import useScrollStory from "./utils/useScrollStory";

// App is the main layout of the portfolio.
// It decides the order in which every section appears on the page.
const App = () => {
  useScrollStory();

  return (
    // BrowserRouter allows navigation-related components like Link to work.
    <BrowserRouter>
      {/* Main page background and stacking context for the whole website. */}
      <div className='relative z-0 bg-primary'>
        <div id='scroll-progress' aria-hidden='true' />
        <div className='story-avatar' aria-hidden='true'>
          <AvatarCanvas />
        </div>
        <div className='space-through-skills'>
          <Navbar />
          <div className='hero-about-story'>
            <Hero />
            <About />
          </div>
          <Experience />
          <Tech />
        </div>

        {/* These are the main portfolio sections shown one after another. */}
        <Works />

        {/* Contact has the animated stars behind it. */}
        <div className='relative z-0'>
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
