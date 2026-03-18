import React, { useEffect, useRef, useState } from "react";

function NurseCharacter({ mousePosition }) {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const animFrameRef = useRef(null);
  const currentTilt = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const animate = () => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Support both ref pattern { current: {x,y} } and plain state {x,y}
      const pos = mousePosition && mousePosition.current !== undefined
        ? mousePosition.current
        : mousePosition;

      const mx = pos?.x ?? window.innerWidth / 2;
      const my = pos?.y ?? window.innerHeight / 2;

      const dx = mx - centerX;
      const dy = my - centerY;

      // Clamp rotation to ±15 degrees
      const targetRotY = Math.max(-15, Math.min(15, (dx / window.innerWidth) * 30));
      const targetRotX = Math.max(-10, Math.min(10, -(dy / window.innerHeight) * 20));

      // Smooth lerp toward target rotation
      currentTilt.current.x += (targetRotX - currentTilt.current.x) * 0.08;
      currentTilt.current.y += (targetRotY - currentTilt.current.y) * 0.08;

      setTilt({ x: currentTilt.current.x, y: currentTilt.current.y });

      // Eye follow — expanded ±3.5px horizontal, ±2.5px vertical for clear visibility
      setEyeOffset({
        x: Math.max(-3.5, Math.min(3.5, (dx / (window.innerWidth * 0.5)) * 3.5)),
        y: Math.max(-2.5, Math.min(2.5, (dy / (window.innerHeight * 0.5)) * 2.5)),
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrameRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once — reads ref on every frame, never goes stale

  return (
    <div
      ref={containerRef}
      className="nurse-wrapper"
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.05s linear",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Glow ring beneath */}
      <div className="nurse-glow-ring" />

      {/* Nurse SVG Illustration */}
      <svg
        viewBox="0 0 320 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="nurse-svg"
        aria-label="NuevaCare nurse character"
      >
        {/* ── Shadow ── */}
        <ellipse cx="160" cy="510" rx="80" ry="12" fill="rgba(0,0,0,0.08)" />

        {/* ── Shoes ── */}
        <ellipse cx="130" cy="498" rx="28" ry="10" fill="#1e293b" />
        <ellipse cx="190" cy="498" rx="28" ry="10" fill="#1e293b" />
        <rect x="115" y="488" width="30" height="14" rx="6" fill="#334155" />
        <rect x="175" y="488" width="30" height="14" rx="6" fill="#334155" />

        {/* ── Legs / Pants ── */}
        <rect x="120" y="380" width="36" height="120" rx="14" fill="#e2e8f0" />
        <rect x="164" y="380" width="36" height="120" rx="14" fill="#e2e8f0" />

        {/* ── Scrub body ── */}
        <rect x="90" y="220" width="140" height="180" rx="22" fill="#0d9488" />

        {/* Scrub pocket */}
        <rect x="150" y="260" width="50" height="36" rx="8" fill="#0f766e" />
        <rect x="162" y="272" width="3" height="14" rx="1.5" fill="#5eead4" />
        <rect x="170" y="272" width="3" height="14" rx="1.5" fill="#5eead4" />
        <rect x="178" y="272" width="3" height="14" rx="1.5" fill="#5eead4" />

        {/* Scrub collar */}
        <path
          d="M140 222 Q160 248 180 222"
          stroke="#0f766e"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* ── Stethoscope ── */}
        <path
          d="M128 240 Q110 270 118 300 Q124 320 140 318"
          stroke="#334155"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="141" cy="320" r="8" fill="#475569" />
        <circle cx="141" cy="320" r="4" fill="#94a3b8" />
        <circle cx="125" cy="241" r="4" fill="#475569" />
        <circle cx="131" cy="238" r="4" fill="#475569" />

        {/* ── Arms ── */}
        {/* Left arm */}
        <rect x="52" y="224" width="44" height="110" rx="20" fill="#0d9488" />
        <ellipse cx="74" cy="340" rx="20" ry="22" fill="#fcd5b4" />
        {/* Right arm */}
        <rect x="224" y="224" width="44" height="110" rx="20" fill="#0d9488" />
        <ellipse cx="246" cy="340" rx="20" ry="22" fill="#fcd5b4" />

        {/* Clipboard in right hand */}
        <rect x="228" y="310" width="44" height="56" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="244" y="305" width="12" height="9" rx="3" fill="#94a3b8" />
        <line x1="236" y1="330" x2="264" y2="330" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="236" y1="340" x2="260" y2="340" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="236" y1="350" x2="256" y2="350" stroke="#e2e8f0" strokeWidth="2" />

        {/* ── Neck ── */}
        <rect x="148" y="188" width="24" height="40" rx="10" fill="#fcd5b4" />

        {/* ── Head ── */}
        <ellipse cx="160" cy="158" rx="58" ry="68" fill="#fcd5b4" />

        {/* Hair */}
        <ellipse cx="160" cy="98" rx="60" ry="36" fill="#7c3aed" />
        <ellipse cx="104" cy="148" rx="16" ry="44" fill="#7c3aed" />
        <ellipse cx="216" cy="148" rx="16" ry="44" fill="#7c3aed" />
        <ellipse cx="160" cy="94" rx="52" ry="26" fill="#6d28d9" />

        {/* Bun */}
        <ellipse cx="160" cy="74" rx="28" ry="22" fill="#7c3aed" />
        <ellipse cx="160" cy="66" rx="18" ry="14" fill="#8b5cf6" />

        {/* ── Nurse cap ── */}
        <ellipse cx="160" cy="92" rx="52" ry="10" fill="white" />
        <rect x="108" y="82" width="104" height="16" rx="5" fill="white" />
        {/* Red cross on cap */}
        <rect x="156" y="85" width="8" height="20" rx="2" fill="#ef4444" />
        <rect x="150" y="91" width="20" height="8" rx="2" fill="#ef4444" />

        {/* ── Face ── */}
        {/* Eyebrows */}
        <path d="M135 132 Q143 127 151 132" stroke="#4c1d95" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M169 132 Q177 127 185 132" stroke="#4c1d95" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Eyes — whites */}
        <ellipse cx="143" cy="150" rx="13" ry="11" fill="white" />
        <ellipse cx="177" cy="150" rx="13" ry="11" fill="white" />
        {/* Eye outline */}
        <ellipse cx="143" cy="150" rx="13" ry="11" stroke="#94a3b8" strokeWidth="0.5" fill="none" />
        <ellipse cx="177" cy="150" rx="13" ry="11" stroke="#94a3b8" strokeWidth="0.5" fill="none" />
        {/* Irises — interactive, follow cursor */}
        <circle cx={143 + eyeOffset.x} cy={150 + eyeOffset.y} r="7" fill="#7c3aed" />
        <circle cx={177 + eyeOffset.x} cy={150 + eyeOffset.y} r="7" fill="#7c3aed" />
        {/* Pupils */}
        <circle cx={143 + eyeOffset.x} cy={150 + eyeOffset.y} r="3.5" fill="#1e1b4b" />
        <circle cx={177 + eyeOffset.x} cy={150 + eyeOffset.y} r="3.5" fill="#1e1b4b" />
        {/* Eye shine */}
        <circle cx={145 + eyeOffset.x} cy={148 + eyeOffset.y} r="1.5" fill="white" />
        <circle cx={179 + eyeOffset.x} cy={148 + eyeOffset.y} r="1.5" fill="white" />

        {/* Nose */}
        <path d="M157 162 Q160 170 163 162" stroke="#e8b89a" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Smile */}
        <path d="M147 180 Q160 192 173 180" stroke="#e8947a" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* Cheek blush */}
        <ellipse cx="130" cy="172" rx="12" ry="7" fill="#fda4af" opacity="0.35" />
        <ellipse cx="190" cy="172" rx="12" ry="7" fill="#fda4af" opacity="0.35" />

        {/* Ear lobe studs */}
        <circle cx="104" cy="162" r="5" fill="#fcd5b4" />
        <circle cx="104" cy="162" r="3" fill="#f59e0b" />
        <circle cx="216" cy="162" r="5" fill="#fcd5b4" />
        <circle cx="216" cy="162" r="3" fill="#f59e0b" />

        {/* ── Name badge ── */}
        <rect x="100" y="310" width="66" height="32" rx="7" fill="white" stroke="#e2e8f0" strokeWidth="1.5" />
        <rect x="106" y="317" width="14" height="14" rx="3" fill="#0d9488" />
        <line x1="126" y1="321" x2="158" y2="321" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="126" y1="328" x2="152" y2="328" stroke="#e2e8f0" strokeWidth="2" />
      </svg>

      {/* Subtle depth layer (parallax shadow) */}
      <div
        className="nurse-depth-shadow"
        style={{
          transform: `translate(${tilt.y * 1.5}px, ${tilt.x * 1}px)`,
        }}
      />
    </div>
  );
}

export default NurseCharacter;
