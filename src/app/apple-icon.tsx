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

        {/* Unified FreshDate Logo: Sprout integrated cleanly inside the minimalist fridge */}
        <svg
          width="148"
          height="148"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Rounded white fridge body */}
          <rect
            x="132"
            y="84"
            width="248"
            height="344"
            rx="64"
            fill="#FFFFFF"
          />

          {/* Clean freezer/fridge seam */}
          <line
            x1="132"
            y1="196"
            x2="380"
            y2="196"
            stroke="#59A039"
            strokeWidth="14"
          />

          {/* Soft subtle freezer handle + fresh LED dot */}
          <rect
            x="174"
            y="126"
            width="14"
            height="38"
            rx="7"
            fill="#B7DC94"
          />
          <circle cx="332" cy="145" r="10" fill="#8CC959" />

          {/* Botanical Sprout blooming organically INSIDE the lower fresh chamber */}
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
