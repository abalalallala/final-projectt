import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 112,
          background:
            "linear-gradient(145deg, #96D35E 0%, #5CA53B 55%, #3E7D28 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -90,
            left: -90,
            width: 420,
            height: 420,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 70%)",
          }}
        />

        {/* FreshDate Unified Emblem: Fridge + Calendar Fusion */}
        <svg
          width="420"
          height="420"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="184" y="54" width="28" height="62" rx="14" fill="#EBF8DC" />
          <rect x="300" y="54" width="28" height="62" rx="14" fill="#EBF8DC" />
          <rect
            x="124"
            y="92"
            width="264"
            height="344"
            rx="64"
            fill="#FFFFFF"
          />
          <line
            x1="124"
            y1="202"
            x2="388"
            y2="202"
            stroke="#59A039"
            strokeWidth="14"
          />
          <rect
            x="166"
            y="134"
            width="14"
            height="36"
            rx="7"
            fill="#B7DC94"
          />
          <circle cx="340" cy="152" r="11" fill="#8CC959" />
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
