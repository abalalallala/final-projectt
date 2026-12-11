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

        {/* Unified FreshDate Logo: Sprout integrated cleanly inside the minimalist fridge */}
        <svg
          width="420"
          height="420"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="132"
            y="84"
            width="248"
            height="344"
            rx="64"
            fill="#FFFFFF"
          />
          <line
            x1="132"
            y1="196"
            x2="380"
            y2="196"
            stroke="#59A039"
            strokeWidth="14"
          />
          <rect
            x="174"
            y="126"
            width="14"
            height="38"
            rx="7"
            fill="#B7DC94"
          />
          <circle cx="332" cy="145" r="10" fill="#8CC959" />
          <path
            d="M256 382 V300"
            stroke="#4C8B31"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M256 302 C256 248, 294 214, 344 218 C336 270, 302 302, 256 302 Z"
            fill="#5EA33B"
          />
          <path
            d="M256 322 C248 278, 218 248, 174 256 C184 298, 216 322, 256 322 Z"
            fill="#97CE68"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
