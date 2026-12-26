import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { BrowserRouter } from "react-router-dom";

import { About, Contact, Experience, Hero, Navbar, Tech, Works, StarsCanvas } from "./components";
import useScrollStory from "./utils/useScrollStory";
import useNearViewport from "./utils/useNearViewport";

const AvatarCanvas = lazy(() => import("./components/canvas/avatar"));

// App is the main layout of the portfolio.
// It decides the order in which every section appears on the page.
const App = () => {
  useScrollStory();
  const avatarRef = useRef(null);
  const shouldLoadAvatar = useNearViewport(avatarRef);
  const [reduce3D, setReduce3D] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lowMemory = Number(navigator.deviceMemory || 8) <= 4;
    const lowCpu = Number(navigator.hardwareConcurrency || 8) <= 4;

    const updatePreference = () =>
      setReduce3D(mobile.matches || reducedMotion.matches || lowMemory || lowCpu);

    updatePreference();
    mobile.addEventListener("change", updatePreference);
    reducedMotion.addEventListener("change", updatePreference);

    return () => {
      mobile.removeEventListener("change", updatePreference);
      reducedMotion.removeEventListener("change", updatePreference);
    };
  }, []);

  return (
    // BrowserRouter allows navigation-related components like Link to work.
    <BrowserRouter>
      {/* Main page background and stacking context for the whole website. */}
      <div className='relative z-0 bg-primary'>
        <div ref={avatarRef} className='story-avatar' aria-hidden='true'>
          {shouldLoadAvatar && !reduce3D && (
            <Suspense fallback={null}>
              <AvatarCanvas />
            </Suspense>
          )}
        </div>
        <div className='space-through-skills'>
          <Navbar />
          <div className='hero-about-story'>
            <Hero />
            <About />
          </div>
          <div className='education-skills-background'>
            <StarsCanvas
              className='education-skills-stars'
              color='#c9ddff'
              count={950}
              size={0.0028}
            />
            <Experience />
            <Tech />
          </div>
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
