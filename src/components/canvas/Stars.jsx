import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import useNearViewport from "../../utils/useNearViewport";

// Stars creates the moving star field behind the Contact section.
const Stars = ({ color, count, size }) => {
  // ref gives us access to the stars so we can rotate them every frame.
  const ref = useRef();

  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(count * 3), { radius: 1.2 })
  );

  // useFrame runs on every animation frame.
  // These two lines slowly rotate the star field.
  useFrame((state, delta) => {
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
  count = 1667,
  size = 0.002,
}) => {
  const canvasContainerRef = useRef(null);
  const shouldLoadCanvas = useNearViewport(canvasContainerRef);

  return (
    // z-[-1] pushes the stars behind the contact form.
    <div ref={canvasContainerRef} className={className}>
      {shouldLoadCanvas && (
        <Canvas camera={{ position: [0, 0, 1] }}>
          <Suspense fallback={null}>
            <Stars color={color} count={count} size={size} />
          </Suspense>

          <Preload all />
        </Canvas>
      )}
    </div>
  );
};

export default StarsCanvas;
