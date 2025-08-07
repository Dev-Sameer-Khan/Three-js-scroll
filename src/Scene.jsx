import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React from "react";
import Cylinder from "./Cylinder";
import { Bloom, EffectComposer } from "@react-three/postprocessing";

const Scene = () => {
  return (
    <Canvas flat>
      <Cylinder />
      {/* <OrbitControls /> */}
      <ambientLight intensity={1.0} />
      <EffectComposer>
        <Bloom luminanceThreshold={0} luminanceSmoothing={0} />
      </EffectComposer>
    </Canvas>
  );
};

export default Scene;
