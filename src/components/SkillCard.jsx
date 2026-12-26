import React, { lazy, Suspense, useRef } from "react";
import useNearViewport from "../utils/useNearViewport";

const BallCanvas = lazy(() => import("./canvas/Ball"));

const SkillCard = ({ technology, index = 0 }) => {
  // Extract score from technology object (defaults to 75 if not provided)
  const score = technology.score || 75;
  const canvasContainerRef = useRef(null);
  const shouldLoadCanvas = useNearViewport(canvasContainerRef);

  return (
    <div className="skill-card-wrapper" style={{ "--card-index": index }}>
      <div ref={canvasContainerRef} className="skill-card-canvas">
        {shouldLoadCanvas && (
          <Suspense fallback={null}>
            <BallCanvas
              icon={technology.icon}
              name={technology.name}
              score={score}
              index={index}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default SkillCard;
