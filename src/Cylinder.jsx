import { useTexture } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useEffect, useRef } from "react";

const Cylinder = () => {
  const texture = useTexture("/texture.png");
  const meshRef = useRef(null);
  const groupRef = useRef(null);
  gsap.registerPlugin(ScrollTrigger);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".canvas",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        // markers : true
      },
      defaults: { ease: "none" },
    });

    tl.to(groupRef.current.rotation, { z: -Math.PI / 6 }, "a").to(
      meshRef.current.rotation,
      { y: Math.PI * 3 },
      "a"
    );
  }, []);

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <cylinderGeometry
          args={[1.7, 1.7, 4, 32, 32, true]}
        />
        <meshStandardMaterial transparent map={texture} side={2} />
      </mesh>
    </group>
  );
};

export default Cylinder;
