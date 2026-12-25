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
        </div>
      </div>

    </section>
  );
};

export default Hero;
