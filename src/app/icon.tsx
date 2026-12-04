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

        <svg
          width="432"
          height="432"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M256 158 C256 106, 294 64, 356 64 C350 120, 314 156, 256 158 Z"
            fill="#FFFFFF"
          />
          <path
            d="M254 158 C248 118, 218 88, 172 92 C180 134, 210 156, 254 158 Z"
            fill="#E7F8C8"
          />
          <rect
            x="144"
            y="162"
            width="224"
            height="276"
            rx="54"
            fill="#FFFFFF"
          />
          <line
            x1="144"
            y1="264"
            x2="368"
            y2="264"
            stroke="#59A039"
            strokeWidth="14"
          />
          <rect
            x="182"
            y="196"
            width="16"
            height="42"
            rx="8"
            fill="#59A039"
          />
          <rect
            x="182"
            y="294"
            width="16"
            height="72"
            rx="8"
            fill="#59A039"
          />
          <circle cx="322" cy="216" r="10" fill="#A5DC6E" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
