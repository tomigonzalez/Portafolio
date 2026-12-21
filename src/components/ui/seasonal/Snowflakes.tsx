import React from "react";

const FLAKES = [
  { left: "6%", size: 3, delay: "0s", duration: "14s", opacity: 0.22 },
  { left: "12%", size: 2, delay: "6s", duration: "18s", opacity: 0.16 },
  { left: "18%", size: 4, delay: "2s", duration: "16s", opacity: 0.18 },
  { left: "26%", size: 2, delay: "9s", duration: "20s", opacity: 0.14 },
  { left: "34%", size: 3, delay: "4s", duration: "15s", opacity: 0.2 },
  { left: "42%", size: 2, delay: "11s", duration: "19s", opacity: 0.12 },
  { left: "50%", size: 3.5, delay: "1s", duration: "17s", opacity: 0.18 },
  { left: "58%", size: 2, delay: "7s", duration: "21s", opacity: 0.14 },
  { left: "66%", size: 3, delay: "3s", duration: "15s", opacity: 0.2 },
  { left: "74%", size: 2.5, delay: "13s", duration: "18s", opacity: 0.15 },
  { left: "82%", size: 4, delay: "5s", duration: "16s", opacity: 0.16 },
  { left: "90%", size: 2, delay: "10s", duration: "22s", opacity: 0.13 },
  { left: "95%", size: 3, delay: "8s", duration: "17s", opacity: 0.17 },
];

const Snowflakes: React.FC = () => {
  return (
    <div
      className="snowflakes pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  );
};

export default Snowflakes;
