import React, { useEffect, useRef } from "react";
import Scene from "./Scene";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const marqueeRef = useRef(null);

  useEffect(() => {
    const marquee = marqueeRef.current;

    gsap.to(marquee, {
      xPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: ".canvas",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

  }, []);

  return (
    <>
      <section className="w-full h-screen bg-[#222] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 drop-shadow-lg tracking-tight">
            Welcome to <span className="text-[#00FFC6]">3D Scroll</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-xl mx-auto">
            Scroll down to explore a smooth, interactive 3D experience powered
            by{" "}
            <span className="font-semibold text-[#00FFC6]">
              React Three Fiber
            </span>{" "}
            and <span className="font-semibold text-[#00FFC6]">GSAP</span>.
          </p>
        </div>
      </section>
      <section className="canvas w-full h-screen bg-[#222] relative">
        <div
          className="overlay absolute top-0 left-0 flex items-center justify-center text-[#fff] w-full h-full pointer-events-none"
          style={{ overflow: "hidden" }}
        >
          <div
            id="marquee"
            ref={marqueeRef}
            className="whitespace-nowrap text-8xl font-black"
            style={{
              willChange: "transform",
              display: "inline-block",
            }}
          >
            REACT THREE FIBER &nbsp; GSAP &nbsp; ANIMATE !!! REACT THREE FIBER
            &nbsp; GSAP &nbsp; ANIMATE !!! REACT THREE FIBER &nbsp; GSAP &nbsp;
            ANIMATE !!!
          </div>
        </div>
        <Scene />
      </section>
      <section className="w-full h-screen bg-[#222] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow">
            Thanks for Scrolling!
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-lg mx-auto mb-6">
            This demo showcases modern web animation and 3D graphics. <br />
            <span className="text-[#00FFC6] font-semibold">
              Feel free to explore the code and make it your own!
            </span>
          </p>
          <div className="flex justify-center gap-6 mt-6">
            <a
              href="https://github.com/Dev-Sameer-Khan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00FFC6] hover:text-white transition-all duration-300 text-3xl"
              aria-label="GitHub"
            >
              <svg
                width="32"
                height="32"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="inline-block align-middle"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.305-5.466-1.334-5.466-5.93 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 0 1 3.003-.404c1.018.005 2.045.138 3.003.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.803 5.624-5.475 5.921.43.372.823 1.102.823 2.222v3.293c0 .322.218.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/dev.sameerkhan/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00FFC6] hover:text-white transition-all duration-300 text-3xl"
              aria-label="Instagram"
            >
              <svg
                width="32"
                height="32"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="inline-block align-middle"
              >
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.25.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/dev-sameer-khan/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00FFC6] hover:text-white transition-all duration-300 text-3xl"
              aria-label="LinkedIn"
            >
              <svg
                width="32"
                height="32"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="inline-block align-middle"
              >
                <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11.75 20h-3v-10h3v10zm-1.5-11.27c-.97 0-1.75-.79-1.75-1.76s.78-1.76 1.75-1.76c.97 0 1.75.79 1.75 1.76s-.78 1.76-1.75 1.76zm15.25 11.27h-3v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97v5.7h-3v-10h2.89v1.36h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v5.59z" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default App;
