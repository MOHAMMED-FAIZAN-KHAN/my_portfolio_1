import StarsCanvas from "./Stars";

const HeroScene = () => (
  <div className="hero-scene" aria-hidden="true">
    <StarsCanvas
      color="#ffffff"
      className="hero-space-stars"
      count={9000}
      size={0.0035}
    />
  </div>
);

export default HeroScene;
