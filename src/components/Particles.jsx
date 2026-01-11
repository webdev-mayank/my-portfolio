import { useMemo } from "react";

export default function Particles() {
  const symbols = ["<div>", "< />", "<code>", "{}", "HTML", "CSS", "JS"];

  // Generate particles ONLY ONCE
  const particles = useMemo(() => {
    return symbols.map((symbol, i) => ({
      symbol,
      left: Math.random() * 100,
      delay: i * 5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none p-1vh">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute top-[-10%] font-semibold text-gray-400 animate-[float_18s_linear_infinite]"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}
