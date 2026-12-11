import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(145deg, #96D35E 0%, #5CA53B 55%, #3E7D28 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -36,
            left: -36,
            width: 150,
            height: 150,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 70%)",
          }}
        />

        {/* FreshDate Unified Emblem: Fridge + Calendar Fusion */}
        <svg
          width="148"
          height="148"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Twin calendar binding rings */}
          <rect x="184" y="54" width="28" height="62" rx="14" fill="#EBF8DC" />
          <rect x="300" y="54" width="28" height="62" rx="14" fill="#EBF8DC" />

          {/* Rounded white fridge-calendar body */}
          <rect
            x="124"
            y="92"
            width="264"
            height="344"
            rx="64"
            fill="#FFFFFF"
          />

          {/* Freezer / calendar month header seam */}
          <line
            x1="124"
            y1="202"
            x2="388"
            y2="202"
            stroke="#59A039"
            strokeWidth="14"
          />

          {/* Subtle recessed handle + fresh dot */}
          <rect
            x="166"
            y="134"
            width="14"
            height="36"
            rx="7"
            fill="#B7DC94"
          />
          <circle cx="340" cy="152" r="11" fill="#8CC959" />

          {/* Minimal 3x2 calendar grid inside lower fridge chamber */}
          <circle cx="192" cy="276" r="21" fill="#5CA43A" />
          <circle cx="256" cy="276" r="21" fill="#5CA43A" />
          <circle cx="320" cy="276" r="21" fill="#95CD65" />
          <circle cx="192" cy="348" r="21" fill="#95CD65" />
          <circle cx="256" cy="348" r="21" fill="#DCE6D3" />
          <circle cx="320" cy="348" r="21" fill="#DCE6D3" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
