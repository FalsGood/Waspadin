import React from "react";

interface MascotProps {
  className?: string;
  size?: number;
  mood?: "vigilant" | "calm" | "warning";
  interactive?: boolean;
  lookX?: number;
  lookY?: number;
  isBlinking?: boolean;
}

export const Mascot: React.FC<MascotProps> = ({
  className = "",
  size = 40,
  mood = "vigilant",
  interactive = false,
  lookX = 0,
  lookY = 0,
  isBlinking = false,
}) => {
  const clampedX = Math.max(-1, Math.min(1, lookX));
  const clampedY = Math.max(-1, Math.min(1, lookY));

  const pupilOffsetX = interactive ? clampedX * 1.0 : 0;
  const pupilOffsetY = interactive ? clampedY * 0.9 : 0;
  const glassOffsetX = interactive ? clampedX * 1.3 : 0;
  const glassOffsetY = interactive ? clampedY * 1.0 : 0;
  const glassRotate = interactive ? clampedX * 6 : 0;
  const browOffsetY = interactive ? (isBlinking ? 0.5 : clampedY * 0.4) : 0;

  // SVG maskot perisai pelindung ramah "Si Waspada"
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      className={className}
      aria-hidden="true"
    >
      {/* Bentuk badan perisai */}
      <path
        d="M24 4L7 11V22C7 32.5 14.3 42.2 24 44.5C33.7 42.2 41 32.5 41 22V11L24 4Z"
        fill="#0E4A4B"
        stroke="#0A3738"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Pola lengkung perisai bagian dalam */}
      <path
        d="M24 7L10 13V22C10 30.5 16 38.5 24 41C32 38.5 38 30.5 38 22V13L24 7Z"
        fill="#136061"
      />
      {/* Sayap kecil / aksen pelindung samping */}
      <path
        d="M16 20C16 20 18 24 24 24C30 24 32 20 32 20"
        stroke="#E6F3F3"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Sepasang mata (berkedip saat isBlinking) */}
      <g
        style={
          interactive
            ? {
                transform: isBlinking ? "scaleY(0.14)" : "scaleY(1)",
                transformOrigin: "24px 18px",
                transition: "transform 90ms ease-in-out",
              }
            : undefined
        }
      >
        {/* Mata kiri */}
        <circle cx="18" cy="18" r="3" fill="#FFFFFF" />
        <g
          style={
            interactive
              ? {
                  transform: `translate(${pupilOffsetX}px, ${pupilOffsetY}px)`,
                  transition: "transform 90ms ease-out",
                }
              : undefined
          }
        >
          <circle cx="18.5" cy="18" r="1.5" fill="#0F172A" />
          <circle cx="17.5" cy="17.5" r="0.6" fill="#FFFFFF" />
        </g>

        {/* Mata kanan */}
        <circle cx="30" cy="18" r="3" fill="#FFFFFF" />
        <g
          style={
            interactive
              ? {
                  transform: `translate(${pupilOffsetX}px, ${pupilOffsetY}px)`,
                  transition: "transform 90ms ease-out",
                }
              : undefined
          }
        >
          <circle cx="29.5" cy="18" r="1.5" fill="#0F172A" />
          <circle cx="28.5" cy="17.5" r="0.6" fill="#FFFFFF" />
        </g>
      </g>

      {/* Alis ramah tapi waspada */}
      <g
        style={
          interactive
            ? {
                transform: `translateY(${browOffsetY}px)`,
                transition: "transform 140ms ease-out",
              }
            : undefined
        }
      >
        <path
          d="M15 13.5L20 14.5"
          stroke="#FEF3C7"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M33 13.5L28 14.5"
          stroke="#FEF3C7"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* Aksen lambang kaca pembesar mini di dada */}
      <g
        style={
          interactive
            ? {
                transform: `translate(${glassOffsetX}px, ${glassOffsetY}px) rotate(${glassRotate}deg)`,
                transformOrigin: "26px 31px",
                transition: "transform 160ms ease-out",
              }
            : undefined
        }
      >
        <circle
          cx="24"
          cy="29"
          r="4"
          stroke="#FEF3C7"
          strokeWidth="2"
          fill="#0E4A4B"
        />
        <path
          d="M27 32L30 35"
          stroke="#FEF3C7"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};
