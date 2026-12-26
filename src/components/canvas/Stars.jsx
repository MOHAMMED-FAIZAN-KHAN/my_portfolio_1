import { useEffect, useMemo, useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import useNearViewport from "../../utils/useNearViewport";

const useEffectSetting = (baseCount) => {
  const [settings, setSettings] = useState(() => ({
    count: baseCount,
    dpr: [1, 1.25],
  }));

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lowMemory = Number(navigator.deviceMemory || 8) <= 4;
    const lowCpu = Number(navigator.hardwareConcurrency || 8) <= 4;

    const updatePreference = () => {
      const constrained = mobile.matches || lowMemory || lowCpu;
      const countMultiplier = reducedMotion.matches ? 0.35 : constrained ? 0.55 : 1;

      setSettings({
        count: Math.max(180, Math.round(baseCount * countMultiplier)),
        dpr: constrained ? [1, 1] : [1, 1.25],
      });
    };

    updatePreference();
    mobile.addEventListener("change", updatePreference);
    reducedMotion.addEventListener("change", updatePreference);

    return () => {
      mobile.removeEventListener("change", updatePreference);
      reducedMotion.removeEventListener("change", updatePreference);
    };
  }, [baseCount]);

  return settings;
};

// Stars creates the moving star field behind the Contact section.
const Stars = ({ color, count, size }) => {
  // ref gives us access to the stars so we can rotate them every frame.
  const ref = useRef();

  const sphere = useMemo(
    () => random.inSphere(new Float32Array(count * 3), { radius: 1.2 }),
    [count]
  );
  const lastFrame = useRef(0);

  // useFrame runs on every animation frame.
  // These two lines slowly rotate the star field.
  useFrame((state, delta) => {
    if (!ref.current) return;
    if (state.clock.elapsedTime - lastFrame.current < 1 / 30) return;
    lastFrame.current = state.clock.elapsedTime;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      {/* Points draws many tiny particles efficiently. */}
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color={color}
          size={size}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

// StarsCanvas places the star field behind other content.
const StarsCanvas = ({
  color = "#f272c8",
  className = "w-full h-auto absolute inset-0 z-[-1]",
  count = 900,
  size = 0.002,
}) => {
  const canvasContainerRef = useRef(null);
  const shouldLoadCanvas = useNearViewport(canvasContainerRef);
  const renderSettings = useEffectSetting(count);

  return (
    // z-[-1] pushes the stars behind the contact form.
    <div ref={canvasContainerRef} className={className}>
      {shouldLoadCanvas && (
        <Canvas
          camera={{ position: [0, 0, 1] }}
          dpr={renderSettings.dpr}
          gl={{ antialias: false, alpha: true, preserveDrawingBuffer: false, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <Stars color={color} count={renderSettings.count} size={size} />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
};

export default StarsCanvas;
