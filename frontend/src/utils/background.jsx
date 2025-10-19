import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticlesBackground() {
  const init = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={init}
      options={{
        fullScreen: { enable: false },
        particles: {
          number: {
            value: 400,
            density: { enable: true, value_area: 800 },
          },
          color: { value: "#00CAFF" },
          shape: {
            type: "circle",
            stroke: { width: 0, color: "#000000" },
            polygon: { nb_sides: 8 },
            //image: { src: "img/github.svg", width: 100, height: 100 },
          },
          opacity: {
            value: 0.2,
            random: false,
            anim: {
              enable: false,
              speed: 0.5,
              opacity_min: 0.1,
              sync: false,
            },
          },
          size: {
            value: 3,
            random: true,
                      },
          links: {    // ✅ changed from line_linked
            enable: true,
            distance: 100,
            color: "#00CAFF",
            opacity: 0.2,
            width: 0.5,
          },
          move: {
            enable: true,
            speed: 0.3,
            direction: "none",
            random: false,
            straight: false,
            outModes: { default: "out" }, // ✅ changed from out_mode
            bounce: false,
            attract: {
              enable: false,
              rotateX: 600,
              rotateY: 1200,
            },
          },
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onHover: { enable: true, mode: "grab" },
            onClick: { enable: true, mode: "push" },
            resize: true,
          },
          modes: {
            grab: { distance: 140, links: { opacity: 0.5 } }, // ✅ changed line_linked → links
            bubble: {
              distance: 400,
              size: 40,
              duration: 2,
              opacity: 8,
              speed: 2,
            },
            repulse: { distance: 1000, duration: 100 },
            push: { quantity: 4 }, // ✅ changed particles_nb → quantity
            remove: { quantity: 2 }, // ✅ changed particles_nb → quantity
          },
        },
        retina_detect: true,
      }}
      className="absolute inset-0 -z-10"
    />
  );
}
