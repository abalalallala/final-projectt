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
          overflow: "hidden",
          background:
            "linear-gradient(145deg, #272D29 0%, #171B18 58%, #101311 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            left: -100,
            width: 440,
            height: 440,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(134,196,86,0.2) 0%, rgba(134,196,86,0) 70%)",
          }}
        />

        {/* Ultra-Simple FreshDate Mark: Twin Calendar Rings + Crisp White 2-Door Fridge + Fresh Green Handles */}
        <svg
          width="420"
          height="420"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="184" y="54" width="32" height="68" rx="16" fill="#85C455" />
          <rect x="296" y="54" width="32" height="68" rx="16" fill="#85C455" />
          <rect
            x="130"
            y="96"
            width="252"
            height="340"
            rx="68"
            fill="#FFFFFF"
          />
          <line
            x1="130"
            y1="216"
            x2="382"
            y2="216"
            stroke="#181B19"
            strokeWidth="18"
          />
          <rect
            x="178"
            y="142"
            width="20"
            height="42"
            rx="10"
            fill="#7BC04B"
          />
          <rect
            x="178"
            y="256"
            width="20"
            height="86"
            rx="10"
            fill="#7BC04B"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
