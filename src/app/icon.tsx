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
          borderRadius: 116,
          overflow: "hidden",
          background: "linear-gradient(135deg, #272C29 0%, #131614 100%)",
        }}
      >
        {/* Exact match to Landing Page top-left FreshDate logo */}
        <svg
          width="330"
          height="330"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="9.5" y="2.2" width="2.4" height="4.8" rx="1.2" fill="#86C456" />
          <rect x="16.1" y="2.2" width="2.4" height="4.8" rx="1.2" fill="#86C456" />
          <rect x="6" y="5" width="16" height="20" rx="4.5" fill="#FFFFFF" />
          <line
            x1="6"
            y1="11.8"
            x2="22"
            y2="11.8"
            stroke="#181B19"
            strokeWidth="1.6"
          />
          <rect x="9.2" y="7.4" width="1.8" height="2.6" rx="0.9" fill="#7BC04B" />
          <rect x="9.2" y="14.4" width="1.8" height="5.2" rx="0.9" fill="#7BC04B" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
