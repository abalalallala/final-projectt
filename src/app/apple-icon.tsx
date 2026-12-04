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
        {/* Subtle warm top-left sunlight sheen */}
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

        <svg
          width="152"
          height="152"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Sprout right leaf (pure white) */}
          <path
            d="M256 158 C256 106, 294 64, 356 64 C350 120, 314 156, 256 158 Z"
            fill="#FFFFFF"
          />
          {/* Sprout left leaf (soft fresh lime-cream) */}
          <path
            d="M254 158 C248 118, 218 88, 172 92 C180 134, 210 156, 254 158 Z"
            fill="#E7F8C8"
          />

          {/* Main sculptural rounded fridge body */}
          <rect
            x="144"
            y="162"
            width="224"
            height="276"
            rx="54"
            fill="#FFFFFF"
          />

          {/* Clean horizontal door divider */}
          <line
            x1="144"
            y1="264"
            x2="368"
            y2="264"
            stroke="#59A039"
            strokeWidth="14"
          />

          {/* Upper freezer handle */}
          <rect
            x="182"
            y="196"
            width="16"
            height="42"
            rx="8"
            fill="#59A039"
          />

          {/* Lower main fridge handle */}
          <rect
            x="182"
            y="294"
            width="16"
            height="72"
            rx="8"
            fill="#59A039"
          />

          {/* Subtle fresh dot accent on upper right */}
          <circle cx="322" cy="216" r="10" fill="#A5DC6E" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
