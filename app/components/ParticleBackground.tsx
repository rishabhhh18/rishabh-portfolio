
"use client";

import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

const initializeParticles = async (engine: Engine) => {
  await loadSlim(engine);
};

export default function ParticleBackground() {
  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,

      particles: {
        number: {
          value: 180,
          density: { enable: true, width: 1000 },
        },

        color: {
          value: ["#7c3aed", "#9333ea", "#a78bfa", "#c4b5fd", "#6d28d9"],
        },

        shape: { type: "circle" },

        opacity: {
          value: { min: 0.3, max: 0.9 },
          animation: {
            enable: true,
            speed: 0.8,
            minimumValue: 0.2,
            sync: false,
          },
        },

        size: {
          value: { min: 1, max: 4.5 },
        },

        links: {
          enable: true,
          distance: 120,
          color: "#a78bfa",
          opacity: 0.16,
          width: 1,
        },

        move: {
          enable: true,
          speed: 1,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "out" },
        },
      },

      interactivity: {
        detectsOn: "window",
        events: {
          onHover: {
            enable: true,
            mode: "repulse",
          },
          onClick: {
            enable: true,
            mode: "push",
          },
        },
        modes: {
          repulse: {
            distance: 170,
            duration: 0.5,
          },
          push: {
            quantity: 8,
          },
        },
      },
    }),
    []
  );

  return (
    <ParticlesProvider init={initializeParticles}>
      <div className="pointer-events-none fixed inset-0 z-0">
        <Particles
          id="portfolio-particles"
          options={options}
          className="h-full w-full"
        />
      </div>
    </ParticlesProvider>
  );
}
