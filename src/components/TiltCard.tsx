import { useRef, useState, type PointerEvent, type ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  intensity?: number;
};

export function TiltCard({ children, className = "", intensity = 8 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(900px) rotateX(0deg) rotateY(0deg)");

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || !ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTransform(`perspective(900px) rotateX(${(-y * intensity).toFixed(2)}deg) rotateY(${(x * intensity).toFixed(2)}deg) translateZ(0)`);
  };

  const reset = () => setTransform("perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)");

  return (
    <div ref={ref} className={`tilt-card ${className}`} style={{ transform }}
      onPointerMove={handleMove} onPointerLeave={reset}>
      {children}
    </div>
  );
}
