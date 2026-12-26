import { styles } from "../styles";
import HeroScene from "./canvas/HeroScene";

// Hero Section
const Hero = () => {
  return (
    <section className="scroll-hero relative w-full h-screen mx-auto overflow-hidden">
      <HeroScene />

      {/* Hero Content */}
      <div
        className={`hero-copy absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 z-10`}
      >
        
        {/* Green Side Line */}
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#00cc44]" />

          <div className="w-1 sm:h-80 h-40" style={{ background: 'linear-gradient(-90deg, #00cc44 0%, rgba(0, 204, 68, 0) 100%)' }} />
        </div>

        {/* Hero Text */}
        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm{" "}
            <span className="text-[#00cc44]" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>
              Mohammed 
              <br/> 
              Faizan Khan
            </span>
          </h1>

          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            I love coding and development, {" "}
            <br className="sm:block hidden" />
             programming webs and apps.
          </p>

          <div className="hero-social-links" aria-label="Professional links">
            <a
              className="hero-social-link"
              href="https://github.com/MOHAMMED-FAIZAN-KHAN"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit my GitHub profile"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.59 2 12.24c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .08 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 7.05c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.2 10.2 0 0 0 22 12.24C22 6.59 17.52 2 12 2Z" />
              </svg>
            </a>

            <a
              className="hero-social-link"
              href="https://www.linkedin.com/checkpoint/challengesV2/AQFEVZa1wLAhXAAAAaKxR_d5iVs45aYoajzuuRtnBZtvrej1TX6bjIIhA_9wuoyMlfwIimIfk_B7lMaoFTh46wCQvs3nZIhQxQ?ut=10H_JZR1PEkIA1"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit my LinkedIn profile"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.5 8.25H3.25V21H6.5V8.25ZM4.88 3A1.88 1.88 0 1 0 4.88 6.75 1.88 1.88 0 0 0 4.88 3ZM21 13.55c0-3.85-2.06-5.64-4.8-5.64a4.15 4.15 0 0 0-3.75 2.06V8.25H9.2V21h3.25v-6.32c0-1.66.31-3.27 2.37-3.27 2.03 0 2.06 1.9 2.06 3.38V21H20.13v-7.45h.87Z" />
              </svg>
            </a>

            <a
              className="hero-social-link"
              href="https://www.linkedin.com/checkpoint/challengesV2/AQFEVZa1wLAhXAAAAaKxR_d5iVs45aYoajzuuRtnBZtvrej1TX6bjIIhA_9wuoyMlfwIimIfk_B7lMaoFTh46wCQvs3nZIhQxQ?ut=10H_JZR1PEkIA1"
              target="_blank"
              rel="noreferrer"
              aria-label="Resume link currently points to LinkedIn"
              title="Resume (LinkedIn link until resume is added)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm1 2.5L18.5 8H15V4.5ZM8 12h8v1.5H8V12Zm0 4h8v1.5H8V16Zm0-8h4v1.5H8V8Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
